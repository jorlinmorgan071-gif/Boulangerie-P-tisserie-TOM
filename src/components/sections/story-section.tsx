"use client";

import * as React from "react";
import Image from "next/image";
import { Flame, Star } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/motion/scroll-animations";
import { VERIFIED } from "@/data/catalog";
import { getBlur } from "@/lib/blur";

/**
 * Split-screen editorial story block (21st.dev / Vengence-style curated
 * section): full-bleed image column + copy column with stat tiles.
 */
export function StorySection() {
  const { t } = useLanguage();

  const stats = [
    { label: t("storyStat1"), value: t("storyStat1Value"), accent: "sage" },
    { label: t("storyStat2"), value: t("storyStat2Value"), accent: "gold" },
    { label: t("storyStat3"), value: t("storyStat3Value"), accent: "cream" },
  ];

  return (
    <section id="maison" aria-labelledby="maison-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-hairline lg:grid-cols-2">
          {/* Image column */}
          <div className="img-skeleton relative min-h-[320px] lg:min-h-[560px]">
            <Image
              src="/images/story-baker.jpg"
              alt={t("storyImgAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={getBlur("/images/story-baker.jpg")}
              quality={80}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-canvas/30 lg:bg-gradient-to-r" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-panel glass-blur flex items-center gap-4 rounded-2xl p-4">
                <Flame className="h-8 w-8 shrink-0 text-caramel" aria-hidden strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-semibold text-cream">{t("heroFreshNight")}</p>
                  <p className="text-xs text-cream-muted">{t("heroFreshNightDesc")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copy column */}
          <div className="flex flex-col justify-center gap-6 bg-panel p-8 sm:p-12 lg:p-14">
            <Reveal>
              <p className="eyebrow">{t("storyEyebrow")}</p>
              <h2 id="maison-heading" className="display-2 mt-4 text-cream">
                {t("storyTitle")}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="leading-relaxed text-cream-muted">{t("storyP1")}</p>
              <p className="mt-4 leading-relaxed text-cream-muted">{t("storyP2")}</p>
            </Reveal>
            <Reveal delay={0.2} className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-hairline-soft bg-canvas-2/60 p-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]"
                >
                  <p
                    className={
                      stat.accent === "sage"
                        ? "font-display text-2xl font-semibold text-sage-bright"
                        : stat.accent === "gold"
                          ? "font-display text-2xl font-semibold text-gold-bright"
                          : "font-display text-2xl font-semibold text-cream"
                    }
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream-dim">
                    {stat.label}
                  </p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.28} className="flex flex-wrap items-center gap-4">
              <a
                href="#carte"
                className="inline-flex h-12 items-center rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a] px-7 text-sm font-semibold text-[#231809] shadow-[inset_0_1px_0_rgba(255,248,236,0.42),inset_0_-1px_0_rgba(94,58,18,0.3)] transition-[box-shadow,filter,transform] duration-300 ease-[var(--ease-lux)] hover:shadow-[0_14px_40px_-8px_rgba(218,176,108,0.6)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {t("storyCta")}
              </a>
              <p className="flex items-center gap-2 text-xs text-cream-muted">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
                {VERIFIED.rating.toFixed(1).replace(".", ",")} / 5 — {VERIFIED.reviewCount}{" "}
                {t("heroStars")}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
