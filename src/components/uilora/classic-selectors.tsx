"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/**
 * Uilora — Classic Selector (animated pill segmented pattern).
 * Rounded pills, hairline borders, layoutId highlight that glides
 * between options, accent color for selected states.
 * Implements Uilora's theme/compact/accentColor API surface.
 */

export interface SelectorOption<T extends string> {
  value: T;
  label: React.ReactNode;
  /** Optional right-aligned hint (price, meta). */
  hint?: React.ReactNode;
  disabled?: boolean;
}

function SelectorPill<T extends string>({
  option,
  selected,
  onSelect,
  compact,
  accent,
  name,
}: {
  option: SelectorOption<T>;
  selected: boolean;
  onSelect: (v: T) => void;
  compact: boolean;
  accent: string;
  name: string;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={option.disabled}
      disabled={option.disabled}
      name={name}
      onClick={() => onSelect(option.value)}
      className={cn(
        "relative flex cursor-pointer items-center gap-2 justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        compact ? "px-3.5 py-1.5 text-xs" : "px-4 py-2.5 text-sm",
        selected
          ? "border-transparent text-[#1d130a]"
          : "border-hairline bg-canvas-2/60 text-cream-muted hover:border-gold/40 hover:text-cream",
        option.disabled && "cursor-not-allowed opacity-40"
      )}
      style={selected ? { color: "#1d130a" } : undefined}
    >
      {selected && (
        <motion.span
          layoutId={`${name}-pill`}
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(180deg, ${accent}ee, ${accent}bb)`,
            boxShadow: `0 6px 18px -6px ${accent}88`,
          }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 34 }
          }
        />
      )}
      <span className="relative z-10 flex items-center gap-2 font-medium">
        {option.label}
        {option.hint && (
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[0.62rem] font-semibold tabular-nums",
              selected ? "bg-black/15 text-[#1d130a]" : "bg-gold/10 text-gold"
            )}
          >
            {option.hint}
          </span>
        )}
      </span>
    </button>
  );
}

export function ClassicSelector<T extends string>({
  options,
  value,
  onChange,
  name,
  label,
  compact = false,
  accentColor = "#dab06c",
  className,
  wrap = true,
}: {
  options: SelectorOption<T>[];
  value: T | undefined;
  onChange: (v: T) => void;
  /** Group name — unique per instance so layoutIds don't collide. */
  name: string;
  label: string;
  compact?: boolean;
  accentColor?: string;
  className?: string;
  wrap?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        wrap ? "flex flex-wrap gap-2.5" : "inline-flex gap-2.5",
        className
      )}
    >
      {options.map((opt) => (
        <SelectorPill
          key={opt.value}
          option={opt}
          selected={value === opt.value}
          onSelect={onChange}
          compact={compact}
          accent={accentColor}
          name={name}
        />
      ))}
    </div>
  );
}

/**
 * Uilora — Classic Selector (chip multi-select pattern).
 * Filter chips for tags; selected chips fill with the accent and a check.
 */
export function ChipSelector({
  options,
  selected,
  onToggle,
  label,
  accentColor = "#dab06c",
  className,
}: {
  options: { value: string; label: React.ReactNode }[];
  selected: string[];
  onToggle: (v: string) => void;
  label: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((opt) => {
        const isSel = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isSel}
            onClick={() => onToggle(opt.value)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-[border-color,background-color,color,box-shadow] duration-300 ease-[var(--ease-lux)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              isSel
                ? "border-transparent text-[#1d130a]"
                : "border-hairline bg-canvas-2/60 text-cream-muted hover:border-gold/40 hover:text-cream"
            )}
            style={
              isSel
                ? {
                    background: `linear-gradient(180deg, ${accentColor}ee, ${accentColor}bb)`,
                    boxShadow: `0 4px 14px -6px ${accentColor}88`,
                  }
                : undefined
            }
          >
            {isSel && <Check className="h-3 w-3" aria-hidden />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Uilora — Classic Selector (boxed binary toggle pattern).
 * Delivery vs Pickup uses this boxed two-state form.
 */
export function BinaryToggle<T extends string>({
  options,
  value,
  onChange,
  name,
  label,
  accentColor = "#dab06c",
}: {
  options: [SelectorOption<T>, SelectorOption<T>];
  value: T;
  onChange: (v: T) => void;
  name: string;
  label: string;
  accentColor?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const activeIndex = options[0].value === value ? 0 : 1;
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative grid grid-cols-2 gap-1 rounded-2xl border border-hairline bg-canvas-2/60 p-1"
    >
      <motion.span
        aria-hidden
        className="absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-xl"
        style={{
          background: `linear-gradient(180deg, ${accentColor}ee, ${accentColor}bb)`,
          boxShadow: `0 6px 20px -8px ${accentColor}88`,
        }}
        initial={false}
        animate={{
          x: activeIndex === 0 ? "0.25rem" : "calc(100% + 0.25rem)",
        }}
        transition={
          reduced ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 34 }
        }
      />
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            name={name}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              selected ? "text-[#1d130a]" : "text-cream-muted hover:text-cream"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
