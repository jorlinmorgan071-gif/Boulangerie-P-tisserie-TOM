"use client";

import * as React from "react";
import { motion, useScroll, useSpring, type HTMLMotionProps } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/**
 * Motion Primitives — Scroll Progress pattern.
 * Fixed top hairline whose scaleX tracks page scroll (spring-smoothed).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-caramel via-gold to-gold-bright"
      style={{ scaleX }}
    />
  );
}

/**
 * Motion Primitives — Reveal pattern.
 * Fade-up section reveal driven by whileInView; collapses to a plain
 * fade under prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Staggered container for shared-element reveals. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
} & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "variants">) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduced ? 0 : 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
