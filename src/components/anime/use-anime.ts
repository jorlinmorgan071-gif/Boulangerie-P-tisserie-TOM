"use client";

import * as React from "react";
import { animate, createTimeline, utils, type JSAnimation, type Timeline } from "animejs";

/**
 * Anime.js v5 — isolated React bindings with strict cleanup.
 * Every animation is tracked and reverted on unmount; all of them bail
 * out for prefers-reduced-motion users.
 *
 * Roles (per site spec):
 *  - useAnimeEntrance : hero entrance choreography
 *  - useAnimeFloating : floating shadow motion on the hero centerpiece
 *  - useAnimeCelebration : order-confirmation celebration
 */

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Pick targets by data attribute inside a root element. */
function q<T extends Element = HTMLElement>(
  root: HTMLElement | null,
  attr: string
): T[] {
  if (!root) return [];
  return Array.from(root.querySelectorAll<T>(`[data-anime="${attr}"]`));
}

/**
 * Hero entrance choreography — eyebrow, title lines, CTAs and badges
 * cascade up with staggered opacity/translate, then the rating stars
 * pop in. Reverted (not just killed) on unmount so DOM state resets.
 */
export function useAnimeEntrance(rootRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const tl: Timeline = createTimeline({
      defaults: { duration: 850, ease: "outExpo" },
    });

    tl.add(q(root, "eyebrow"), {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 700,
    })
      .add(
        q(root, "title"),
        { opacity: [0, 1], translateY: [38, 0], duration: 900 },
        "-=420"
      )
      .add(q(root, "subtitle"), { opacity: [0, 1], translateY: [22, 0] }, "-=520")
      .add(q(root, "cta"), { opacity: [0, 1], translateY: [16, 0], scale: [0.96, 1] }, "-=500")
      .add(q(root, "badge"), { opacity: [0, 1], translateY: [12, 0] }, "-=480");

    const stars = q(root, "star");
    if (stars.length) {
      tl.add(
        stars,
        { opacity: [0, 1], scale: [0.3, 1], duration: 420, ease: "outBack(2)" },
        "-=620"
      );
    }

    return () => {
      tl.revert();
    };
  }, [rootRef]);
}

/**
 * Floating shadow motion — the hero centerpiece gently bobs while its
 * shadow scales/softens in counter-phase, giving the "floating pastry"
 * illusion. Pure transform/opacity so it stays GPU-friendly.
 */
export function useAnimeFloating(targetRef: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const target = targetRef.current;
    if (!target || prefersReducedMotion()) return;

    const anim = animate(target, {
      translateY: [
        { to: -16, duration: 3400, ease: "inOutSine" },
        { to: 0, duration: 3400, ease: "inOutSine" },
      ],
      rotate: [
        { to: -1.2, duration: 3400, ease: "inOutSine" },
        { to: 1.2, duration: 3400, ease: "inOutSine" },
        { to: 0, duration: 3400, ease: "inOutSine" },
      ],
      loop: true,
    });

    return () => {
      anim.revert();
    };
  }, [targetRef]);
}

/**
 * Order-confirmation celebration — gold sparks burst from the center
 * of the confirmation panel. Spark nodes are created imperatively and
 * removed in cleanup; nothing leaks between renders.
 */
export function useAnimeCelebration(
  containerRef: React.RefObject<HTMLElement | null>,
  trigger: unknown
) {
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion() || trigger === null || trigger === undefined)
      return;

    const sparks: HTMLSpanElement[] = [];
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement("span");
      spark.setAttribute("aria-hidden", "true");
      spark.style.cssText = [
        "position:absolute",
        "left:50%",
        "top:44%",
        "width:7px",
        "height:7px",
        "border-radius:999px",
        "pointer-events:none",
        i % 3 === 0
          ? "background:#e8c48d"
          : i % 3 === 1
            ? "background:#c48349"
            : "background:#f8f3ea",
        "opacity:0",
        "z-index:5",
      ].join(";");
      container.appendChild(spark);
      sparks.push(spark);
    }

    const angleStep = (Math.PI * 2) / sparks.length;
    const anims: JSAnimation[] = sparks.map((spark, i) => {
      const angle = angleStep * i;
      const distance = 70 + (i % 4) * 28;
      return animate(spark, {
        opacity: [
          { to: 1, duration: 80 },
          { to: 0, duration: 780, delay: 260 },
        ],
        translateX: { to: Math.cos(angle) * distance, duration: 900 },
        translateY: { to: Math.sin(angle) * distance - 30, duration: 900 },
        scale: [{ to: 1.25, duration: 200 }, { to: 0.3, duration: 700 }],
        ease: "outCubic",
      });
    });

    return () => {
      for (const a of anims) a.revert();
      for (const s of sparks) s.remove();
    };
  }, [containerRef, trigger]);
}

/** Shimmer sweep used on the marquee rating stars (subtle). */
export function useAnimeCountUp(
  targetRef: React.RefObject<HTMLElement | null>,
  value: number,
  trigger: unknown
) {
  React.useEffect(() => {
    const el = targetRef.current;
    if (!el || prefersReducedMotion()) {
      if (el) el.textContent = String(value);
      return;
    }
    if (trigger === null || trigger === undefined) return;

    const obj = { v: 0 };
    const anim = animate(obj, {
      v: value,
      duration: 900,
      ease: "outExpo",
      modifier: utils.round(0),
      onRender: () => {
        el.textContent = String(obj.v);
      },
    });

    return () => {
      anim.revert();
    };
  }, [targetRef, value, trigger]);
}
