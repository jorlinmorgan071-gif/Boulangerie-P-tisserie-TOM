"use client";

/**
 * Language external store (useSyncExternalStore contract).
 * SSR/hydration snapshot is always "fr" (matches server HTML); the
 * client snapshot reads the persisted preference after hydration, so
 * React re-syncs without hydration mismatches and without setState
 * inside effects.
 */

import type { Lang } from "./i18n";

const STORAGE_KEY = "bpt-lang";

let current: Lang = "fr";
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") current = saved;
    document.documentElement.lang = current;
  } catch {
    /* storage unavailable — stay French */
  }
}

export function subscribeLang(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function getLang(): Lang {
  return current;
}

export function getServerLang(): Lang {
  return "fr";
}

export function setLang(next: Lang): void {
  if (current === next) return;
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode — preference stays for this session */
  }
  if (typeof document !== "undefined") document.documentElement.lang = next;
  for (const listener of listeners) listener();
}
