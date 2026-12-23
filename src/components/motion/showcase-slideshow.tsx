"use client";

import * as React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, Sparkles } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useToast } from "@/components/providers/toast-provider";
import { CATEGORIES } from "@/data/catalog";
import { cn, formatFcfa } from "@/lib/utils";
import { getBlur } from "@/lib/blur";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/** Luxury pace: one slide every 8 seconds. */
const AUTOPLAY_DELAY = 8000;
/** Crossfade settle time (embla scroll duration, ms). */
const FADE_DURATION = 38;

/**
 * Showcase slideshow — Embla Carousel core with the official Fade plugin
 * (seamless crossfades, zero layout shift) + Autoplay at a calm 8s pace.
 *
 * - Pauses on hover, focus and pointer interaction; resumes smoothly
 *   (stopOnInteraction: false) with a full fresh countdown.
 * - Ken Burns drift (scale 1 -> 1.045, GPU transform only) restarts each
 *   time a slide is shown; disabled via the global reduced-motion rules.
 * - Progress pills fill in sync with the autoplay countdown
 *   (autoplay:timerset restarts, autoplay:stop pauses).
 * - Next + previous slides are preloaded (`loading="eager"` on adjacent
 *   images) so crossfades never stall or flash blank.
 * - Swipe/drag, keyboard arrows, and click-to-jump all supported.
 */
