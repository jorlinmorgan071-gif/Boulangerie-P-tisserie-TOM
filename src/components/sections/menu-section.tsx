"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Sparkles, Wheat, Croissant, CakeSlice, CupSoda, LayoutGrid } from "lucide-react";
import type { Product, ProductCategory } from "@/types/store";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useToast } from "@/components/providers/toast-provider";
import { TiltCard } from "@/components/effects/tilt-card";
import { BorderBeam } from "@/components/magicui/effects";
import { Reveal } from "@/components/motion/scroll-animations";
import { QuantityStepper } from "@/components/kokonut/quantity-stepper";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
} from "@/components/ui/dialog";
import { cn, formatFcfa } from "@/lib/utils";
import { getBlur } from "@/lib/blur";
import { usePrefersReducedMotion } from "@/lib/use-media-query";

const CATEGORY_ICONS: Record<ProductCategory["id"], React.ElementType> = {
  boulangerie: Wheat,
  viennoiseries: Croissant,
  patisseries: CakeSlice,
  gateaux: CakeSlice,
  boissons: CupSoda,
};

export function MenuSection({
  products,
  categories,
}: {
  products: Product[];
  categories: ProductCategory[];
}) {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = React.useState<ProductCategory["id"] | "all">("all");
  const [quickView, setQuickView] = React.useState<Product | null>(null);

  const filtered = React.useMemo(
    () =>
      activeCategory === "all"
        ? products
        : products.filter((p) => p.categoryId === activeCategory),
    [products, activeCategory]
  );

  return (
    <section id="carte" aria-labelledby="carte-heading" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("menuEyebrow")}</p>
          <h2 id="carte-heading" className="display-2 mt-4 text-cream">
            {t("menuTitle")}
          </h2>
          <p className="mt-4 text-cream-muted">{t("menuSubtitle")}</p>
        </Reveal>

        {/* Category quick-filters — shared-element pill bar */}
        <Reveal delay={0.1} className="sticky top-16 z-40 mt-12 -mx-4 px-4 py-3 backdrop-blur-md [background:linear-gradient(180deg,rgba(14,10,8,0.88),rgba(14,10,8,0.55)_70%,transparent)] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div
            role="tablist"
            aria-label={t("menuEyebrow")}
            className="flex flex-wrap gap-2"
          >
            <CategoryPill
              label={t("menuFilterAll")}
              icon={LayoutGrid}
              active={activeCategory === "all"}
              onSelect={() => setActiveCategory("all")}
              count={products.length}
            />
            {categories.map((cat) => (
              <CategoryPill
                key={cat.id}
                label={lang === "fr" ? cat.labelFr : cat.labelEn}
                icon={CATEGORY_ICONS[cat.id]}
                active={activeCategory === cat.id}
                onSelect={() => setActiveCategory(cat.id)}
                count={products.filter((p) => p.categoryId === cat.id).length}
              />
            ))}
          </div>
        </Reveal>

        {/* Products grid */}
        <div aria-live="polite" className="mt-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard
                    product={product}
                    lang={lang}
                    onQuickView={() => setQuickView(product)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <QuickViewDialog product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

/* ------------------------- Category pill ------------------------- */

function CategoryPill({
  label,
  icon: Icon,
  active,
  onSelect,
  count,
}: {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onSelect: () => void;
  count: number;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onSelect}
      className={cn(
        "relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        active
          ? "border-transparent text-[#1d130a]"
          : "border-hairline bg-panel/70 text-cream-muted hover:border-gold/40 hover:text-cream"
      )}
    >
      {active && (
        <motion.span
          layoutId="category-pill"
          aria-hidden
          className="absolute inset-0 rounded-full bg-gradient-to-b from-[#e7c285] to-[#c9995a] shadow-[0_6px_20px_-8px_rgba(218,176,108,0.7)]"
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <Icon className="relative h-4 w-4" aria-hidden />
      <span className="relative">{label}</span>
      <span
        className={cn(
          "relative rounded-full px-1.5 py-0.5 text-[0.62rem] font-bold tabular-nums",
          active ? "bg-black/15 text-[#1d130a]" : "bg-gold/10 text-gold"
        )}
      >
        {count}
      </span>
    </button>
  );
}

/* ------------------------- Product card ------------------------- */

function ProductCard({
  product,
  lang,
  onQuickView,
}: {
  product: Product;
  lang: "fr" | "en";
  onQuickView: () => void;
}) {
  const { t } = useLanguage();
  const { addProduct } = useCart();
  const { showToast } = useToast();
  const name = lang === "fr" ? product.nameFr : product.nameEn;

  return (
    <TiltCard className="h-full">
      <article className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-2xl transition-[box-shadow,transform] duration-500 ease-[var(--ease-lux)] hover:-translate-y-1 hover:shadow-panel-lg">
        {product.isSignature && <BorderBeam duration={7} className="rounded-2xl" />}

        <button
          type="button"
          onClick={onQuickView}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden focus-visible:outline-none"
          aria-label={`${t("menuQuickView")} — ${name}`}
        >
          <div className="img-skeleton absolute inset-0">
            <Image
              src={product.imageUrl}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              placeholder="blur"
              blurDataURL={getBlur(product.imageUrl)}
              quality={80}
              className="object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-80" />
          {product.isSignature && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-canvas/75 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur">
              <Sparkles className="h-3 w-3" aria-hidden />
              {t("menuSignature")}
            </span>
          )}
          {product.availability === "always" && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-sage/35 bg-canvas/75 px-2.5 py-1 text-[0.62rem] font-semibold text-sage-bright backdrop-blur">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sage-bright" />
              24/7
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="text-[0.95rem] font-semibold leading-snug text-cream">
            <button
              type="button"
              onClick={onQuickView}
              className="cursor-pointer text-left transition-colors hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-gold"
            >
              {name}
            </button>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cream-muted">
            {lang === "fr" ? product.descriptionFr : product.descriptionEn}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-hairline-soft bg-canvas-2/70 px-2 py-0.5 text-[0.6rem] font-medium text-cream-dim"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="font-display text-xl font-semibold text-gold-bright tabular-nums">
              {formatFcfa(product.priceFcfa)}
            </p>
            <Button
              size="sm"
              onClick={() => {
                addProduct(product);
                showToast(`${name} — ${t("menuAddToCart")} ✓`);
              }}
              aria-label={`${t("menuAddToCart")} — ${name}`}
            >
              <Plus className="h-4 w-4" aria-hidden />
              {t("menuAddToCart")}
            </Button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

/* ------------------------ Quick-view modal ------------------------ */

function QuickViewDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={product !== null} onOpenChange={(o) => !o && onClose()}>
      {product && (
        <QuickViewContent
          key={product.id}
          product={product}
          onClose={onClose}
        />
      )}
    </Dialog>
  );
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { t, lang } = useLanguage();
  const { addProduct, setOpen } = useCart();
  const { showToast } = useToast();
  const [qty, setQty] = React.useState(1);

  const name = lang === "fr" ? product.nameFr : product.nameEn;
  const description = lang === "fr" ? product.descriptionFr : product.descriptionEn;

  return (
    <DialogContent aria-labelledby="quickview-title">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-2xl">
            <Image
              src={product.imageUrl}
              alt={name}
              fill
              sizes="(max-width: 576px) 100vw, 576px"
              placeholder="blur"
              blurDataURL={getBlur(product.imageUrl)}
              quality={80}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
            {product.isSignature && <BorderBeam duration={7} className="rounded-t-2xl" />}
          </div>

          <DialogHeader>
            <div className="flex flex-wrap items-center gap-2">
              {product.isSignature && (
                <span className="eyebrow !text-[0.62rem]">{t("menuSignature")}</span>
              )}
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[0.62rem] font-semibold",
                  product.availability === "always"
                    ? "border border-sage/35 bg-sage/10 text-sage-bright"
                    : "border border-caramel/40 bg-caramel/10 text-caramel"
                )}
              >
                {product.availability === "always" ? t("menuAlways") : t("menuOnOrder")}
              </span>
            </div>
            <DialogTitle id="quickview-title">{name}</DialogTitle>
            <DialogDescription className="sr-only">
              {t("menuDetails")}
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="space-y-5">
            <p className="text-sm leading-relaxed text-cream-muted">{description}</p>

            <div>
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                {t("menuIngredients")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline bg-canvas-2/70 px-2.5 py-1 text-[0.65rem] font-medium text-cream"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                {t("menuAllergens")}
              </p>
              {product.allergens.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {product.allergens.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-caramel/35 bg-caramel/10 px-2.5 py-1 text-[0.65rem] font-medium text-caramel"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-cream-dim">{t("menuAllergensNone")}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-hairline-soft bg-canvas-2/60 p-4">
              <QuantityStepper
                value={qty}
                onDecrease={() => setQty((q) => Math.max(1, q - 1))}
                onIncrease={() => setQty((q) => Math.min(24, q + 1))}
                label={`${t("menuQuickView")} ${name}`}
              />
              <p className="text-right">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cream-dim">
                  {t("cartTotal")}
                </span>
                <span className="font-display text-2xl font-semibold text-gold-bright tabular-nums">
                  {formatFcfa(product.priceFcfa * qty)}
                </span>
              </p>
            </div>
          </DialogBody>

          {/* Sticky action bar — always visible without scrolling, so the
              order button is reachable on every viewport height. */}
          <DialogFooter className="sticky bottom-0 z-10 border-t border-hairline-soft bg-canvas/85 glass-blur pt-4 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.6)]">
            <Button
              variant="outline"
              onClick={() => {
                addProduct(product, qty);
                showToast(`${name} × ${qty} — ${t("menuAddToCart")} ✓`);
                onClose();
              }}
            >
              {t("menuAddToCart")}
            </Button>
            <Button
              onClick={() => {
                addProduct(product, qty);
                onClose();
                setOpen(true);
              }}
            >
              {t("cartCheckout")}
            </Button>
          </DialogFooter>
    </DialogContent>
  );
}
