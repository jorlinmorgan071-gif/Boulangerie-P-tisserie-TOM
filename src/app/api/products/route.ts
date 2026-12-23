import { NextResponse } from "next/server";
import { storeService } from "@/lib/store-service";
import { MENU_DATA_SOURCE } from "@/data/catalog";
import type { ProductCategoryId } from "@/types/store";

/**
 * GET /api/products
 * Public catalog read. Phase 2 Admin System / DB swap point.
 *
 * Query params:
 *   ?category=<ProductCategoryId>  — filter to one family
 *
 * Response: { source, categories, products }
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") as ProductCategoryId | null;

  const validCategories = [
    "boulangerie",
    "viennoiseries",
    "patisseries",
    "gateaux",
    "boissons",
  ] as const;
  if (category && !validCategories.includes(category)) {
    return NextResponse.json(
      { error: "Paramètre 'category' invalide." },
      { status: 400 }
    );
  }

  const [products, categories] = await Promise.all([
    storeService.getProducts(category ?? undefined),
    storeService.getCategories(),
  ]);

  return NextResponse.json(
    { source: MENU_DATA_SOURCE, categories, products },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } }
  );
}
