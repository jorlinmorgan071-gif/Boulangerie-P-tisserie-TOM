"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, MessageCircle, Sparkles } from "lucide-react";
import {
  CAKE_DELIVERY_FEE_FCFA,
  CAKE_FILLINGS,
  CAKE_FINISHES,
  CAKE_FLAVORS,
  CAKE_OCCASIONS,
  CAKE_SIZES,
  INSCRIPTION_MAX_CHARS,
} from "@/data/catalog";
import type { CakeConfig, CakeOccasion } from "@/types/store";
import { estimateCakePriceFcfa } from "@/lib/store-service";
import {
  BinaryToggle,
  ClassicSelector,
  type SelectorOption,
} from "@/components/uilora/classic-selectors";
import { Reveal } from "@/components/motion/scroll-animations";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { useLanguage } from "@/components/providers/language-provider";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { buildCakeWhatsAppUrl } from "@/lib/whatsapp";
import { formatFcfa } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useToday } from "@/lib/use-client-date";
import type { DictKey } from "@/lib/i18n";
import { getBlur } from "@/lib/blur";

const STEPS: DictKey[] = [
  "cakeStep1Title",
  "cakeStep2Title",
  "cakeStep3Title",
  "cakeStep4Title",
  "cakeStep5Title",
  "cakeStep6Title",
];

const DEFAULT_CONFIG: CakeConfig = {
  occasion: "anniversaire",
  sizeId: CAKE_SIZES[0].id,
  servings: CAKE_SIZES[0].servings,
  flavorId: CAKE_FLAVORS[0].id,
  fillingId: CAKE_FILLINGS[0].id,
  finishId: CAKE_FINISHES[0].id,
  inscription: "",
  fulfilment: "pickup",
  date: "",
  time: "",
  inspirationNote: "",
};

