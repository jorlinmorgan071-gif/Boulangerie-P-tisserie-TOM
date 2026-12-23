# Boulangerie Pâtisserie TOM — Site vitrine & commande en ligne

Site public de commande pour **Boulangerie Pâtisserie TOM** (Baconi Razel, Bamako, Mali) — esthétique « boulangerie artisanale de luxe », français par défaut avec bascule FR/EN, commande WhatsApp, et une couche de données prête pour le **système d'administration de la Phase 2**.

## Vérification & build

```bash
npm install
npm run lint    # 0 erreur, 0 avertissement
npm run build   # page statique + routes API dynamiques
npm run dev     # http://localhost:3000
```

## Données vérifiées vs. placeholders

### ✅ Faits vérifiés (`src/data/catalog.ts` → `VERIFIED`)
Sourcés de la fiche Google Maps publique (inspectée décembre 2025) :

| Champ | Valeur |
| --- | --- |
| Nom | Boulangerie Pâtisserie TOM |
| Adresse | Baconi Razel, Bamako, Mali |
| Téléphone / commandes | +223 84 64 64 04 |
| Horaires | Ouvert 24h/24, 7j/7 |
| Note | 5,0 / 5 (18 avis Google) |
| Avis cités | Saran Diarra, Nouhoum Sanogo, Aïcha Ba (textes publics) |

### ⚠️ Placeholders à valider par le propriétaire
- **Tous les articles du menu, descriptions, tags et prix FCFA** (`PRODUCTS` dans `src/data/catalog.ts`, marqués `MENU_DATA_SOURCE = "placeholder"`)
- Frais de livraison (2 000 FCFA commandes / 3 000 FCFA gâteaux)
- Options et tarifs du configurateur de gâteau
- Frais de rédaction d'inscription
- Le domain dans `metadataBase` (layout.tsx)

## Contrat Phase 2 — Système d'administration

La vitrine ne lit jamais le catalogue ni ne soumet de commandes en direct : tout passe par la couche de service swappable.

```
Frontend ──GET /api/products ──────────────┐
         ──POST /api/orders ───────────────┤
         ──POST /api/custom-cakes ─────────┤
                                             ▼
                        src/lib/store-service.ts  (StoreRepository)
                                       │
                        InMemoryStoreRepository (aujourd'hui)
                        Postgres/Prisma/Supabase  (Phase 2 — à implémenter)
```

- **Types du domaine** : `src/types/store.ts` (`Product`, `CakeConfig`, `Order`, `CustomCakeRequest`, `OrderStatus`, …)
- **Références de commande** : `BPT-<année>-<séquence>` générées côté serveur
- **Totaux recalculés côté serveur** — le panier client n'est jamais une source de vérité
- Les routes GET `/api/orders` et `/api/custom-cakes` listent déjà les enregistrements : le futur tableau de bord admin se branche ici (ajouter l'authentification).
- Le paiement est en mode **démo** (`paymentMode: "demo"`) jusqu'au branchement d'Orange Money / Wave / carte.

## Stack

- **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**
- **Fluidité 3D** : perspective CSS 3D + cartes inclinées Framer Motion (parcours sans WebGL, conforme au fallback prévu par le cahier des charges)
- **shadcn/ui + Radix UI** : drawer panier, modale quick-view, contrôles de formulaire (`src/components/ui/`)
- **Kokonut UI** : steppers de quantité, badge d'ouverture 24/7, déclencheur panier flottant, pilule de langue (`src/components/kokonut/`)
- **Uilora** : sélecteurs classiques (pilules animées layoutId, multi-select chips, toggle binaire) pour le configurateur de gâteau (`src/components/uilora/`)
- **Motion Primitives** : barre de progression de scroll, révélations de sections (`src/components/motion/`)
- **Magic UI** : boutons shimmer or, border beams animés, marquee d'avis (`src/components/magicui/`)
- **Anime.js v5** : chorégraphies d'entrée du héros, flottement du produit vedette, célébration de confirmation de commande — hooks isolés avec `revert()` en cleanup (`src/components/anime/`)
- Sections éditoriales split-screen et pied de page raffiné (`src/components/sections/`)

## Accessibilité & performance

- `prefers-reduced-motion` : toutes les animations (Anime.js, Framer Motion, CSS) se désactivent proprement — vérifié sans aucune erreur d'hydratation
- Navigation clavier complète, focus visible, piège de focus dans le drawer (Radix), `aria-live` sur le panier
- Barre de commande collante mobile + bouton d'achat flottant desktop (toujours à un tap)
- Hydratation sûre via `useSyncExternalStore` (langue, panier, media queries) — aucun setState-in-effect
