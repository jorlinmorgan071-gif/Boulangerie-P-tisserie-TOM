import { NextResponse } from "next/server";
import { storeService, estimateCakePriceFcfa } from "@/lib/store-service";
import type { CakeConfig, CakeOccasion } from "@/types/store";

/**
 * POST /api/custom-cakes — public custom cake request.
 * GET /api/custom-cakes — request list (Phase 2: Admin Dashboard).
 *
 * The server recomputes the estimate from the config (client estimate
 * is display-only) and generates the BPT-<year>-<seq> reference.
 */
const VALID_OCCASIONS: CakeOccasion[] = [
  "anniversaire",
  "mariage",
  "bapteme",
  "communion",
  "entreprise",
  "autre",
];

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

interface CakePayload {
  config: CakeConfig;
  estimateFcfa?: number;
  customerName: string;
  customerPhone: string;
}

function validateConfig(value: unknown): { ok: true; config: CakeConfig } | { ok: false; error: string } {
  if (!value || typeof value !== "object") {
    return { ok: false, error: "Configuration du gâteau manquante." };
  }
  const c = value as Record<string, unknown>;
  if (typeof c.sizeId !== "string") return { ok: false, error: "Taille requise." };
  if (typeof c.flavorId !== "string") return { ok: false, error: "Parfum requis." };
  if (typeof c.fillingId !== "string") return { ok: false, error: "Garniture requise." };
  if (typeof c.finishId !== "string") return { ok: false, error: "Finition requise." };
  const occasion = c.occasion as CakeOccasion;
  if (!VALID_OCCASIONS.includes(occasion)) {
    return { ok: false, error: "Occasion invalide." };
  }
  const fulfilment = c.fulfilment;
  if (fulfilment !== "pickup" && fulfilment !== "delivery") {
    return { ok: false, error: "Mode de réception invalide." };
  }
  return {
    ok: true,
    config: {
      occasion,
      sizeId: c.sizeId,
      servings: Number(c.servings) || 0,
      flavorId: c.flavorId,
      fillingId: c.fillingId,
      finishId: c.finishId,
      inscription: sanitizeText(c.inscription, 60),
      fulfilment,
      date: sanitizeText(c.date, 10),
      time: sanitizeText(c.time, 5),
      inspirationNote: sanitizeText(c.inspirationNote, 300),
    },
  };
}

export async function POST(request: Request) {
  let payload: CakePayload;
  try {
    payload = (await request.json()) as CakePayload;
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const result = validateConfig(payload.config);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const request_record = await storeService.createCakeRequest({
    config: result.config,
    estimateFcfa: estimateCakePriceFcfa(result.config),
    customerName: sanitizeText(payload.customerName, 80),
    customerPhone: sanitizeText(payload.customerPhone, 40),
  });

  return NextResponse.json({ request: request_record }, { status: 201 });
}

export async function GET() {
  const requests = await storeService.listCakeRequests();
  return NextResponse.json({
    requests,
    /** Phase 2: replace with an auth-gated admin endpoint. */
    note: "In-memory demo listing — the Phase 2 Admin System will read the same repository with auth.",
  });
}
