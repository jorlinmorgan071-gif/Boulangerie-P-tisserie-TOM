"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, Cake, MapPin, ShoppingBasket, Star } from "lucide-react";
import {
  useAnimeEntrance,
  useAnimeFloating,
} from "@/components/anime/use-anime";
import { ShimmerButton } from "@/components/magicui/effects";
import { OpenStatusBadge } from "@/components/kokonut/open-status-badge";
import { useLanguage } from "@/components/providers/language-provider";
import { useCart } from "@/components/providers/cart-provider";
import { VERIFIED } from "@/data/catalog";
import { cn } from "@/lib/utils";
import { getBlur } from "@/lib/blur";
import { usePrefersReducedMotion, useMediaQuery } from "@/lib/use-media-query";

/** Ambient photos cycling slowly behind the hero copy (crossfade + Ken Burns). */
const AMBIENT_SLIDES = [
  { src: "/images/hero-ambient.jpg", reverse: false },
  { src: "/images/vien-display.jpg", reverse: true },
  { src: "/images/bread-artisan.jpg", reverse: false },
] as const;

const AMBIENT_INTERVAL = 9000;
const AMBIENT_CROSSFADE = 1.8;

/**
 * Cinematic hero — full-viewport pastry showcase with a slow ambient
 * background crossfade, mouse + scroll parallax (CSS 3D layers,
 * WebGL-free), anime.js entrance choreography and a floating shadow on
 * the centerpiece. Entrance targets only start hidden when motion is
 * allowed; reduced-motion users see everything immediately, and the
 * ambient background settles to a single static photograph.
 */
export function HeroSection() {
  const { t } = useLanguage();
  const { setOpen } = useCart();
  const reduced = usePrefersReducedMotion();
  const motionOk = useMediaQuery("(prefers-reduced-motion: no-preference)");

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const showcaseRef = React.useRef<HTMLDivElement | null>(null);

  useAnimeEntrance(sectionRef);
  useAnimeFloating(showcaseRef);

  /* Scroll parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const bgY = useTransform(scrollY, [0, 1], ["0%", "22%"]);
  const fgY = useTransform(scrollY, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollY, [0, 0.75], [1, 0]);

  /* Mouse parallax (fine pointers only) */
  const mouseX = useClientPointerX();
  const mouseY = useClientPointerY();
  const layer1X = useParallax(mouseX, 18);
  const layer1Y = useParallax(mouseY, 12);
  const layer2X = useParallax(mouseX, -26);
  const layer2Y = useParallax(mouseY, -18);
  const layer3X = useParallax(mouseX, 38);
  const layer3Y = useParallax(mouseY, 26);

  /** Pre-animation hidden state — only when motion is allowed. */
  const anim = (extra?: string) => cn(extra, motionOk && "opacity-0");

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="canvas-atmosphere relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Ambient background slideshow + gradient */}
      <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { y: bgY }}>
        <div className="absolute inset-0 scale-110">
          <AmbientCrossfade />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/80 to-canvas/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/60" />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:px-8"
        style={reduced ? undefined : { y: fgY, opacity: fade }}
      >
        {/* ------------------ Copy column ------------------ */}
        <div className="max-w-2xl">
          <p data-anime="eyebrow" className={anim("eyebrow mb-6")}>
            {t("heroEyebrow")}
          </p>

          <h1 id="hero-heading" className="display-1 text-cream">
            <span data-anime="title" className={anim("block")}>
              {t("heroTitle1")}{" "}
              <em className="gold-text font-semibold not-italic">{t("heroTitleGold")}</em>{" "}
              {t("heroTitle2")}
            </span>
          </h1>

          <p
            data-anime="subtitle"
            className={anim("mt-6 max-w-xl text-base leading-relaxed text-cream-muted sm:text-lg")}
          >
            {t("heroSubtitle")}
          </p>

          {/* Dual CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <div data-anime="cta" className={anim()}>
              <ShimmerButton onClick={() => setOpen(true)}>
                <ShoppingBasket className="h-4.5 w-4.5" aria-hidden />
                {t("heroCtaOrder")}
              </ShimmerButton>
            </div>
            <div data-anime="cta" className={anim()}>
              <a
                href="#sur-mesure"
                className="glass-tactile inline-flex h-13 items-center justify-center gap-2 rounded-full px-8 font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Cake className="h-4.5 w-4.5 text-gold" aria-hidden />
                {t("heroCtaCake")}
              </a>
            </div>
          </div>

          {/* Social proof + status pills */}
          <div data-anime="badge" className={anim("mt-10 flex flex-wrap items-center gap-3")}>
            <OpenStatusBadge openLabel={t("heroBadgeOpen")} closedLabel={t("heroBadgeOpen")} />
            <span className="glass-blur inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/45 px-3.5 py-1.5 text-xs font-medium text-cream-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <MapPin className="h-3.5 w-3.5 text-caramel" aria-hidden />
              {t("heroBadgeLocation")}
            </span>
            <a
              href="#avis"
              className="glass-tactile inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    data-anime="star"
                    className={cn("h-3.5 w-3.5 fill-gold text-gold", motionOk && "opacity-0")}
                  />
                ))}
              </span>
              <span className="text-gold-bright">
                {VERIFIED.rating.toFixed(1).replace(".", ",")}
              </span>
              <span className="text-cream-muted">{t("heroBadgeRating")}</span>
            </a>
          </div>
        </div>

        {/* ------------------ Floating showcase ------------------ */}
        <motion.div
          className="relative mx-auto hidden aspect-[4/5] w-full max-w-md [perspective:1400px] sm:block lg:max-w-none"
          style={reduced ? undefined : { y: fgY }}
        >
          <div ref={showcaseRef} className="absolute inset-0 [transform-style:preserve-3d]">
            {/* Layer 3 — back plate */}
            <ParallaxLayer x={layer3X} y={layer3Y} depth={-140} dim>
              <div className="glass-blur relative h-full w-full overflow-hidden rounded-[2rem] border border-hairline shadow-panel">
                <Image
                  src="/images/vien-assortment.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 384px, 480px"
                  placeholder="blur"
                  blurDataURL={getBlur("/images/vien-assortment.jpg")}
                  className="object-cover opacity-90"
                />
              </div>
            </ParallaxLayer>

            {/* Layer 2 — mid: celebration cake */}
            <ParallaxLayer x={layer2X} y={layer2Y} depth={-40} className="right-0 top-8 w-[62%]">
              <div className="glass-blur relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-hairline shadow-panel">
                <Image
                  src="/images/cake-gold.jpg"
                  alt="Gâteau de célébration doré"
                  fill
                  sizes="300px"
                  placeholder="blur"
                  blurDataURL={getBlur("/images/cake-gold.jpg")}
                  className="object-cover"
                />
                <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent p-4 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    Gâteau Sur-Mesure
                  </p>
                </div>
              </div>
            </ParallaxLayer>

            {/* Layer 1 — front hero cake (LCP image — keep priority) */}
            <ParallaxLayer x={layer1X} y={layer1Y} depth={90} className="bottom-2 left-0 w-[52%]">
              <div
                className="glass-blur relative aspect-square overflow-hidden rounded-[1.6rem] border border-hairline shadow-panel-lg"
                style={{ transform: "translateZ(60px)" }}
              >
                <Image
                  src="/images/hero-cake.jpg"
                  alt="Entremet chocolat et dorure — pièce signature"
                  fill
                  priority
                  sizes="280px"
                  placeholder="blur"
                  blurDataURL={getBlur("/images/hero-cake.jpg")}
                  className="object-cover"
                />
              </div>
            </ParallaxLayer>

            {/* Floating 24/7 chip — top-left, clear of the FAB stack */}
            <motion.div
              className="absolute -left-2 top-16 z-10 sm:-left-4"
              style={reduced ? undefined : { x: layer1X, y: layer1Y }}
            >
              <div className="glass-blur flex items-center gap-2.5 rounded-full border border-hairline bg-canvas/50 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <OpenStatusBadge
                  openLabel="24h/24"
                  closedLabel="24h/24"
                  className="border-0 bg-transparent px-0 py-0"
                />
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream-muted">
                  {t("heroFreshNight")}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <a
        href="#carte"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cream-dim transition-colors duration-300 ease-[var(--ease-lux)] hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
      >
        {t("heroScroll")}
        <ArrowDown
          className="mx-auto mt-2 h-4 w-4 animate-[var(--animate-soft-bob)]"
          aria-hidden
        />
      </a>
    </section>
  );
}

