"use client";

/**
 * Cart external store (useSyncExternalStore contract).
 * The store keeps only serializable state so it can persist to
 * localStorage and hydrate after render without setState-in-effect.
 * Product objects are resolved by the provider at render time.
 */

import type { CakeConfig } from "@/types/store";

const STORAGE_KEY = "bpt-cart-v1";

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface CartState {
  lines: CartLine[];
  pendingCake: { config: CakeConfig; estimateFcfa: number } | null;
  fulfilment: "pickup" | "delivery";
}

const EMPTY: CartState = { lines: [], pendingCake: null, fulfilment: "pickup" };

let state: CartState = EMPTY;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartState;
      if (Array.isArray(parsed.lines)) {
        state = {
          lines: parsed.lines.filter(
            (l) => typeof l?.productId === "string" && Number.isFinite(l?.quantity)
          ),
          pendingCake: parsed.pendingCake ?? null,
          fulfilment: parsed.fulfilment === "delivery" ? "delivery" : "pickup",
        };
      }
    }
  } catch {
    /* corrupted storage — start fresh */
  }
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full/unavailable — keep in-memory session cart */
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

function setState(next: CartState): void {
  state = next;
  persist();
  emit();
}

export function subscribeCart(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function getCart(): CartState {
  return state;
}

export function getServerCart(): CartState {
  return EMPTY;
}

/* --------------------------- mutations --------------------------- */

export function addLine(productId: string, qty: number): void {
  const existing = state.lines.find((l) => l.productId === productId);
  const lines = existing
    ? state.lines.map((l) =>
        l.productId === productId ? { ...l, quantity: l.quantity + qty } : l
      )
    : [...state.lines, { productId, quantity: qty }];
  setState({ ...state, lines });
}

export function updateLine(productId: string, qty: number): void {
  if (qty <= 0) {
    removeLine(productId);
    return;
  }
  setState({
    ...state,
    lines: state.lines.map((l) =>
      l.productId === productId ? { ...l, quantity: Math.min(99, qty) } : l
    ),
  });
}

export function removeLine(productId: string): void {
  setState({ ...state, lines: state.lines.filter((l) => l.productId !== productId) });
}

export function setPendingCake(
  cake: { config: CakeConfig; estimateFcfa: number } | null
): void {
  setState({ ...state, pendingCake: cake });
}

export function setFulfilment(f: "pickup" | "delivery"): void {
  setState({ ...state, fulfilment: f });
}

export function clearCart(): void {
  setState(EMPTY);
}
