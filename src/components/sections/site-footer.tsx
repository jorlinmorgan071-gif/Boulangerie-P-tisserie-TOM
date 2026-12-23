"use client";

import * as React from "react";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone, Wheat } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { VERIFIED } from "@/data/catalog";
import { buildConciergeWhatsAppUrl, telUrl } from "@/lib/whatsapp";
import { useCurrentYear } from "@/lib/use-client-date";

/**
 * Refined editorial footer (21st.dev / Vengence-style layout):
 * brand column + verified contact tiles + hairline legal bar.
 */
export function SiteFooter() {
  const { t, lang } = useLanguage();
  const year = useCurrentYear();

  return (
    <footer className="relative z-10 border-t border-hairline-soft bg-canvas-2">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-panel text-gold"
              >
                <Wheat className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <p className="display-3 text-cream">
                Boulangerie <span className="gold-text italic">Pâtisserie</span> TOM
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-muted">
              {t("storyP1")}
            </p>
            <div className="relative mt-6 h-28 w-full max-w-xs overflow-hidden rounded-2xl border border-hairline-soft">
              <Image
                src="/images/vien-display.jpg"
                alt={t("storyImgAlt2")}
                fill
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas-2/80 to-transparent" />
            </div>
          </div>

          {/* Contact tiles */}
          <div className="space-y-3">
            <p className="eyebrow !text-[0.62rem]">{t("locationEyebrow")}</p>
            <a
              href={VERIFIED.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-hairline-soft bg-panel/60 p-4 text-sm transition-colors hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-gold"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
              <span className="text-cream">{VERIFIED.locationFr}</span>
            </a>
            <a
              href={telUrl}
              className="flex items-start gap-3 rounded-2xl border border-hairline-soft bg-panel/60 p-4 text-sm transition-colors hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-gold"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
              <span className="text-cream">{VERIFIED.phone}</span>
            </a>
            <div className="flex items-start gap-3 rounded-2xl border border-hairline-soft bg-panel/60 p-4 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage-bright" aria-hidden />
              <span className="text-cream">
                {t("locationOpen")}
                <span className="mt-0.5 block text-xs text-cream-muted">
                  {t("locationOpenDesc")}
                </span>
              </span>
            </div>
          </div>

          {/* Concierge */}
          <div className="space-y-3">
            <p className="eyebrow !text-[0.62rem]">{t("locationWhatsapp")}</p>
            <a
              href={buildConciergeWhatsAppUrl(
                lang === "fr"
                  ? "Je souhaite des informations sur un gâteau de célébration / une commande en gros."
                  : "I would like information about a celebration cake / a bulk order."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-[#2f6e4f] bg-[#1f2d25] p-4 text-sm transition-colors hover:border-[#3f8f63] focus-visible:outline-2 focus-visible:outline-sage"
            >
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7fe0a8]" aria-hidden />
              <span className="text-[#9be7bb]">
                {VERIFIED.phone}
                <span className="mt-0.5 block text-xs text-cream-muted">
                  {t("locationWhatsappDesc")}
                </span>
              </span>
            </a>
            <a
              href={`mailto:${VERIFIED.email}`}
              className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas-2/60 p-4 text-sm transition-colors hover:border-gold/60 focus-visible:outline-2 focus-visible:outline-gold"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" aria-hidden />
              <span className="break-all text-cream">
                {VERIFIED.email}
                <span className="mt-0.5 block text-xs text-cream-muted">
                  {t("locationEmailDesc")}
                </span>
              </span>
            </a>
            <nav aria-label="Navigation pied de page" className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
              {[
                { href: "#carte", key: "navMenu" as const },
                { href: "#sur-mesure", key: "navCake" as const },
                { href: "#maison", key: "navStory" as const },
                { href: "#avis", key: "navReviews" as const },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-cream-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
                >
                  {t(link.key)}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-hairline-soft pt-6 text-[0.68rem] text-cream-dim sm:flex-row">
          <p>
            © {year} {VERIFIED.name} — {VERIFIED.locationFr}
          </p>
          <p>
            {lang === "fr"
              ? "Prix affichés en FCFA (XOF). Paiement en ligne bientôt disponible."
              : "Prices shown in FCFA (XOF). Online payment coming soon."}
          </p>
        </div>
      </div>
    </footer>
  );
}
