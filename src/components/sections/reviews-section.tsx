"use client";

import * as React from "react";
import { Quote, Star, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Reveal } from "@/components/motion/scroll-animations";
import { Marquee } from "@/components/magicui/effects";
import { REVIEW_THEMES, VERIFIED, VERIFIED_REVIEWS } from "@/data/catalog";

/**
 * 5.0★ reviews marquee — Magic UI marquee with the verified Google
 * review cards + recurring themes, right next to the order CTA.
 */
export function ReviewsSection() {
  const { t, lang } = useLanguage();

  const cards = VERIFIED_REVIEWS.map((review, i) => (
    <ReviewCard
      key={review.author}
      author={review.author}
      text={lang === "fr" ? review.textFr : review.textEn}
      timeAgo={lang === "fr" ? review.timeAgoFr : review.timeAgoEn}
      index={i}
      verifiedLabel={t("reviewsVerified")}
    />
  ));

  return (
    <section id="avis" aria-labelledby="avis-heading" className="relative z-10 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("reviewsEyebrow")}</p>
          <h2 id="avis-heading" className="display-2 mt-4 text-cream">
            {t("reviewsTitle")}
          </h2>
          <p className="mt-4 text-cream-muted">{t("reviewsSubtitle")}</p>

          {/* Big rating summary */}
          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-hairline bg-panel/70 px-6 py-4">
            <span className="font-display text-4xl font-semibold text-gold-bright">
              {VERIFIED.rating.toFixed(1).replace(".", ",")}
            </span>
            <span className="flex flex-col items-start gap-1">
              <span className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </span>
              <span className="text-xs text-cream-muted">
                {VERIFIED.reviewCount} {lang === "fr" ? "avis Google vérifiés" : "verified Google reviews"}
              </span>
            </span>
          </div>
        </Reveal>
      </div>

      {/* Reviews marquee */}
      <Reveal delay={0.15} className="mt-12">
        <p className="sr-only">{t("reviewsSubtitle")}</p>
        <Marquee ariaLabel={t("reviewsMarqueeLabel")} className="py-2">
          {cards}
        </Marquee>
        <Marquee ariaLabel={t("reviewsMarqueeLabel")} reverse className="mt-4 py-2">
          {cards}
        </Marquee>
      </Reveal>

      {/* Themes + CTA */}
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-wrap justify-center gap-2">
            {REVIEW_THEMES.map((theme) => (
              <span
                key={theme.en}
                className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage/10 px-3.5 py-1.5 text-xs font-semibold text-sage-bright"
              >
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                {lang === "fr" ? theme.fr : theme.en}
              </span>
            ))}
          </div>
          <a
            href={VERIFIED.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-gold"
          >
            {t("reviewsSeeAll")} →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ReviewCard({
  author,
  text,
  timeAgo,
  index,
  verifiedLabel,
}: {
  author: string;
  text: string;
  timeAgo: string;
  index: number;
  verifiedLabel: string;
}) {
  return (
    <figure className="hairline-panel w-[300px] shrink-0 rounded-2xl p-5 sm:w-[340px]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-0.5" aria-label="5 / 5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
          ))}
        </span>
        <Quote className="h-4 w-4 text-gold/50" aria-hidden />
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-cream">
        “{text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-hairline-soft pt-3">
        <span
          aria-hidden
          className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 bg-canvas-2 font-display text-sm font-semibold text-gold"
        >
          {author
            .split(" ")
            .map((p) => p[0])
            .slice(0, 2)
            .join("")}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-cream">{author}</span>
          <span className="text-[0.65rem] text-cream-dim">
            {verifiedLabel} • {timeAgo}
          </span>
        </span>
        {index === 0 && (
          <span className="sr-only">{verifiedLabel}</span>
        )}
      </figcaption>
    </figure>
  );
}