export function CakeBuilderSection() {
  const { t, lang } = useLanguage();
  const { setPendingCake, setOpen } = useCart();
  const { showToast } = useToast();
  const [step, setStep] = React.useState(0);
  const [config, setConfig] = React.useState<CakeConfig>(DEFAULT_CONFIG);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const estimate = estimateCakePriceFcfa(config);

  const update = <K extends keyof CakeConfig>(key: K, value: CakeConfig[K]) =>
    setConfig((prev) => ({ ...prev, [key]: value }));

  const selectSize = (sizeId: string) => {
    const size = CAKE_SIZES.find((s) => s.id === sizeId) ?? CAKE_SIZES[0];
    setConfig((prev) => ({ ...prev, sizeId, servings: size.servings }));
  };

  const option = (
    id: string,
    labelFr: string,
    labelEn: string,
    priceFcfa?: number
  ): SelectorOption<string> => ({
    value: id,
    label: lang === "fr" ? labelFr : labelEn,
    hint: priceFcfa ? formatFcfa(priceFcfa) : undefined,
  });

  const occasionOptions: SelectorOption<CakeOccasion>[] = CAKE_OCCASIONS.map((o) => ({
    value: o.id,
    label: lang === "fr" ? o.labelFr : o.labelEn,
  }));
  const sizeOptions = CAKE_SIZES.map((s) => option(s.id, s.labelFr, s.labelEn, s.priceFcfa));
  const flavorOptions = CAKE_FLAVORS.map((f) => option(f.id, f.labelFr, f.labelEn, f.priceFcfa));
  const fillingOptions = CAKE_FILLINGS.map((f) => option(f.id, f.labelFr, f.labelEn, f.priceFcfa));
  const finishOptions = CAKE_FINISHES.map((f) => option(f.id, f.labelFr, f.labelEn, f.priceFcfa));

  const submit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/custom-cakes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          config,
          estimateFcfa: estimate,
          customerName: "",
          customerPhone: "",
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { request: { reference: string } };
      setPendingCake({ config, estimateFcfa: estimate });
      showToast(`${t("cakeAdded")} — ${data.request.reference}`);
      setOpen(true);
      setStep(0);
      setConfig(DEFAULT_CONFIG);
    } catch {
      setSubmitError(
        lang === "fr"
          ? "Envoi impossible — réessayez ou commandez directement via WhatsApp."
          : "Could not submit — retry or order directly via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const today = useToday();

  return (
    <section id="sur-mesure" aria-labelledby="cake-heading" className="relative z-10 py-24 sm:py-32">
      {/* Ambient side image */}
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/3 overflow-hidden opacity-25 lg:block">
        <Image
          src="/images/cake-wedding.jpg"
          alt=""
          fill
          sizes="33vw"
          placeholder="blur"
          blurDataURL={getBlur("/images/cake-wedding.jpg")}
          quality={80}
          className="object-cover [mask-image:linear-gradient(to_left,black,transparent)]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("cakeEyebrow")}</p>
          <h2 id="cake-heading" className="display-2 mt-4 text-cream">
            {t("cakeTitle")}
          </h2>
          <p className="mt-4 text-cream-muted">{t("cakeSubtitle")}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* ---------------- Configurator ---------------- */}
          <Reveal delay={0.1} className="hairline-panel rounded-3xl p-6 sm:p-8">
            {/* Uilora dot step indicator */}
            <ol className="mb-8 flex items-center gap-1.5" aria-label={t("cakeStep")}>
              {STEPS.map((stepKey, i) => {
                const state = i < step ? "done" : i === step ? "current" : "todo";
                return (
                  <li key={stepKey} className="flex flex-1 flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setStep(i)}
                      aria-current={state === "current" ? "step" : undefined}
                      aria-label={`${t("cakeStep")} ${i + 1} — ${t(stepKey)}`}
                      className="group flex h-1.5 cursor-pointer items-center rounded-full bg-canvas-2 focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      <motion.span
                        className={cn(
                          "h-full rounded-full",
                          state === "todo" ? "bg-cream-dim/30" : "bg-gradient-to-r from-caramel to-gold"
                        )}
                        initial={false}
                        animate={{ width: state === "todo" ? "22%" : "100%" }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </button>
                    <span
                      className={cn(
                        "hidden text-[0.58rem] font-semibold uppercase tracking-wider sm:block",
                        state === "current"
                          ? "text-gold"
                          : state === "done"
                            ? "text-cream-muted"
                            : "text-cream-dim/60"
                      )}
                    >
                      {i + 1}. {t(stepKey)}
                    </span>
                  </li>
                );
              })}
            </ol>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {step === 0 && (
                  <>
                    <StepLabel label={t("cakeOccasion")} step={1} total={STEPS.length} />
                    <ClassicSelector
                      name="cake-occasion"
                      label={t("cakeOccasion")}
                      options={occasionOptions}
                      value={config.occasion}
                      onChange={(v) => update("occasion", v)}
                    />
                    <StepLabel label={t("cakeSize")} step={1} total={STEPS.length} />
                    <ClassicSelector
                      name="cake-size"
                      label={t("cakeSize")}
                      options={sizeOptions}
                      value={config.sizeId}
                      onChange={selectSize}
                      accentColor="#c48349"
                    />
                  </>
                )}

                {step === 1 && (
                  <>
                    <StepLabel label={t("cakeFlavor")} step={2} total={STEPS.length} />
                    <ClassicSelector
                      name="cake-flavor"
                      label={t("cakeFlavor")}
                      options={flavorOptions}
                      value={config.flavorId}
                      onChange={(v) => update("flavorId", v)}
                    />
                  </>
                )}

                {step === 2 && (
                  <>
                    <StepLabel label={t("cakeFilling")} step={3} total={STEPS.length} />
                    <ClassicSelector
                      name="cake-filling"
                      label={t("cakeFilling")}
                      options={fillingOptions}
                      value={config.fillingId}
                      onChange={(v) => update("fillingId", v)}
                    />
                    <StepLabel label={t("cakeFinish")} step={3} total={STEPS.length} />
                    <ClassicSelector
                      name="cake-finish"
                      label={t("cakeFinish")}
                      options={finishOptions}
                      value={config.finishId}
                      onChange={(v) => update("finishId", v)}
                      accentColor="#c48349"
                    />
                  </>
                )}

                {step === 3 && (
                  <Field
                    label={t("cakeInscription")}
                    htmlFor="cake-inscription"
                    hint={`${INSCRIPTION_MAX_CHARS - config.inscription.length} ${t("cakeInscriptionCount")}`}
                  >
                    <Input
                      id="cake-inscription"
                      value={config.inscription}
                      maxLength={INSCRIPTION_MAX_CHARS}
                      placeholder={t("cakeInscriptionPlaceholder")}
                      onChange={(e) => update("inscription", e.target.value)}
                    />
                  </Field>
                )}

                {step === 4 && (
                  <>
                    <StepLabel label={t("cakeFulfilment")} step={5} total={STEPS.length} />
                    <BinaryToggle
                      name="cake-fulfilment"
                      label={t("cakeFulfilment")}
                      accentColor="#4f9a75"
                      options={[
                        { value: "pickup" as const, label: t("cakePickup") },
                        { value: "delivery" as const, label: t("cakeDelivery") },
                      ]}
                      value={config.fulfilment}
                      onChange={(v) => update("fulfilment", v)}
                    />
                    <p className="text-xs text-cream-dim">
                      {config.fulfilment === "delivery"
                        ? `${t("cakeDeliveryFee")} : ${formatFcfa(CAKE_DELIVERY_FEE_FCFA)}`
                        : t("cakePickup")}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label={t("cakeDate")} htmlFor="cake-date">
                        <Input
                          id="cake-date"
                          type="date"
                          min={today}
                          value={config.date}
                          onChange={(e) => update("date", e.target.value)}
                        />
                      </Field>
                      <Field
                        label={t("cakeTime")}
                        htmlFor="cake-time"
                        hint={t("cake247Note")}
                      >
                        <Input
                          id="cake-time"
                          type="time"
                          value={config.time}
                          onChange={(e) => update("time", e.target.value)}
                        />
                      </Field>
                    </div>
                  </>
                )}

                {step === 5 && (
                  <Field label={t("cakeInspiration")} htmlFor="cake-inspiration">
                    <Textarea
                      id="cake-inspiration"
                      value={config.inspirationNote}
                      placeholder={t("cakeInspirationPlaceholder")}
                      onChange={(e) => update("inspirationNote", e.target.value)}
                    />
                  </Field>
                )}
              </motion.div>
            </AnimatePresence>

            {submitError && (
              <p role="alert" className="mt-4 text-sm text-red-400">
                {submitError}
              </p>
            )}

            {/* Step controls */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-hairline-soft pt-6">
              <Button
                variant="ghost"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
                {t("cakeBack")}
              </Button>
              {step < STEPS.length - 1 ? (
                <Button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
                  {t("cakeNext")}
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="whatsapp" onClick={() => window.open(buildCakeWhatsAppUrl(config), "_blank")}>
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t("cakeWhatsapp")}
                  </Button>
                  <Button onClick={submit} disabled={submitting}>
                    {submitting ? <Spinner /> : <Sparkles className="h-4 w-4" aria-hidden />}
                    {t("cakeSubmit")}
                  </Button>
                </div>
              )}
            </div>
          </Reveal>

          {/* ---------------- Live estimate ---------------- */}
          <Reveal delay={0.2}>
            <aside
              className="hairline-panel sticky top-24 overflow-hidden rounded-3xl"
              aria-label={t("cakeEstimate")}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/cake-elegant.jpg"
                  alt={lang === "fr" ? "Gâteau sur-mesure — estimation" : "Custom cake — estimate"}
                  fill
                  sizes="360px"
                  placeholder="blur"
                  blurDataURL={getBlur("/images/cake-elegant.jpg")}
                  quality={80}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
                <p className="absolute bottom-3 left-4 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  {t("cakeEstimate")}
                </p>
              </div>
              <div className="space-y-3 p-5">
                <EstimateRow
                  label={
                    (lang === "fr" ? CAKE_SIZES.find((s) => s.id === config.sizeId)?.labelFr : CAKE_SIZES.find((s) => s.id === config.sizeId)?.labelEn) ?? ""
                  }
                  value={formatFcfa(CAKE_SIZES.find((s) => s.id === config.sizeId)?.priceFcfa ?? 0)}
                />
                {[
                  CAKE_FLAVORS.find((f) => f.id === config.flavorId),
                  CAKE_FILLINGS.find((f) => f.id === config.fillingId),
                  CAKE_FINISHES.find((f) => f.id === config.finishId),
                ].map((opt) =>
                  opt && opt.priceFcfa > 0 ? (
                    <EstimateRow
                      key={opt.id}
                      label={lang === "fr" ? opt.labelFr : opt.labelEn}
                      value={`+ ${formatFcfa(opt.priceFcfa)}`}
                    />
                  ) : null
                )}
                {config.fulfilment === "delivery" && (
                  <EstimateRow label={t("cakeDeliveryFee")} value={formatFcfa(CAKE_DELIVERY_FEE_FCFA)} />
                )}
                <div className="flex items-baseline justify-between border-t border-hairline-soft pt-4">
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                    {t("cartTotal")}
                  </span>
                  <motion.span
                    key={estimate}
                    initial={{ scale: 0.92, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 26 }}
                    className="font-display text-3xl font-semibold text-gold-bright tabular-nums"
                  >
                    {formatFcfa(estimate)}
                  </motion.span>
                </div>
                <p className="text-[0.68rem] leading-relaxed text-cream-dim">
                  {t("cakeEstimateNote")}
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StepLabel({ label, step, total }: { label: string; step: number; total: number }) {
  const { t } = useLanguage();
  return (
    <p className="flex items-center gap-3 text-sm font-semibold text-cream">
      <span className="grid h-6 w-6 place-items-center rounded-full border border-gold/40 text-[0.65rem] font-bold text-gold">
        {step}/{total}
      </span>
      {label}
      <span className="sr-only">{t("cakeStep")}</span>
    </p>
  );
}

function EstimateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 text-sm">
      <span className="truncate text-cream-muted">{label}</span>
      <span className="shrink-0 font-medium tabular-nums text-cream">{value}</span>
    </div>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden
      className="h-4 w-4 animate-spin rounded-full border-2 border-[#231809]/30 border-t-[#231809]"
    />
  );
}

export { DEFAULT_CONFIG };
