"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CakeConfig, CartItem, Order, Product } from "@/types/store";
import { estimateCakePriceFcfa } from "@/lib/store-service";
import { ORDER_DELIVERY_FEE_FCFA } from "@/data/catalog";
import {
  addLine,
  clearCart,
  getCart,
  getServerCart,
  removeLine,
  setFulfilment as setStoreFulfilment,
  setPendingCake as setStorePendingCake,
  subscribeCart,
  updateLine,
} from "@/lib/cart-store";

export interface PendingCake {
  config: CakeConfig;
  estimateFcfa: number;
}

interface CartContextValue {
  items: CartItem[];
  pendingCake: PendingCake | null;
  hydrated: boolean;
  itemCount: number;
  subtotalFcfa: number;
  deliveryFeeFcfa: number;
  totalFcfa: number;
  fulfilment: "pickup" | "delivery";
  setFulfilment: (f: "pickup" | "delivery") => void;
  addItem: (productId: string, qty?: number) => void;
  addProduct: (product: Product, qty?: number) => void;
  updateQuantity: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  setPendingCake: (cake: PendingCake | null) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Last confirmed order drives the confirmation celebration. */
  lastOrder: Order | null;
  setLastOrder: (order: Order | null) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Cart drawer state: persisted lines live in the external cart store
 * (localStorage, hydration-safe via useSyncExternalStore); transient
 * UI state (drawer open, last order) is plain useState set from event
 * handlers only.
 */
export function CartProvider({
  products,
  children,
}: {
  products: Product[];
  children: ReactNode;
}) {
  const store = useSyncExternalStore(subscribeCart, getCart, getServerCart);
  const [open, setOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const items = useMemo<CartItem[]>(
    () =>
      store.lines
        .map((line) => {
          const product = products.find((p) => p.id === line.productId);
          return product ? { product, quantity: line.quantity } : null;
        })
        .filter((x): x is CartItem => x !== null),
    [store.lines, products]
  );

  const addProduct = useCallback((product: Product, qty = 1) => {
    addLine(product.id, qty);
  }, []);

  const addItem = useCallback((productId: string, qty = 1) => {
    addLine(productId, qty);
  }, []);

  const updateQuantity = useCallback((productId: string, qty: number) => {
    updateLine(productId, qty);
  }, []);

  const removeItem = useCallback((productId: string) => {
    removeLine(productId);
  }, []);

  const setPendingCake = useCallback((cake: PendingCake | null) => {
    setStorePendingCake(cake);
  }, []);

  const setFulfilment = useCallback((f: "pickup" | "delivery") => {
    setStoreFulfilment(f);
  }, []);

  const clear = useCallback(() => {
    clearCart();
    setLastOrder(null);
  }, []);

  const itemCount = items.reduce((n, i) => n + i.quantity, 0);
  const subtotalFcfa =
    items.reduce((s, i) => s + i.product.priceFcfa * i.quantity, 0) +
    (store.pendingCake ? store.pendingCake.estimateFcfa : 0);
  const deliveryFeeFcfa = store.fulfilment === "delivery" ? ORDER_DELIVERY_FEE_FCFA : 0;
  const totalFcfa = subtotalFcfa + deliveryFeeFcfa;

  const value = useMemo(
    () => ({
      items,
      pendingCake: store.pendingCake,
      hydrated: true,
      itemCount,
      subtotalFcfa,
      deliveryFeeFcfa,
      totalFcfa,
      fulfilment: store.fulfilment,
      setFulfilment,
      addItem,
      addProduct,
      updateQuantity,
      removeItem,
      setPendingCake,
      clear,
      open,
      setOpen,
      lastOrder,
      setLastOrder,
    }),
    [
      items,
      store.pendingCake,
      store.fulfilment,
      itemCount,
      subtotalFcfa,
      deliveryFeeFcfa,
      totalFcfa,
      setFulfilment,
      addItem,
      addProduct,
      updateQuantity,
      removeItem,
      setPendingCake,
      clear,
      open,
      lastOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export { estimateCakePriceFcfa };
