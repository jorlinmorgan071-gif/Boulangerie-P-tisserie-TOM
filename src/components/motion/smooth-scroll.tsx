"use client";

import * as React from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { frame, cancelFrame } from "motion/react";
import "lenis/dist/lenis.css";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/**
 * Global smooth-scroll wrapper — Lenis driven from Motion's frame loop
 * (motion.dev/docs/lenis recipe).
 *
 * `frame.setup(update, true)` keeps the callback firing every frame, and
 * because the setup step runs before Motion's read step, Lenis writes the
 * new scroll position BEFORE useScroll / useTransform measure it — so
 * scroll-linked animations stay frame-accurate with zero jitter, and no
 * second rAF loop exists.
 *
 * `autoRaf: false` disables Lenis' internal loop (Motion owns the frame).
 * `anchors: true` lets Lenis intercept #anchor links (header nav, hero
 * scroll hint) and glide to them.
 *
 * prefers-reduced-motion: Lenis interpolation is disabled entirely —
 * children render without the wrapper and native scrolling is used.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = React.useRef<LenisRef | null>(null);

  React.useEffect(() => {
    if (reduced) return;

    function update({ timestamp }: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(timestamp);
    }

    frame.setup(update, true);
    return () => cancelFrame(update);
  }, [reduced]);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.08,
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}

/**
 * Freeze Lenis page scrolling while a modal / drawer is open.
 * Radix already locks native overflow; this stops Lenis' virtual scroll
 * so the page behind a dialog truly stays put.
 *
 * Render INSIDE `<DialogPrimitive.Content>` (or any node that only mounts
 * when the modal is open) — a plain hook in the sheet/dialog wrapper
 * would mount while closed and stop Lenis forever. Mounted-only = the
 * effect naturally releases on close.
 */
export function LenisScrollLock() {
  const lenis = useLenis();
  React.useEffect(() => {
    if (!lenis) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis]);
  return null;
}
