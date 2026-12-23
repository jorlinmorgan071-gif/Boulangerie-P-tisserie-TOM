"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Kokonut UI — Quantity Stepper pattern.
 * Compact pill stepper with hairline borders and gold focus ring.
 */
export function QuantityStepper({
  value,
  onDecrease,
  onIncrease,
  min = 0,
  max = 99,
  label,
  size = "md",
}: {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
  max?: number;
  /** Accessible description announced on change. */
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-8" : "h-10";
  const w = size === "sm" ? "w-8" : "w-10";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border border-hairline bg-canvas-2/70",
        h
      )}
    >
      <button
        type="button"
        aria-label={`${label} −1`}
        onClick={onDecrease}
        disabled={value <= min}
        className={cn(
          "grid cursor-pointer place-items-center rounded-full text-cream-muted transition-colors hover:text-gold disabled:opacity-40",
          w,
          h
        )}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span
        aria-live="polite"
        aria-atomic
        className="min-w-8 text-center text-sm font-semibold tabular-nums text-cream"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`${label} +1`}
        onClick={onIncrease}
        disabled={value >= max}
        className={cn(
          "grid cursor-pointer place-items-center rounded-full text-cream-muted transition-colors hover:text-gold disabled:opacity-40",
          w,
          h
        )}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
