import { NextResponse } from "next/server";
import { storeService, computeOrderTotals } from "@/lib/store-service";
import { PRODUCTS } from "@/data/catalog";
import type { CakeConfig, Order, OrderItem } from "@/types/store";
import { estimateCakePriceFcfa } from "@/lib/store-service";

/**
 * POST /api/orders — public order submission.
 * GET /api/orders — order list (Phase 2: Admin Dashboard, auth-gated).
 *
 * Contract: the client sends line items + fulfilment + contact; the
 * server recomputes totals, generates the BPT-<year>-<seq> reference,
 * and stores the order via the swappable repository.
 */
interface OrderPayload {
  items: { productId: string; quantity: number }[];
  customCakeConfig: CakeConfig | null;
  customCakeEstimateFcfa: number;
  fulfilment: "pickup" | "delivery";
  customerName: string;
  customerPhone: string;
  note: string;
}

function sanitizeText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function isValidCakeConfig(value: unknown): value is CakeConfig {
  if (!value || typeof value !== "object") return false;
  const c = value as Record<string, unknown>;
  return (
    typeof c.sizeId === "string" &&
    typeof c.flavorId === "string" &&
    typeof c.fillingId === "string" &&
    typeof c.finishId === "string" &&
    (c.fulfilment === "pickup" || c.fulfilment === "delivery")
  );
}

export async function POST(request: Request) {
  let payload: OrderPayload;
  try {
    payload = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  /* ---- Validate line items against the catalog (server-side truth) ---- */
  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    if (!payload.customCakeConfig) {
      return NextResponse.json(
        { error: "La commande est vide (aucun article ni gâteau sur-mesure)." },
        { status: 400 }
      );
    }
  }

  const orderItems: OrderItem[] = [];
  for (const raw of payload.items ?? []) {
    const product = PRODUCTS.find((p) => p.id === raw.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Produit inconnu : ${raw.productId}` },
        { status: 400 }
      );
    }
    const quantity = Number(raw.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return NextResponse.json(
        { error: `Quantité invalide pour ${product.nameFr}.` },
        { status: 400 }
      );
    }
    orderItems.push({
      productId: product.id,
      nameFr: product.nameFr,
      nameEn: product.nameEn,
      unitPriceFcfa: product.priceFcfa,
      quantity,
    });
  }

  const phoneDigits = sanitizeText(payload.customerPhone, 40).replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    return NextResponse.json(
      { error: "Numéro de téléphone requis (10 chiffres minimum)." },
      { status: 400 }
    );
  }

  const fulfilment: Order["fulfilment"] =
    payload.fulfilment === "delivery" ? "delivery" : "pickup";

  /* ---- Custom cake (optional) ---- */
  let customCake: Order["customCake"];
  if (payload.customCakeConfig && isValidCakeConfig(payload.customCakeConfig)) {
    const config = payload.customCakeConfig;
    customCake = await storeService.createCakeRequest({
      config: {
        ...config,
        inscription: sanitizeText(config.inscription, 60),
        inspirationNote: sanitizeText(config.inspirationNote, 300),
        date: sanitizeText(config.date, 10),
        time: sanitizeText(config.time, 5),
      },
      estimateFcfa: estimateCakePriceFcfa(config),
      customerName: sanitizeText(payload.customerName, 80),
      customerPhone: phoneDigits,
    });
  }

  const cakeLine: OrderItem[] = customCake
    ? [
        {
          productId: "custom-cake",
          nameFr: "Gâteau Sur-Mesure",
          nameEn: "Custom Cake",
          unitPriceFcfa: customCake.estimateFcfa,
          quantity: 1,
        },
      ]
    : [];

  const allItems = [...orderItems, ...cakeLine];
  const { subtotalFcfa, deliveryFeeFcfa, totalFcfa } = computeOrderTotals(
    allItems,
    fulfilment
  );

  const order = await storeService.createOrder({
    items: allItems,
    customCake,
    fulfilment,
    customerName: sanitizeText(payload.customerName, 80),
    customerPhone: phoneDigits,
    note: sanitizeText(payload.note, 300),
    subtotalFcfa,
    deliveryFeeFcfa,
    totalFcfa,
  });

  return NextResponse.json({ order }, { status: 201 });
}

export async function GET() {
  const orders = await storeService.listOrders();
  return NextResponse.json({
    orders,
    /** Phase 2: replace with an auth-gated admin endpoint. */
    note: "In-memory demo listing — the Phase 2 Admin System will read the same repository with auth.",
  });
}
