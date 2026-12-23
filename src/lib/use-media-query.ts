"use client";

import { useSyncExternalStore } from "react";

/**
 * Hydration-safe media query via useSyncExternalStore — the SSR
 * snapshot is always `false`, so server and first client render match,
 * then React re-syncs with the real media state after hydration.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** True when fine-pointer hover is available AND motion is allowed. */
export function useTiltCapable(): boolean {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  return finePointer && motionAllowed;
}

/** True when the user prefers reduced motion (hydration-safe). */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
