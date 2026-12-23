"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ShoppingBasket, MessageCircle, Phone } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { VERIFIED } from "@/data/catalog";
import { telUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/**
 * Kokonut UI — Floating Cart Trigger pattern.
 * Persistent desktop trigger (bottom-right) with count pill and
 * micro-bounce on add. One thumb tap from anywhere on scroll.
 */
export function FloatingCartTrigger() {
  const { itemCount, setOpen, hydrated, open } = useCart();
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();

  if (open) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] hidden flex-col items-end gap-3 md:flex">
      <motion.a
        href={telUrl}
        aria-label={`${t("navOrder")} — ${VERIFIED.phone}`}
        className="glass-tactile grid h-11 w-11 place-items-center rounded-full text-gold"
        initial={false}
        whileHover={reduced ? undefined : { scale: 1.06 }}
        whileTap={reduced ? undefined : { scale: 0.94 }}
      >
        <Phone className="h-4.5 w-4.5" aria-hidden />
      </motion.a>
      <motion.a
        href={`https://wa.me/${VERIFIED.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp conciergerie"
        className="glass-tactile grid h-11 w-11 place-items-center rounded-full text-sage-bright"
        initial={false}
        whileHover={reduced ? undefined : { scale: 1.06 }}
        whileTap={reduced ? undefined : { scale: 0.94 }}
      >
        <MessageCircle className="h-4.5 w-4.5" aria-hidden />
      </motion.a>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${t("cartTitle")} (${itemCount})`}
        className={cn(
          "group relative flex h-14 items-center gap-3 rounded-full pl-4 pr-5 font-semibold",
          "bg-gradient-to-b from-[#e7c285] to-[#c9995a] text-[#231809]",
          "shadow-[inset_0_1px_0_rgba(255,248,236,0.45),inset_0_-1px_0_rgba(94,58,18,0.32),0_10px_30px_-6px_rgba(218,176,108,0.5)] transition-[box-shadow] duration-300 ease-[var(--ease-lux)] hover:shadow-[inset_0_1px_0_rgba(255,248,236,0.5),0_16px_44px_-6px_rgba(218,176,108,0.65)]"
        )}
        initial={false}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        whileTap={reduced ? undefined : { scale: 0.96 }}
      >
        <ShoppingBasket className="h-5 w-5" aria-hidden />
        <span className="hidden text-sm xl:inline">{t("navOrder")}</span>
        <motion.span
          key={itemCount}
          initial={reduced || !hydrated ? false : { scale: 0.4, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          aria-hidden
          className={cn(
            "grid h-7 min-w-7 place-items-center rounded-full bg-[#231809] px-1.5 text-xs font-bold tabular-nums text-gold-bright",
            !hydrated && "invisible"
          )}
        >
          {itemCount}
        </motion.span>
      </motion.button>
    </div>
  );
}
