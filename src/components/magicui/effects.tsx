"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

type ShimmerButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: React.ReactNode;
};

/**
 * Magic UI — Shimmer Button pattern, upgraded with tactile glass depth.
 *
 * The gold gradient now sits over a dark-glass base with a crisp inner
 * top specular highlight, and the press feedback is a soft spring
 * (scale 0.98) instead of a linear CSS transition. The gold sweep
 * travels across the label; both the sweep and the press spring are
 * disabled for prefers-reduced-motion users.
 */
export function ShimmerButton({
  children,
  className,
  ...props
}: ShimmerButtonProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.button
      whileTap={reduced ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={cn(
        "group relative inline-flex h-13 cursor-pointer select-none items-center justify-center overflow-hidden rounded-full px-8 font-semibold",
        "bg-gradient-to-b from-[#e7c285] to-[#c9995a] text-[#231809]",
        "shadow-[inset_0_1px_0_rgba(255,248,236,0.45),inset_0_-1px_0_rgba(94,58,18,0.35),0_10px_30px_-8px_rgba(218,176,108,0.5)]",
        "transition-[box-shadow,filter] duration-300 ease-[var(--ease-lux)] hover:shadow-[inset_0_1px_0_rgba(255,248,236,0.5),inset_0_-1px_0_rgba(94,58,18,0.35),0_14px_44px_-8px_rgba(218,176,108,0.65)] hover:brightness-105",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          reduced
            ? "bg-[linear-gradient(110deg,transparent_35%,rgba(255,248,236,0.25)_50%,transparent_65%)]"
            : "animate-[var(--animate-shimmer)] bg-[linear-gradient(110deg,transparent_25%,rgba(255,248,236,0.38)_50%,transparent_75%)] bg-[length:200%_100%]"
        )}
      />
      <span className="relative flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

/**
 * Magic UI — Border Beam pattern.
 * A gold light travels along the panel border (offset-path). Falls back
 * to a static gold hairline under prefers-reduced-motion.
 */
export function BorderBeam({
  className,
  beamClassName,
  duration = 6,
}: {
  className?: string;
  beamClassName?: string;
  duration?: number;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border border-gold/30",
        className
      )}
    >
      {reduced ? null : (
        <div
          className={cn(
            "absolute inset-0 rounded-[inherit]",
            "p-px [offset-path:rect(0_auto_auto_0_round_100%)] [animation:var(--animate-beam)]",
            beamClassName
          )}
          style={{ animationDuration: `${duration}s` }}
        >
          <span className="absolute h-full w-20 rounded-full bg-gradient-to-r from-transparent via-gold-bright to-transparent opacity-80 blur-[2px]" />
        </div>
      )}
    </div>
  );
}

/**
 * Magic UI — Marquee pattern.
 * Children duplicated once, track translated -50% for a seamless loop.
 * Pauses on hover/focus via .marquee-paused wrapper; static under
 * prefers-reduced-motion (CSS global disables the keyframes).
 */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        pauseOnHover && "marquee-paused",
        className
      )}
      role="group"
      aria-label={ariaLabel}
    >
      <div
        className="marquee-track flex w-max animate-[var(--animate-marquee)] items-center gap-5 pr-5"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {children}
        <span aria-hidden className="contents">
          {children}
        </span>
      </div>
    </div>
  );
}
