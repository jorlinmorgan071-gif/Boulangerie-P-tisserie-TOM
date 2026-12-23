/**
 * Boulangerie Pâtisserie TOM — Core domain types
 * ---------------------------------------------------------
 * PHASE 2 CONTRACT (Admin Dashboard / Order & Inventory Management)
 * These interfaces are the stable contract between the public storefront
 * and the future Admin System. The storefront reads products and submits
 * orders exclusively through /api/* route handlers backed by
 * `src/lib/store-service.ts`, so swapping the in-memory repository for a
 * real database (Postgres/Prisma, Supabase, etc.) requires NO frontend
 * refactor.
 */

/* ----------------------------- Catalog ------------------------------ */

export type ProductCategoryId =
  | "boulangerie"
  | "viennoiseries"
  | "patisseries"
  | "gateaux"
  | "boissons";

export interface ProductCategory {
  id: ProductCategoryId;
  /** French label (primary site language) */
  labelFr: string;
  /** English label (secondary site language) */
  labelEn: string;
  /** Short French editorial tagline */
  taglineFr: string;
  taglineEn: string;
}

export interface Product {
  id: string;
  categoryId: ProductCategoryId;
  nameFr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionEn: string;
  /** Price in FCFA (XOF). Integers only — CFA francs have no minor unit. */
  priceFcfa: number;
  /** Product imagery under /public/images (Phase 2: CDN/DB URLs). */
  imageUrl: string;
  /** Ingredient / allergen tags. Keep short; shown as pills. */
  tags: string[];
  allergens: string[];
  /** Signature house items receive animated border beams. */
  isSignature: boolean;
  /** "always" = baked all day (24/7); "on_order" = 48h lead time. */
  availability: "always" | "on_order";
}

/* --------------------------- Custom cakes --------------------------- */

export interface CakeOption {
  id: string;
  labelFr: string;
  labelEn: string;
  /** Absolute surcharge in FCFA (0 = included). */
  priceFcfa: number;
}

export type CakeOccasion =
  | "anniversaire"
  | "mariage"
  | "bapteme"
  | "communion"
  | "entreprise"
  | "autre";

export interface CakeSizeOption {
  id: string;
  servings: number;
  labelFr: string;
  labelEn: string;
  /** Base price in FCFA for this size. */
  priceFcfa: number;
}

export interface CakeConfig {
  occasion: CakeOccasion;
  sizeId: string;
  /** Servings derived from the selected size. */
  servings: number;
  flavorId: string;
  fillingId: string;
  finishId: string;
  /** Hand-piped inscription on the cake (free-text, 60 chars max). */
  inscription: string;
  /** "pickup" at Baconi Razel or "delivery" within Bamako. */
  fulfilment: "pickup" | "delivery";
  /** Requested date (ISO yyyy-mm-dd) — 24/7 scheduling. */
  date: string;
  /** Requested time HH:MM — 24/7 scheduling. */
  time: string;
  /** Optional inspiration reference shared via WhatsApp. */
  inspirationNote: string;
}

export interface CustomCakeRequest {
  id: string;
  reference: string;
  config: CakeConfig;
  /** Live estimate at submission time, FCFA. */
  estimateFcfa: number;
  customerName: string;
  customerPhone: string;
  createdAt: string;
  status: "new" | "quoted" | "confirmed" | "archived";
}

/* ------------------------------ Orders ------------------------------ */

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "delivered"
  | "completed"
  | "cancelled";

export const ORDER_STATUS_LABELS_FR: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  preparing: "En préparation",
  ready: "Prête",
  delivered: "Livrée",
  completed: "Terminée",
  cancelled: "Annulée",
};

export const ORDER_STATUS_LABELS_EN: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready",
  delivered: "Delivered",
  completed: "Completed",
  cancelled: "Cancelled",
};

export interface OrderItem {
  productId: string;
  nameFr: string;
  nameEn: string;
  unitPriceFcfa: number;
  quantity: number;
}

export interface Order {
  id: string;
  /** Human reference, e.g. BPT-2026-0007 (generated server-side). */
  reference: string;
  items: OrderItem[];
  /** Custom cake request embedded when the order includes one. */
  customCake?: CustomCakeRequest;
  fulfilment: "pickup" | "delivery";
  customerName: string;
  customerPhone: string;
  note: string;
  subtotalFcfa: number;
  deliveryFeeFcfa: number;
  totalFcfa: number;
  status: OrderStatus;
  /** ISO timestamp. */
  createdAt: string;
  /** "demo" until Orange Money / Wave / Card is wired (Phase 2). */
  paymentMode: "demo" | "orange_money" | "wave" | "card";
}

/* ------------------------------- Cart ------------------------------- */

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutDraft {
  customerName: string;
  customerPhone: string;
  note: string;
  fulfilment: "pickup" | "delivery";
}
