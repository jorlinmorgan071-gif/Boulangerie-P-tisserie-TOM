import { AppShell } from "@/components/providers/app-shell";
import { storeService } from "@/lib/store-service";

/**
 * Home page (server component).
 *
 * Catalog reads flow through the swappable service layer
 * (`storeService`) — the exact same code path the /api/products route
 * handler uses. Client-side interactions and the Phase 2 Admin
 * Dashboard consume the REST handlers; SSR seeds the first paint from
 * the same source of truth, so swapping the repository for a database
 * still requires zero frontend refactor.
 */
export default async function HomePage() {
  const [products, categories] = await Promise.all([
    storeService.getProducts(),
    storeService.getCategories(),
  ]);

  return <AppShell products={products} categories={categories} />;
}
