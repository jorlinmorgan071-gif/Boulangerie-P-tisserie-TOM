/**
 * Boulangerie Pâtisserie TOM — Store service / repository layer
 * ------------------------------------------------------------
 * PHASE 2 SWAP POINT (Admin Dashboard / Order & Inventory Management)
 *
 * All catalog reads and order submissions flow through this module.
 * The public storefront never imports catalog data or persistence
 * directly; it calls /api/products, /api/orders, /api/custom-cakes,
 * which delegate to `storeService` below.
 *
 * Today: `InMemoryStoreRepository` (seeded from src/data/catalog.ts).
 * Phase 2: implement `StoreRepository` against Postgres/Prisma,
 * Supabase, or any DB; the Admin Dashboard then connects to the same
 * tables. No frontend refactor required.
 */

import {
  CAKE_DELIVERY_FEE_FCFA,
  CAKE_FILLINGS,
  CAKE_FINISHES,
  CAKE_FLAVORS,
  CAKE_SIZES,
  ORDER_DELIVERY_FEE_FCFA,
  PRODUCTS,
} from "@/data/catalog";
import type {
  CakeConfig,
  CustomCakeRequest,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  ProductCategory,
} from "@/types/store";
import { CATEGORIES } from "@/data/catalog";

/* ------------------------- Repository contract ------------------------- */

export interface StoreRepository {
  getCategories(): Promise<ProductCategory[]>;
  getProducts(categoryId?: Product["categoryId"]): Promise<Product[]>;
  createOrder(
    draft: Omit<Order, "id" | "reference" | "status" | "createdAt" | "paymentMode">
  ): Promise<Order>;
  listOrders(): Promise<Order[]>;
  createCakeRequest(
    draft: Omit<CustomCakeRequest, "id" | "reference" | "status" | "createdAt">
  ): Promise<CustomCakeRequest>;
  listCakeRequests(): Promise<CustomCakeRequest[]>;
}

/* --------------------- In-memory implementation ------------------------ */

class InMemoryStoreRepository implements StoreRepository {
  private readonly orders: Order[] = [];
  private readonly cakeRequests: CustomCakeRequest[] = [];
  private sequence = 0;

  private nextReference(): string {
    this.sequence += 1;
    const year = new Date().getFullYear();
    return `BPT-${year}-${String(this.sequence).padStart(4, "0")}`;
  }

  async getCategories(): Promise<ProductCategory[]> {
    return structuredClone(CATEGORIES);
  }

  async getProducts(categoryId?: Product["categoryId"]): Promise<Product[]> {
    const list = categoryId
      ? PRODUCTS.filter((p) => p.categoryId === categoryId)
      : PRODUCTS;
    return structuredClone(list);
  }

  async createOrder(
    draft: Omit<Order, "id" | "reference" | "status" | "createdAt" | "paymentMode">
  ): Promise<Order> {
    const order: Order = {
      ...structuredClone(draft),
      id: crypto.randomUUID(),
      reference: this.nextReference(),
      status: "pending",
      createdAt: new Date().toISOString(),
      paymentMode: "demo",
    };
    this.orders.unshift(order);
    return structuredClone(order);
  }

  async listOrders(): Promise<Order[]> {
    return structuredClone(this.orders);
  }

  async createCakeRequest(
    draft: Omit<CustomCakeRequest, "id" | "reference" | "status" | "createdAt">
  ): Promise<CustomCakeRequest> {
    const request: CustomCakeRequest = {
      ...structuredClone(draft),
      id: crypto.randomUUID(),
      reference: this.nextReference(),
      status: "new",
      createdAt: new Date().toISOString(),
    };
    this.cakeRequests.unshift(request);
    return structuredClone(request);
  }

  async listCakeRequests(): Promise<CustomCakeRequest[]> {
    return structuredClone(this.cakeRequests);
  }
}

/* ------------------------------ Service API ---------------------------- */

const repository: StoreRepository = new InMemoryStoreRepository();

/**
 * Price estimator for the custom cake configurator (shared by the live
 * UI estimate and the server-side submission, so both always agree).
 */
export function estimateCakePriceFcfa(config: CakeConfig): number {
  const size = CAKE_SIZES.find((s) => s.id === config.sizeId) ?? CAKE_SIZES[0];
  const flavor = CAKE_FLAVORS.find((f) => f.id === config.flavorId) ?? CAKE_FLAVORS[0];
  const filling = CAKE_FILLINGS.find((f) => f.id === config.fillingId) ?? CAKE_FILLINGS[0];
  const finish = CAKE_FINISHES.find((f) => f.id === config.finishId) ?? CAKE_FINISHES[0];
  const delivery = config.fulfilment === "delivery" ? CAKE_DELIVERY_FEE_FCFA : 0;
  return (
    size.priceFcfa +
    flavor.priceFcfa +
    filling.priceFcfa +
    finish.priceFcfa +
    delivery
  );
}

/** Standard order delivery fee (pickup = 0). */
export function orderDeliveryFee(fulfilment: Order["fulfilment"]): number {
  return fulfilment === "delivery" ? ORDER_DELIVERY_FEE_FCFA : 0;
}

/** Recompute totals server-side — never trust client math. */
export function computeOrderTotals(items: OrderItem[], fulfilment: Order["fulfilment"]) {
  const subtotalFcfa = items.reduce((sum, i) => sum + i.unitPriceFcfa * i.quantity, 0);
  const deliveryFeeFcfa = orderDeliveryFee(fulfilment);
  return { subtotalFcfa, deliveryFeeFcfa, totalFcfa: subtotalFcfa + deliveryFeeFcfa };
}

const VALID_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "delivered",
  "completed",
  "cancelled",
];

export function isValidOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (VALID_STATUSES as string[]).includes(value);
}

export const storeService = {
  repository,
  getCategories: () => repository.getCategories(),
  getProducts: (categoryId?: Product["categoryId"]) =>
    repository.getProducts(categoryId),
  createOrder: (draft: Omit<Order, "id" | "reference" | "status" | "createdAt" | "paymentMode">) =>
    repository.createOrder(draft),
  listOrders: () => repository.listOrders(),
  createCakeRequest: (
    draft: Omit<CustomCakeRequest, "id" | "reference" | "status" | "createdAt">
  ) => repository.createCakeRequest(draft),
  listCakeRequests: () => repository.listCakeRequests(),
  estimateCakePriceFcfa,
  orderDeliveryFee,
  computeOrderTotals,
};

export type StoreService = typeof storeService;
