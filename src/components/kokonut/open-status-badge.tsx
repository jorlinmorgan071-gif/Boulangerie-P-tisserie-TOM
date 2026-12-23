"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Kokonut UI — Open Status Badge pattern.
 * Sage pulse dot + pill; heartbeat disabled under reduced motion.
 */
export function OpenStatusBadge({
  openLabel,
  closedLabel,
  className,
  open = true,
}: {
  openLabel: string;
  closedLabel: string;
  className?: string;
  open?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide",
        open
          ? "border-sage/40 bg-sage/12 text-sage-bright"
          : "border-red-900/50 bg-red-950/30 text-red-300",
        className
      )}
      role="status"
    >
      <span
        aria-hidden
        className={cn(
          "relative inline-block h-2 w-2 rounded-full",
          open ? "bg-sage-bright animate-[var(--animate-pulse-sage)]" : "bg-red-400"
        )}
      />
      {open ? openLabel : closedLabel}
    </span>
  );
}