/* --------------------------- helpers --------------------------- */

/**
 * Slow ambient background: a calm crossfade between three atmosphere
 * photographs, each drifting with an ultra-subtle Ken Burns zoom
 * (transform/opacity only). Disabled entirely — one static photo —
 * under prefers-reduced-motion.
 */
function AmbientCrossfade() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % AMBIENT_SLIDES.length),
      AMBIENT_INTERVAL
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  const slide = AMBIENT_SLIDES[index];

  if (reduced) {
    return (
      <Image
        src={AMBIENT_SLIDES[0].src}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={getBlur(AMBIENT_SLIDES[0].src)}
        className="object-cover opacity-[0.26]"
      />
    );
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={slide.src}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: AMBIENT_CROSSFADE, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={cn(
            "absolute inset-0",
            slide.reverse ? "kenburns kenburns-reverse" : "kenburns"
          )}
          style={{ animationDuration: `${AMBIENT_INTERVAL + AMBIENT_CROSSFADE}ms` }}
        >
          <Image
            src={slide.src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={getBlur(slide.src)}
            className="object-cover opacity-[0.26]"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function ParallaxLayer({
  x,
  y,
  depth,
  className,
  dim,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  className?: string;
  dim?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={cn("absolute", dim && "inset-x-6 top-2 h-[76%]", className)}
      style={{ x, y, translateZ: `${depth}px` }}
    >
      {children}
    </motion.div>
  );
}

function useClientPointerX() {
  const mv = useSpring(0, { stiffness: 60, damping: 20 });
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => mv.set(e.clientX / window.innerWidth - 0.5);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mv]);
  return mv;
}

function useClientPointerY() {
  const mv = useSpring(0, { stiffness: 60, damping: 20 });
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => mv.set(e.clientY / window.innerHeight - 0.5);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mv]);
  return mv;
}

function useParallax(source: MotionValue<number>, amplitude: number) {
  return useTransform(source, (v) => v * amplitude);
}
