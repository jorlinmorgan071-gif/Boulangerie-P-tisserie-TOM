"use client";

import * as React from "react";
import Image from "next/image";
import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { useCart } from "@/components/providers/cart-provider";
import { Reveal } from "@/components/motion/scroll-animations";
import { OpenStatusBadge } from "@/components/kokonut/open-status-badge";
import { Button } from "@/components/ui/button";
import { VERIFIED } from "@/data/catalog";
import { buildConciergeWhatsAppUrl, telUrl } from "@/lib/whatsapp";
import { getBlur } from "@/lib/blur";

/**
 * Trust & location — directions card for 4 av. de la Beaucausière, click-to-call,
 * WhatsApp concierge, 24/7 callout, rating proof.
 */
export function LocationSection() {
  const { t, lang } = useLanguage();
  const { setOpen } = useCart();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("locationEyebrow")}</p>
          <h2 id="contact-heading" className="display-2 mt-4 text-cream">
            {t("locationTitle")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Directions card */}
          <Reveal className="hairline-panel relative overflow-hidden rounded-3xl">
            <div className="img-skeleton relative h-56 sm:h-64">
              <Image
                src="/images/bread-artisan.jpg"
                alt={t("locationImgAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                placeholder="blur"
                blurDataURL={getBlur("/images/bread-artisan.jpg")}
                quality={80}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-3">
                <OpenStatusBadge
                  openLabel={t("locationOpen")}
                  closedLabel={t("locationOpen")}
                />
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cream">
                  <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden />
                  {VERIFIED.rating.toFixed(1).replace(".", ",")} • {VERIFIED.reviewCount}{" "}
                  {lang === "fr" ? "avis" : "reviews"}
                </span>
              </div>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-7">
              <InfoTile icon={MapPin} label={t("locationAddressLabel")}>
                {VERIFIED.locationFr}
              </InfoTile>
              <InfoTile icon={Clock} label={t("locationHoursLabel")}>
                {t("locationOpen")}
                <span className="mt-1 block text-[0.7rem] text-cream-dim">
                  {t("locationOpenDesc")}
                </span>
              </InfoTile>
              <InfoTile icon={Phone} label={t("locationPhoneLabel")}>
                <a
                  href={telUrl}
                  className="font-semibold text-gold-bright transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
                >
                  {VERIFIED.phone}
                </a>
                <a
                  href={`mailto:${VERIFIED.email}`}
                  className="mt-1 block text-[0.78rem] break-all text-cream-muted transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-gold"
                >
                  {VERIFIED.email}
                </a>
              </InfoTile>

              <div className="sm:col-span-3 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={VERIFIED.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-tactile inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full font-semibold text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Navigation className="h-4 w-4 text-gold" aria-hidden />
                  {t("locationDirections")}
                </a>
                <a
                  href={telUrl}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a] font-semibold text-[#231809] shadow-[inset_0_1px_0_rgba(255,248,236,0.42),inset_0_-1px_0_rgba(94,58,18,0.3)] transition-[box-shadow,filter,transform] duration-300 ease-[var(--ease-lux)] hover:shadow-[0_14px_40px_-8px_rgba(218,176,108,0.6)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {t("locationCall")}
                </a>
              </div>
            </div>
          </Reveal>

          {/* WhatsApp concierge card */}
          <Reveal delay={0.12} className="flex flex-col gap-6">
            <div className="hairline-panel flex flex-1 flex-col justify-between gap-6 rounded-3xl p-7">
              <div>
                <span
                  aria-hidden
                  className="grid h-12 w-12 place-items-center rounded-2xl border border-sage/35 bg-sage/12"
                >
                  <MessageCircle className="h-5 w-5 text-sage-bright" aria-hidden />
                </span>
                <h3 className="display-3 mt-5 text-cream">{t("locationWhatsapp")}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream-muted">
                  {t("locationWhatsappDesc")}
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <Button
                  variant="whatsapp"
                  size="lg"
                  onClick={() =>
                    window.open(
                      buildConciergeWhatsAppUrl(
                        lang === "fr"
                          ? "Je souhaite des informations sur un gâteau de célébration / une commande en gros."
                          : "I would like information about a celebration cake / a bulk order."
                      ),
                      "_blank"
                    )
                  }
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden />
                  {VERIFIED.phone}
                </Button>
                <Button variant="outline" size="lg" onClick={() => setOpen(true)}>
                  {t("navOrder")}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoTile({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-hairline-soft bg-canvas-2/60 p-4">
      <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cream-dim">
        <Icon className="h-3.5 w-3.5 text-caramel" aria-hidden />
        {label}
      </p>
      <div className="mt-2 text-sm font-medium leading-relaxed text-cream">{children}</div>
    </div>
  );
}
