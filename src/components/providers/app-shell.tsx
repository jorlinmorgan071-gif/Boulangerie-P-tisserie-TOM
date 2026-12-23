"use client";

import * as React from "react";
import type { Product, ProductCategory } from "@/types/store";
import { LanguageProvider } from "@/components/providers/language-provider";
import { CartProvider } from "@/components/providers/cart-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll";
import { ScrollProgress } from "@/components/motion/scroll-animations";
import { SiteHeader } from "@/components/sections/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { MenuSection } from "@/components/sections/menu-section";
import { CakeBuilderSection } from "@/components/sections/cake-builder-section";
import { StorySection } from "@/components/sections/story-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { LocationSection } from "@/components/sections/location-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { MobileOrderBar } from "@/components/cart/mobile-order-bar";
import { FloatingCartTrigger } from "@/components/kokonut/floating-cart-trigger";

/**
 * Client shell — providers (language / cart / toast) plus every
 * interactive section. Catalog data arrives as props from the server
 * page, which reads it from the same storeService the API routes use.
 */
export function AppShell({
  products,
  categories,
}: {
  products: Product[];
  categories: ProductCategory[];
}) {
  return (
    <LanguageProvider>
      <CartProvider products={products}>
        <ToastProvider>
          <SmoothScrollProvider>
            <ScrollProgress />
            <SiteHeader />
            <main id="contenu" className="relative">
              <HeroSection />
              <ShowcaseSection products={products} />
              <MenuSection products={products} categories={categories} />
              <CakeBuilderSection />
              <StorySection />
              <ReviewsSection />
              <LocationSection />
            </main>
            <SiteFooter />
            <CartDrawer />
            <MobileOrderBar />
            <FloatingCartTrigger />
          </SmoothScrollProvider>
        </ToastProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
