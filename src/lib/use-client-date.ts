"use client";

import { useSyncExternalStore } from "react";

/**
 * Client-only date reads that stay prerender-safe: the server snapshot
 * is a static fallback (React uses it during hydration), the client
 * snapshot is cached per calendar day so `useSyncExternalStore` sees a
 * stable reference. Prevents `new Date()` from being baked into the
 * static prerender.
 */

let cachedDay: string | null = null;
let cachedYear = 0;

function todayString(): string {
  const now = new Date();
  const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
  if (cachedDay !== day) cachedDay = day;
  return cachedDay;
}

function yearNumber(): number {
  const year = new Date().getFullYear();
  if (cachedYear !== year) cachedYear = year;
  return cachedYear;
}

const noopSubscribe = () => () => {};

/** Today as yyyy-mm-dd (client); "" during prerender. */
export function useToday(): string {
  return useSyncExternalStore(noopSubscribe, todayString, () => "");
}

/** Current year (client); the launch year during prerender. */
export function useCurrentYear(): number {
  return useSyncExternalStore(noopSubscribe, yearNumber, () => 2026);
}
