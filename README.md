# Boulangerie Pâtisserie TOM — Site vitrine & commande en ligne

Site public de commande pour **Boulangerie Pâtisserie TOM** (4 av. de la Beaucausière, France) — esthétique « boulangerie artisanale de luxe », français par défaut avec bascule FR/EN, commande WhatsApp, et une couche de données prête pour le **système d'administration de la Phase 2**.

## Vérification & build

```bash
npm install
npm run lint    # 0 erreur, 0 avertissement
npm run build   # page statique + routes API dynamiques
npm run dev     # http://localhost:3000
```

## Données vérifiées vs. placeholders

### ✅ Faits vérifiés (`src/data/catalog.ts` → `VERIFIED`)
Sourcés de la fiche Google Maps publique (inspectée décembre 2025) ;
téléphone/WhatsApp et email fournis par le propriétaire (carte de contact
WhatsApp, 23 déc. 2026) :

| Champ | Valeur |
| --- | --- |
| Nom | Boulangerie Pâtisserie TOM |
| Adresse | 4 av. de la Beaucausière (propriétaire) |
| Téléphone / commandes | +33 7 84 96 22 08 (propriétaire) |
| WhatsApp (wa.me) | 33784962208 (propriétaire) |
| Email | boulangerie.thomas.viaduc@gmail.com (propriétaire) |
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
- **Motion (`motion/react`)** : springs, `layoutId` (pilules de catégories/langue), `useScroll`/`useTransform`, `AnimatePresence`, animations GPU (transform/opacity uniquement)
- **Lenis (`lenis/react`)** : défilement fluide cinématique piloté par la frame loop de Motion (`frame.setup(update, true)` — aucune double boucle rAF) ; `anchors: true` pour les liens d'ancre, arrêt/redémarrage autour des modales, désactivé sous `prefers-reduced-motion`
- **Embla Carousel (`embla-carousel-react` + `fade` + `autoplay`)** : vitrine « La Vitrine » — crossfades sans déplacement, Ken Burns 1→1.045, autoplay calme 8 s, pause au survol/focus/pointeur, pills de progression, flèches, clavier, drag/swipe, préchargement des diapositives adjacentes (`loading="eager"`)
- **Fluidité 3D** : perspective CSS 3D + cartes inclinées Motion (parcours sans WebGL, conforme au fallback prévu par le cahier des charges)
- **shadcn/ui + Radix UI** : drawer panier, modale quick-view, contrôles de formulaire (`src/components/ui/`)
- **Kokonut UI** : steppers de quantité, badge d'ouverture 24/7, déclencheur panier flottant, pilule de langue (`src/components/kokonut/`)
- **Uilora** : sélecteurs classiques (pilules animées layoutId, multi-select chips, toggle binaire) pour le configurateur de gâteau (`src/components/uilora/`)
- **Motion Primitives** : barre de progression de scroll, révélations de sections (`src/components/motion/`)
- **Magic UI** : boutons shimmer or, border beams animés, marquee d'avis (`src/components/magicui/`)
- **Anime.js v5** : chorégraphies d'entrée du héros, flottement du produit vedette, célébration de confirmation de commande — hooks isolés avec `revert()` en cleanup (`src/components/anime/`)
- Sections éditoriales split-screen et pied de page raffiné (`src/components/sections/`)

## Motion, verre dépoli & chargement d'images (v2)

- **Défilement global** : `SmoothScrollProvider` (`src/components/motion/smooth-scroll.tsx`) — Lenis `root`, `autoRaf: false`, `lerp: 0.08`, driven par `frame.setup` de Motion (ordre setup→read garantit un scroll frame-accurate). CSS `lenis/dist/lenis.css` importé ; `scroll-behavior` natif retiré de `globals.css`.
- **Textures verre** : `.glass-tactile` (boutons/pilules/chips — surcouche translucide, highlight spéculaire interne, balayage de réfraction au survol, pression `scale(0.98)`), `.glass-panel` (cartes/modales — profondeur fumée sans blur runtime, GPU-économe en grilles), `.glass-blur` (opt-in `backdrop-blur` pour les surfaces flottantes). Définis dans `globals.css`.
- **Modales & drawer** : animations d'entrée/sortie `data-state` (`modal-centered`, `modal-drawer-right`, `modal-overlay`) — remplaçent les classes `tailwindcss-animate` qui n'étaient pas installées ( glitch : transitions mortes). `LenisScrollLock` (rendu à l'intérieur du contenu monté) fige le défilement derrière les modales.
- **Chargement d'images** : `next/image` avec `sizes` exacts partout, `priority` limité au LCP (gâteau vedette + photo d'ambience), `quality` 80 déclaré dans `next.config.ts` (`images.qualities [75, 80]`), placeholders blur générés (`scripts/generate_blur.py` → `src/data/blur-map.ts` → `getBlur()`), squelettes obsidienne `.img-skeleton`, ratios d'aspect fixes (zéro CLS).
- **Easing** : toutes les transitions ciblent uniquement des propriétés GPU (`transform`, `opacity`, couleurs, ombres) avec `--ease-lux: cubic-bezier(0.22, 1, 0.36, 1)` ; plus aucun `transition-all`.

## Accessibilité & performance

- `prefers-reduced-motion` : Lenis, autoplay, Ken Burns, marquee, shimmer et springs se désactivent proprement (règle CSS globale `animation-duration: 0.01ms` + gardes JS) — vérifié sans aucune erreur d'hydratation
- Navigation clavier complète (flèches ←/→ sur la vitrine), focus visible, piège de focus dans le drawer (Radix), `aria-live` sur le panier
- Barre de commande collante mobile + bouton d'achat flottant desktop (toujours à un tap)
- Hydratation sûre via `useSyncExternalStore` (langue, panier, media queries) — aucun setState-in-effect
- Zéro débordement horizontal vérifié à 375 / 768 / 1280 px ; 44 images toutes chargées (39 lazy / 3 eager)
