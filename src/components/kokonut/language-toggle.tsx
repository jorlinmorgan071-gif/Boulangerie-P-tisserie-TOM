"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

/**
 * Kokonut UI — Language Toggle Pill pattern.
 * Animated FR/EN segmented pill with a shared layoutId highlight.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const reduced = usePrefersReducedMotion();

  const options = [
    { id: "fr" as const, label: "FR", full: "Français" },
    { id: "en" as const, label: "EN", full: "English" },
  ];

  return (
    <div
      role="group"
      aria-label="Langue / Language — switch between the local language (French) and English"
      className={cn(
        "glass-blur inline-flex items-center gap-0.5 rounded-full border border-hairline bg-canvas-2/80 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
        className
      )}
    >
      <Globe
        aria-hidden
        className="mx-1.5 hidden h-3.5 w-3.5 text-cream-dim sm:block"
        strokeWidth={1.75}
      />
      {options.map((opt) => {
        const selected = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            lang={opt.id}
            aria-pressed={selected}
            aria-label={opt.full}
            title={opt.full}
            onClick={() => setLang(opt.id)}
            className={cn(
              "relative cursor-pointer rounded-full px-3 py-1.5 text-[0.68rem] font-bold tracking-wider transition-colors duration-300 ease-[var(--ease-lux)] focus-visible:outline-2 focus-visible:outline-gold",
              selected ? "text-[#231809]" : "text-cream-muted hover:text-cream"
            )}
          >
            {selected && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a]"
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 400, damping: 32 }
                }
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
