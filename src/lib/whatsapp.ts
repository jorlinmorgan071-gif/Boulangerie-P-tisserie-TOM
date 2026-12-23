/**
 * WhatsApp concierge deep links — one-tap ordering at +33 7 84 96 22 08.
 * Message bodies are French-first (site default language).
 */

import { VERIFIED } from "@/data/catalog";
import type { CakeConfig, Order } from "@/types/store";
import { formatFcfa } from "./utils";
import { estimateCakePriceFcfa } from "./store-service";
import {
  CAKE_FILLINGS,
  CAKE_FINISHES,
  CAKE_FLAVORS,
  CAKE_SIZES,
  CAKE_OCCASIONS,
} from "@/data/catalog";

export function cakeSummaryLinesFr(config: CakeConfig): string[] {
  const size = CAKE_SIZES.find((s) => s.id === config.sizeId);
  const flavor = CAKE_FLAVORS.find((f) => f.id === config.flavorId);
  const filling = CAKE_FILLINGS.find((f) => f.id === config.fillingId);
  const finish = CAKE_FINISHES.find((f) => f.id === config.finishId);
  const occasion = CAKE_OCCASIONS.find((o) => o.id === config.occasion);
  const mode =
    config.fulfilment === "delivery"
      ? `Livraison souhaitée (date : ${config.date || "à convenir"} • heure : ${config.time || "à convenir"})`
      : `Retrait à la boulangerie (date : ${config.date || "à convenir"} • heure : ${config.time || "à convenir"})`;
  const lines = [
    `• Occasion : ${occasion?.labelFr ?? config.occasion}`,
    `• Taille : ${size?.labelFr ?? config.sizeId} (~${config.servings} parts)`,
    `• Parfum : ${flavor?.labelFr ?? config.flavorId}`,
    `• Garniture : ${filling?.labelFr ?? config.fillingId}`,
    `• Finition : ${finish?.labelFr ?? config.finishId}`,
  ];
  if (config.inscription) lines.push(`• Inscription : « ${config.inscription} »`);
  if (config.inspirationNote)
    lines.push(`• Inspiration : ${config.inspirationNote}`);
  lines.push(`• ${mode}`);
  return lines;
}

/** Pre-filled checkout message with itemized cart + order reference. */
export function buildOrderWhatsAppUrl(order: Order): string {
  const lines: string[] = [
    `Bonjour ${VERIFIED.nameShort} ! Je souhaite confirmer ma commande.`,
    "",
    `Référence : ${order.reference}`,
  ];
  if (order.items.length) {
    lines.push("", "Panier :");
    for (const item of order.items) {
      lines.push(
        `• ${item.quantity} × ${item.nameFr} — ${formatFcfa(item.unitPriceFcfa * item.quantity)}`
      );
    }
  }
  if (order.customCake) {
    lines.push("", `Gâteau sur-mesure (${order.customCake.reference}) :`);
    lines.push(...cakeSummaryLinesFr(order.customCake.config));
    lines.push(`• Estimation : ${formatFcfa(order.customCake.estimateFcfa)}`);
  }
  lines.push(
    "",
    order.fulfilment === "delivery"
      ? "Livraison à domicile"
      : "Retrait à la boulangerie (4 av. de la Beaucausière)"
  );
  if (order.customerName) lines.push(`Nom : ${order.customerName}`);
  if (order.customerPhone) lines.push(`Téléphone : ${order.customerPhone}`);
  if (order.note) lines.push(`Note : ${order.note}`);
  lines.push("", `Total estimé : ${formatFcfa(order.totalFcfa)}`);
  return `https://wa.me/${VERIFIED.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/** Concierge link for a custom-cake-only request (from the configurator). */
export function buildCakeWhatsAppUrl(
  config: CakeConfig,
  customerName?: string,
  customerPhone?: string
): string {
  const lines = [
    "Bonjour B.P. TOM ! Je souhaite un gâteau sur-mesure :",
    "",
    ...cakeSummaryLinesFr(config),
    "",
    `Estimation en ligne : ${formatFcfa(estimateCakePriceFcfa(config))}`,
  ];
  if (customerName) lines.push(`Nom : ${customerName}`);
  if (customerPhone) lines.push(`Téléphone : ${customerPhone}`);
  return `https://wa.me/${VERIFIED.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/** Generic late-night / catering concierge message. */
export function buildConciergeWhatsAppUrl(contextFr: string): string {
  const text = `Bonjour B.P. TOM ! ${contextFr}`;
  return `https://wa.me/${VERIFIED.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${VERIFIED.phone.replace(/\s/g, "")}`;
