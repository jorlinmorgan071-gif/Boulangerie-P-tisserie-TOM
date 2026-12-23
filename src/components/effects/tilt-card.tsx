"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useTiltCapable } from "@/lib/use-media-query";

/**
 * Interactive tilt card — CSS 3D perspective + Framer Motion springs
 * (the sanctioned WebGL-free path for product cards). Degrades to a
 * static card on touch devices and for prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 7,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}) {
  const active = useTiltCapable();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), spring);
  const glareBackground = useTransform(
    [px, py] as [MotionValue<number>, MotionValue<number>],
    ([x, y]: number[]) =>
      `radial-gradient(320px circle at ${x * 100}% ${y * 100}%, rgba(232,196,141,0.16), transparent 65%)`
  );

  return (
    <motion.div
      className={cn("group/tilt relative [perspective:1100px]", className)}
      style={active ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      onPointerMove={(e) => {
        if (!active) return;
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
      {glare && active && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          style={{ background: glareBackground }}
        />
      )}
    </motion.div>
  );
}
