"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Cake,
  Check,
  Info,
  MessageCircle,
  PartyPopper,
  Phone,
  ShoppingBasket,
  Trash2,
} from "lucide-react";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { QuantityStepper } from "@/components/kokonut/quantity-stepper";
import { BinaryToggle } from "@/components/uilora/classic-selectors";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useAnimeCelebration } from "@/components/anime/use-anime";
import {
  ORDER_STATUS_LABELS_FR,
  ORDER_STATUS_LABELS_EN,
  type Order,
} from "@/types/store";
import { formatFcfa } from "@/lib/utils";
import { buildOrderWhatsAppUrl, telUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Persistent slide-over cart (shadcn Sheet over Radix Dialog):
 * quantities, custom cake summary, fulfilment, demo checkout through
 * /api/orders (server-generated BPT-2026-XXXX reference), anime.js
 * confirmation celebration, and the one-click pre-filled WhatsApp order.
 */
export function CartDrawer() {
  const { t, lang } = useLanguage();
  const cart = useCart();
  const {
    items,
    pendingCake,
    hydrated,
    subtotalFcfa,
    deliveryFeeFcfa,
    totalFcfa,
    fulfilment,
    setFulfilment,
    updateQuantity,
    removeItem,
    setPendingCake,
    open,
    setOpen,
    lastOrder,
    setLastOrder,
  } = cart;

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [note, setNote] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const confirmRef = React.useRef<HTMLDivElement | null>(null);

  useAnimeCelebration(confirmRef, lastOrder ? lastOrder.reference : null);

  const isEmpty = items.length === 0 && !pendingCake;

  const submitOrder = async () => {
    setError(null);
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError(t("cartPhoneRequired"));
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({
            productId: product.id,
            nameFr: product.nameFr,
            nameEn: product.nameEn,
            unitPriceFcfa: product.priceFcfa,
            quantity,
          })),
          customCakeConfig: pendingCake?.config ?? null,
          customCakeEstimateFcfa: pendingCake?.estimateFcfa ?? 0,
          fulfilment,
          customerName: name,
          customerPhone: phone,
          note,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { order: Order };
      // Keep the confirmation visible; the cart itself resets when the
      // customer starts a new order or closes the drawer.
      setLastOrder(data.order);
    } catch {
      setError(
        lang === "fr"
          ? "Envoi impossible — réessayez, ou commandez directement via WhatsApp."
          : "Could not submit — retry, or order directly via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = async () => {
    if (!lastOrder) return;
    try {
      await navigator.clipboard.writeText(lastOrder.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setLastOrder(null);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2.5">
            <ShoppingBasket className="h-5 w-5 text-gold" aria-hidden />
            {t("cartTitle")}
          </SheetTitle>
          <SheetDescription>
            {lang === "fr" ? "Ouvert 24h/24 • 7j/7" : "Open 24/7"} —{" "}
            {hydrated ? (
              <span className="tabular-nums">
                {items.reduce((n, i) => n + i.quantity, 0) + (pendingCake ? 1 : 0)}
              </span>
            ) : null}
          </SheetDescription>
        </SheetHeader>

        {lastOrder ? (
          /* ---------------- Confirmation state ---------------- */
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <div ref={confirmRef} className="relative px-5 py-10">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gold/12"
              >
                <PartyPopper className="h-7 w-7 text-gold-bright" aria-hidden />
              </motion.div>
              <h3 className="display-3 mt-5 text-center text-cream">{t("confirmTitle")}</h3>
              <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-relaxed text-cream-muted">
                {t("confirmDesc")}
              </p>

              <button
                type="button"
                onClick={copyRef}
                className="mx-auto mt-6 flex cursor-pointer items-center gap-3 rounded-2xl border border-hairline bg-canvas-2/70 px-5 py-3.5 transition-colors hover:border-gold/45 focus-visible:outline-2 focus-visible:outline-gold"
                aria-label={`${t("confirmRef")}: ${lastOrder.reference}`}
              >
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream-dim">
                  {t("confirmRef")}
                </span>
                <span className="font-display text-xl font-semibold tracking-wider text-gold-bright">
                  {lastOrder.reference}
                </span>
                {copied ? (
                  <Check className="h-4 w-4 text-sage-bright" aria-hidden />
                ) : (
                  <span className="text-[0.65rem] font-medium text-cream-dim underline underline-offset-2">
                    {t("confirmRefCopy")}
                  </span>
                )}
                <span aria-live="polite" className="sr-only">
                  {copied ? t("confirmRefCopied") : ""}
                </span>
              </button>

              <dl className="mt-6 space-y-2 rounded-2xl border border-hairline-soft bg-canvas-2/50 p-4 text-sm">
                <Row label={t("cartTotal")}>
                  <span className="font-semibold tabular-nums text-gold-bright">
                    {formatFcfa(lastOrder.totalFcfa)}
                  </span>
                </Row>
                <Row label={t("confirmStatus")}>
                  <span className="font-semibold text-sage-bright">
                    {lang === "fr"
                      ? ORDER_STATUS_LABELS_FR[lastOrder.status]
                      : ORDER_STATUS_LABELS_EN[lastOrder.status]}
                  </span>
                </Row>
              </dl>

              <div className="mt-6 space-y-2.5">
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                  onClick={() => window.open(buildOrderWhatsAppUrl(lastOrder), "_blank")}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {t("confirmWhatsapp")}
                </Button>
                <div className="flex gap-2.5">
                  <a
                    href={telUrl}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-hairline bg-canvas-2/70 text-sm font-semibold text-cream transition-colors hover:border-gold/45 focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden />
                    {t("confirmCall")}
                  </a>
                  <Button variant="outline" onClick={() => setLastOrder(null)}>
                    {t("confirmNew")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ---------------- Cart + checkout state ---------------- */
          <>
            <SheetBody>
              {isEmpty ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span
                    aria-hidden
                    className="grid h-16 w-16 place-items-center rounded-full border border-hairline bg-canvas-2/70"
                  >
                    <ShoppingBasket className="h-6 w-6 text-gold/70" aria-hidden />
                  </span>
                  <p className="font-display text-xl text-cream">{t("cartEmpty")}</p>
                  <p className="max-w-[260px] text-sm text-cream-muted">{t("cartEmptyDesc")}</p>
                  <div className="flex gap-2.5">
                    <a
                      href="#carte"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-10 items-center rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a] px-5 text-sm font-semibold text-[#231809] shadow-[inset_0_1px_0_rgba(255,248,236,0.42),inset_0_-1px_0_rgba(94,58,18,0.3)] transition-[box-shadow,filter,transform] duration-300 ease-[var(--ease-lux)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      {t("cartBrowse")}
                    </a>
                    <a
                      href="#sur-mesure"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-10 items-center rounded-full border border-hairline px-5 text-sm font-semibold text-cream transition-colors hover:border-gold/45 focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      {t("heroCtaCake")}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Product lines */}
                  <AnimatePresence initial={false}>
                    {items.map(({ product, quantity }) => {
                      const name = lang === "fr" ? product.nameFr : product.nameEn;
                      return (
                        <motion.div
                          key={product.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.25 }}
                          className="flex gap-3.5 rounded-2xl border border-hairline-soft bg-canvas-2/50 p-3"
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                            <Image
                              src={product.imageUrl}
                              alt={name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold leading-snug text-cream">
                                {name}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeItem(product.id)}
                                aria-label={`${t("cartRemove")} — ${name}`}
                                className="cursor-pointer rounded-full p-1.5 text-cream-dim transition-colors hover:bg-red-950/40 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-gold"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs tabular-nums text-cream-muted">
                              {formatFcfa(product.priceFcfa)}
                            </p>
                            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                              <QuantityStepper
                                size="sm"
                                value={quantity}
                                onDecrease={() => updateQuantity(product.id, quantity - 1)}
                                onIncrease={() => updateQuantity(product.id, quantity + 1)}
                                label={name}
                              />
                              <p className="text-sm font-semibold tabular-nums text-gold-bright">
                                {formatFcfa(product.priceFcfa * quantity)}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Custom cake line */}
                  {pendingCake && (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3.5 rounded-2xl border border-gold/25 bg-gold/[0.06] p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src="/images/cake-elegant.jpg"
                          alt={lang === "fr" ? "Gâteau sur-mesure" : "Custom cake"}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-sm font-semibold leading-snug text-cream">
                            <Cake className="h-3.5 w-3.5 text-gold" aria-hidden />
                            {t("heroCtaCake")}
                          </p>
                          <button
                            type="button"
                            onClick={() => setPendingCake(null)}
                            aria-label={`${t("cartRemove")} — ${t("heroCtaCake")}`}
                            className="cursor-pointer rounded-full p-1.5 text-cream-dim transition-colors hover:bg-red-950/40 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-gold"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-cream-muted">
                          {lang === "fr" ? "Configuration enregistrée" : "Configuration saved"} —{" "}
                          {lang === "fr" ? "détails complets via WhatsApp" : "full details via WhatsApp"}
                        </p>
                        <p className="mt-auto pt-2 text-sm font-semibold tabular-nums text-gold-bright">
                          {formatFcfa(pendingCake.estimateFcfa)}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Demo notice */}
                  <p className="flex gap-2.5 rounded-2xl border border-caramel/30 bg-caramel/[0.08] p-3.5 text-[0.7rem] leading-relaxed text-cream-muted">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                    {t("cartDemoNotice")}
                  </p>

                  {/* Fulfilment toggle */}
                  <div className="w-full">
                    <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                      {t("cartFulfilment")}
                    </p>
                    <BinaryToggle
                      name="cart-fulfilment"
                      label={t("cartFulfilment")}
                      accentColor="#4f9a75"
                      options={[
                        { value: "pickup" as const, label: t("cartPickup") },
                        { value: "delivery" as const, label: t("cartDeliveryOpt") },
                      ]}
                      value={fulfilment}
                      onChange={setFulfilment}
                    />
                  </div>

                  {/* Contact fields */}
                  <div className="grid w-full gap-3">
                  <Field label={t("cartName")} htmlFor="cart-name">
                    <Input
                      id="cart-name"
                      autoComplete="name"
                      value={name}
                      placeholder={t("cartNamePlaceholder")}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Field>
                  <Field
                    label={t("cartPhone")}
                    htmlFor="cart-phone"
                    error={error ?? undefined}
                  >
                    <Input
                      id="cart-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={error ? "true" : undefined}
                      value={phone}
                      placeholder={t("cartPhonePlaceholder")}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setError(null);
                      }}
                    />
                  </Field>
                  <Field label={t("cartNote")} htmlFor="cart-note">
                    <Textarea
                      id="cart-note"
                      value={note}
                      placeholder={t("cartNotePlaceholder")}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </Field>
                </div>

                {/* Totals */}
                <dl className="w-full space-y-1.5 text-sm">
                  <Row label={t("cartSubtotal")}>
                    <span className="tabular-nums text-cream">{formatFcfa(subtotalFcfa)}</span>
                  </Row>
                  <Row label={t("cartDelivery")}>
                    <span className="tabular-nums text-cream">
                      {deliveryFeeFcfa === 0 ? t("cartDeliveryFree") : formatFcfa(deliveryFeeFcfa)}
                    </span>
                  </Row>
                  <Row label={t("cartTotal")} emphasized>
                    <span className="font-display text-2xl font-semibold tabular-nums text-gold-bright">
                      {formatFcfa(totalFcfa)}
                    </span>
                  </Row>
                </dl>
                </div>
              )}
            </SheetBody>

            {!isEmpty && (
              <SheetFooter>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={submitOrder}
                  disabled={submitting}
                >
                  {submitting ? (
                    <Spinner />
                  ) : (
                    <>
                      {t("cartConfirm")}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </>
                  )}
                </Button>
              </SheetFooter>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Row({
  label,
  children,
  emphasized,
}: {
  label: string;
  children: React.ReactNode;
  emphasized?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-3",
        emphasized && "border-t border-hairline-soft pt-3"
      )}
    >
      <dt
        className={cn(
          emphasized
            ? "text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted"
            : "text-cream-muted"
        )}
      >
        {label}
      </dt>
      <dd>{children}</dd>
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
