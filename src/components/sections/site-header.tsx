"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { ShoppingBasket, Wheat } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/kokonut/language-toggle";
import { VERIFIED } from "@/data/catalog";
import { cn } from "@/lib/utils";
import type { DictKey } from "@/lib/i18n";

const NAV_LINKS: { href: string; key: DictKey }[] = [
  { href: "#carte", key: "navMenu" },
  { href: "#sur-mesure", key: "navCake" },
  { href: "#maison", key: "navStory" },
  { href: "#avis", key: "navReviews" },
  { href: "#contact", key: "navContact" },
];

export function SiteHeader() {
  const { t } = useLanguage();
  const { itemCount, setOpen, hydrated } = useCart();
  const { scrollY } = useScroll();
  const [elevated, setElevated] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setElevated(y > 24);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={cn(
        "fixed inset-x-0 top-0 z-[65] transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-lux)]",
        elevated
          ? "glass-blur border-b border-hairline-soft bg-canvas/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label={`${VERIFIED.name} — accueil`}
        >
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-gradient-to-b from-[#241b14] to-[#17110c] text-gold shadow-[inset_0_1px_0_rgba(218,176,108,0.25)]"
          >
            <Wheat className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="flex flex-col leading-none">
            {/* Full wordmark from sm up; compact mark keeps 375px clear */}
            <span className="display-3 hidden text-lg tracking-wide text-cream sm:block">
              Boulangerie <span className="gold-text italic">Pâtisserie</span>
            </span>
            <span className="display-3 text-lg tracking-wide text-cream sm:hidden">
              B.P. <span className="gold-text italic">TOM</span>
            </span>
            <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-gold">
              TOM — Beaucausière
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[0.8rem] font-medium text-cream-muted transition-colors hover:bg-gold/8 hover:text-cream focus-visible:outline-2 focus-visible:outline-gold"
                >
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t("cartTitle")} (${itemCount})`}
            className="glass-tactile relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ShoppingBasket className="h-4 w-4 text-gold" aria-hidden />
            <span className="hidden sm:inline">{t("navOrder")}</span>
            <span
              aria-hidden
              className={cn(
                "grid h-5.5 min-w-5.5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold tabular-nums text-[#231809]",
                !hydrated && "invisible"
              )}
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
