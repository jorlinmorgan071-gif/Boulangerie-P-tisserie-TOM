"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, ShoppingBasket } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { buildConciergeWhatsAppUrl, telUrl } from "@/lib/whatsapp";
import { formatFcfa } from "@/lib/utils";

/**
 * Sticky mobile order bar (below md) — zero-friction ordering:
 * cart with live total, click-to-call and WhatsApp, always in thumb
 * reach. Hidden while the cart drawer or confirmation is open.
 */
export function MobileOrderBar() {
  const { t, lang } = useLanguage();
  const { itemCount, totalFcfa, hydrated, setOpen, open, lastOrder, pendingCake } =
    useCart();

  /** Always in thumb reach on mobile (hidden only while the drawer is open). */
  const show = !open;
  const anyItems = itemCount > 0 || !!pendingCake;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-[60] md:hidden"
          aria-label={t("navOrder")}
        >
          <div className="border-t border-hairline bg-canvas/92 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <a
                href={telUrl}
                aria-label={`${t("confirmCall")}`}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-hairline bg-panel text-gold focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden />
              </a>
              <a
                href={buildConciergeWhatsAppUrl(
                  lang === "fr"
                    ? "Je souhaite passer une commande."
                    : "I would like to place an order."
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#2f6e4f] bg-[#1f2d25] text-[#7fe0a8] focus-visible:outline-2 focus-visible:outline-sage"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden />
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                disabled={lastOrder !== null}
                className="relative flex h-12 flex-1 cursor-pointer items-center justify-between gap-3 rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a] px-5 font-semibold text-[#231809] focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBasket className="h-4.5 w-4.5" aria-hidden />
                  {t("navOrder")}
                </span>
                {anyItems && (
                  <span className="flex items-center gap-1.5 rounded-full bg-[#231809]/85 px-2.5 py-1 text-xs font-bold tabular-nums text-gold-bright">
                    <span className={hydrated ? "" : "invisible"}>{itemCount}</span>
                    <span aria-hidden className="opacity-60">
                      •
                    </span>
                    <span className="sr-only">{t("cartTotal")} : </span>
                    {formatFcfa(totalFcfa)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
