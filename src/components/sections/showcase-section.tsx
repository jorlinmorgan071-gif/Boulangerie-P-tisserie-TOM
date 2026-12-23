"use client";

import * as React from "react";
import type { Product } from "@/types/store";
import { ShowcaseSlideshow } from "@/components/motion/showcase-slideshow";
import { Reveal } from "@/components/motion/scroll-animations";
import { useLanguage } from "@/components/providers/language-provider";

/**
 * "La Vitrine" — slow, editorial showcase slideshow built from the
 * catalog's signature creations, so the Phase 2 Admin swap keeps it
 * current without touching this section.
 */
export function ShowcaseSection({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const signature = React.useMemo(
    () => products.filter((p) => p.isSignature),
    [products]
  );

  if (signature.length < 2) return null;

  return (
    <section
      id="vitrine"
      aria-labelledby="vitrine-heading"
      className="canvas-atmosphere relative z-10 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t("showcaseEyebrow")}</p>
          <h2 id="vitrine-heading" className="display-2 mt-4 text-cream">
            {t("showcaseTitle")}
          </h2>
          <p className="mt-4 text-cream-muted">{t("showcaseSubtitle")}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 sm:mt-12">
          <ShowcaseSlideshow slides={signature} />
        </Reveal>
      </div>
    </section>
  );
}