export function ShowcaseSlideshow({ slides }: { slides: Product[] }) {
  const { t, lang } = useLanguage();
  const { addProduct } = useCart();
  const { showToast } = useToast();
  const reduced = usePrefersReducedMotion();

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: reduced ? 0 : FADE_DURATION },
    React.useMemo(
      () =>
        reduced
          ? [Fade()]
          : [
              Fade(),
              Autoplay({
                delay: AUTOPLAY_DELAY,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
                stopOnFocusIn: true,
              }),
            ],
      [reduced]
    )
  );

  const [selected, setSelected] = React.useState(0);
  const [previous, setPrevious] = React.useState(0);
  const [timerEpoch, setTimerEpoch] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  /* ---------------------------- embla wiring ---------------------------- */
  React.useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelected(emblaApi.selectedScrollSnap());
      setPrevious(emblaApi.previousScrollSnap());
      // Keep the countdown aligned with the freshly shown slide.
      const autoplay = emblaApi.plugins()?.autoplay;
      if (autoplay && !reduced) autoplay.play();
    };
    const onTimerSet = () => {
      setPaused(false);
      setTimerEpoch((e) => e + 1);
    };
    const onStop = () => setPaused(true);

    emblaApi
      .on("select", onSelect)
      .on("autoplay:timerset", onTimerSet)
      .on("autoplay:play", onTimerSet)
      .on("autoplay:stop", onStop)
      .on("autoplay:timerstopped", onStop);

    /* Sync the initial slide without calling setState synchronously
       inside the effect body (cascading-render lint rule). */
    queueMicrotask(onSelect);
    return () => {
      emblaApi
        .off("select", onSelect)
        .off("autoplay:timerset", onTimerSet)
        .off("autoplay:play", onTimerSet)
        .off("autoplay:stop", onStop)
        .off("autoplay:timerstopped", onStop);
    };
  }, [emblaApi, reduced]);

  const scrollPrev = React.useCallback(
    () => emblaApi?.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = React.useCallback(
    () => emblaApi?.scrollNext(),
    [emblaApi]
  );

  /* Pause when hovering / focusing anywhere over the gallery column */
  const pauseAutoplay = React.useCallback(() => {
    if (!emblaApi || reduced) return;
    emblaApi.plugins()?.autoplay?.stop();
  }, [emblaApi, reduced]);
  const resumeAutoplay = React.useCallback(() => {
    if (!emblaApi || reduced) return;
    emblaApi.plugins()?.autoplay?.play();
  }, [emblaApi, reduced]);

  const slideCount = slides.length;
  const active = slides[Math.min(selected, slideCount - 1)];
  if (!active) return null;

  const activeName = lang === "fr" ? active.nameFr : active.nameEn;
  const activeDesc = lang === "fr" ? active.descriptionFr : active.descriptionEn;
  const activeCat =
    CATEGORIES.find((c) => c.id === active.categoryId) ?? CATEGORIES[0];
  const activeCatLabel = lang === "fr" ? activeCat?.labelFr : activeCat?.labelEn;

  /* Keyboard arrows while focus is inside the gallery */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  };

  return (
    <div
      className="grid items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12"
      onMouseEnter={pauseAutoplay}
      onMouseLeave={resumeAutoplay}
      onFocus={() => pauseAutoplay()}
      onBlur={(e) =>
        e.currentTarget.contains(e.relatedTarget as Node) || resumeAutoplay()
      }
    >
      {/* ---------------- Carousel ---------------- */}
      <div
        ref={emblaRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={t("showcaseTitle")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="glass-panel group relative aspect-[16/13] w-full cursor-grab overflow-hidden rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:aspect-[16/10] active:cursor-grabbing"
      >
        <div className="flex h-full">
          {slides.map((slide, i) => {
            const name = lang === "fr" ? slide.nameFr : slide.nameEn;
            const drifting = i === selected || i === previous;
            /* Adjacent slides preload so crossfades never stall. */
            const adjacent =
              i === selected ||
              (i + 1) % slideCount === selected ||
              (i - 1 + slideCount) % slideCount === selected;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="diapositive"
                aria-label={`${t("showcaseSlideLabel")} ${i + 1} ${t("showcaseSlideOf")} ${slideCount}`}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                <div
                  className={cn(
                    "img-skeleton absolute inset-0",
                    drifting && (i % 2 === 0 ? "kenburns" : "kenburns kenburns-reverse")
                  )}
                >
                  <Image
                    src={slide.imageUrl}
                    alt={name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    placeholder="blur"
                    blurDataURL={getBlur(slide.imageUrl)}
                    loading={adjacent ? "eager" : "lazy"}
                    quality={80}
                    className="object-cover"
                  />
                </div>
                {/* Bottom scrim for dot legibility on bright photos */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />
              </div>
            );
          })}
        </div>

        {/* Signature chip on the active photo */}
        <AnimatePresence mode="wait">
          {active.isSignature && (
            <motion.span
              key={`chip-${selected}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-tactile absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-bright"
            >
              <Sparkles className="h-3 w-3" aria-hidden />
              {t("menuSignature")}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ---------------- Caption + controls ---------------- */}
      <div className="flex min-h-[300px] flex-col sm:min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`caption-${selected}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            <p className="eyebrow">{activeCatLabel}</p>
            <h3 className="display-3 mt-3 text-cream">{activeName}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-muted">
              {activeDesc}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="font-display text-2xl font-semibold text-gold-bright tabular-nums">
                {formatFcfa(active.priceFcfa)}
              </p>
              {active.availability === "always" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/35 bg-sage/10 px-2.5 py-1 text-[0.62rem] font-semibold text-sage-bright">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sage-bright" />
                  {t("menuAlways")}
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  addProduct(active);
                  showToast(`${activeName} — ${t("menuAddToCart")} ✓`);
                }}
                className="glass-tactile inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Plus className="h-4 w-4 text-gold" aria-hidden />
                {t("menuAddToCart")}
              </button>
              <a
                href="#carte"
                className="inline-flex h-11 items-center rounded-full px-4 text-sm font-medium text-cream-muted transition-colors duration-300 ease-[var(--ease-lux)] hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {t("cartBrowse")} →
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress pills + arrows */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={t("showcaseDotsLabel")}
            className="flex items-center gap-1 sm:gap-2"
          >
            {slides.map((slide, i) => {
              const isActive = i === selected;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${t("showcaseGoTo")} ${i + 1}`}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className="group relative flex h-3 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-3.5 sm:w-12"
                >
                  {/* Track — visible only on the active pill (opacity, no width animation) */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-full bg-white/12 transition-opacity duration-400 ease-[var(--ease-lux)]",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {/* Inactive mini dot */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute h-2 w-2.5 rounded-full bg-white/15 transition-opacity duration-400 ease-[var(--ease-lux)] group-hover:bg-gold/35",
                      isActive ? "opacity-0" : "opacity-100"
                    )}
                  />
                  {/* Countdown fill */}
                  {isActive && !reduced && (
                    <span
                      key={`fill-${i}-${timerEpoch}`}
                      aria-hidden
                      className="showcase-progress-fill absolute inset-0 rounded-full bg-gradient-to-r from-caramel to-gold-bright"
                      style={{
                        animationDuration: `${AUTOPLAY_DELAY}ms`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <ArrowButton onClick={scrollPrev} label={t("showcasePrev")}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </ArrowButton>
            <ArrowButton onClick={scrollNext} label={t("showcaseNext")}>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ArrowButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="glass-tactile grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-cream-muted transition-colors duration-300 ease-[var(--ease-lux)] hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
    >
      {children}
    </button>
  );
}
