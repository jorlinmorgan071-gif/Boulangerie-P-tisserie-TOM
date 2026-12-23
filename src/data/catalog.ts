/**
 * Boulangerie Pâtisserie TOM — Catalog data
 * =====================================================================
 * DATA PROVENANCE — READ BEFORE EDITING
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │ SECTION 1 — VERIFIED FACTS                                       │
 * │ Sourced from the public Google Maps listing (inspected Dec 2025) │
 * │ https://maps.app.goo.gl/Ufzzif2zDckT4E7x5                        │
 * │ Do NOT edit without owner confirmation.                          │
 * └─────────────────────────────────────────────────────────────────┘
 * ┌─────────────────────────────────────────────────────────────────┐
 * │ SECTION 2 — PLACEHOLDER MENU & PRICES                            │
 * │ Menu items, descriptions, allergen tags and FCFA prices below   │
 * are EDITABLE PLACEHOLDERS awaiting owner confirmation. In Phase 2 │
 * they are replaced by reads from the Admin System database via      │
 * GET /api/products → store-service.ts. Swapping this file (or the  │
 │ service behind it) requires no frontend refactor.                 │
 * └─────────────────────────────────────────────────────────────────┘
 */

import type {
  CakeOption,
  CakeOccasion,
  CakeSizeOption,
  Product,
  ProductCategory,
} from "@/types/store";

/* ==================================================================== */
/* SECTION 1 — VERIFIED FACTS (Google Maps, Dec 2025)                    */
/* ==================================================================== */

export const VERIFIED = {
  name: "Boulangerie Pâtisserie TOM",
  nameShort: "B.P. TOM",
  /** Owner-provided address (WhatsApp, 23 Dec 2026) — city/postal code pending. */
  locationFr: "4 av. de la Beaucausière",
  locationEn: "4 av. de la Beaucausière",
  /** Phone/WhatsApp updated per owner-provided contact card (WhatsApp, 23 Dec 2026). */
  phone: "+33 7 84 96 22 08",
  /** wa.me handle uses the international number without "+" or spaces. */
  whatsappNumber: "33784962208",
  /** Owner-provided email (WhatsApp, 23 Dec 2026). */
  email: "boulangerie.thomas.viaduc@gmail.com",
  hoursFr: "Ouvert 24h/24 • 7j/7",
  hoursEn: "Open 24/7",
  rating: 5.0,
  reviewCount: 18,
  googlePhotoCount: 10,
  /** Google Maps search for the shop — resolves by name + street. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Boulangerie+P%C3%A2tisserie+Thomas+4+Avenue+de+la+Beaucausi%C3%A8re",
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=4+Avenue+de+la+Beaucausi%C3%A8re",
  /** Flat local delivery fee (placeholder — see CAKE_DELIVERY_FEE). */
} as const;

/**
 * Verified Google reviews (18 total, 5.0 average).
 * Quotes below are the public review texts; original wording may be
 * French or translated by Google. Attribution kept verbatim.
 */
export const VERIFIED_REVIEWS = [
  {
    author: "Saran Diarra",
    textFr: "Super",
    textEn: "Super",
    timeAgoFr: "il y a 4 mois",
    timeAgoEn: "4 months ago",
    verified: true,
  },
  {
    author: "Nouhoum Sanogo",
    textFr:
      "Un endroit très agréable et un service impeccable, allez-y faire un tour, vous ne le regretterez pas.",
    textEn:
      "A very pleasant place and the service is impeccable, go check it out, you won't regret it.",
    timeAgoFr: "il y a 4 mois",
    timeAgoEn: "4 months ago",
    verified: true,
  },
  {
    author: "Aïcha Ba",
    textFr:
      "Service excellent, très professionnel, accueillant et attentionné. N'hésitez pas à passer !",
    textEn:
      "Excellent service, very professional, welcoming, and attentive. Don't hesitate to stop by!",
    timeAgoFr: "il y a 4 mois",
    timeAgoEn: "4 months ago",
    verified: true,
  },
] as const;

/** Review themes recurring across the verified Google reviews. */
export const REVIEW_THEMES = [
  { fr: "Service impeccable", en: "Impeccable service" },
  { fr: "Accueil chaleureux", en: "Warm welcome" },
  { fr: "Très professionnel", en: "Highly professional" },
];

/* ==================================================================== */
/* SECTION 2 — PLACEHOLDER MENU, PRICES & CAKE OPTIONS (EDITABLE)        */
/* Swap or connect to the Admin System DB in Phase 2.                   */
/* ==================================================================== */

/** Machine-readable provenance flag for Phase 2 imports. */
export const MENU_DATA_SOURCE: "placeholder" | "admin_db" = "placeholder";

export const CATEGORIES: ProductCategory[] = [
  {
    id: "boulangerie",
    labelFr: "Boulangerie & Pains",
    labelEn: "Bakery & Breads",
    taglineFr: "Levains lents, croûtes caramélisées, cuisson toute la nuit.",
    taglineEn: "Slow levain, caramelised crusts, baked through the night.",
  },
  {
    id: "viennoiseries",
    labelFr: "Viennoiseries",
    labelEn: "Viennoiseries",
    taglineFr: "Feuilletage au beurre, dorés à la sortie du four.",
    taglineEn: "All-butter lamination, golden from the oven.",
  },
  {
    id: "patisseries",
    labelFr: "Pâtisseries Fines",
    labelEn: "Fine Pâtisserie",
    taglineFr: "L'élégance parisienne, exécutée chaque matin.",
    taglineEn: "Parisian elegance, executed every morning.",
  },
  {
    id: "gateaux",
    labelFr: "Gâteaux d'Anniversaire & Mariage",
    labelEn: "Birthday & Wedding Cakes",
    taglineFr: "Pièces montées sur-mesure pour vos célébrations.",
    taglineEn: "Custom statement pieces for your celebrations.",
  },
  {
    id: "boissons",
    labelFr: "Boissons & Coffrets",
    labelEn: "Drinks & Gift Boxes",
    taglineFr: "Accords café, thés et coffrets cadeaux artisanaux.",
    taglineEn: "Coffee pairings, teas and artisan gift boxes.",
  },
];

/**
 * PLACEHOLDER MENU — every item, description, tag and price below is
 * editable and awaiting owner validation. Prices are realistic placeholder
 * market placeholders in FCFA (XOF), NOT confirmed by the bakery.
 */
export const PRODUCTS: Product[] = [
  /* ------------------- Boulangerie & Pains ------------------- */
  {
    id: "p-baguette-tradi",
    categoryId: "boulangerie",
    nameFr: "Baguette Traditionnelle",
    nameEn: "Traditional Baguette",
    descriptionFr:
      "Croûte craquante, mie alvéolée, fermentation lente de 12 heures. Sortie du four jour et nuit.",
    descriptionEn:
      "Crackling crust, open crumb, 12-hour slow fermentation. Fresh from the oven day and night.",
    priceFcfa: 250,
    imageUrl: "/images/bread-baguettes.jpg",
    tags: ["levain", "fermentation 12h", "cuit sur place"],
    allergens: ["gluten"],
    isSignature: true,
    availability: "always",
  },
  {
    id: "p-pain-levain",
    categoryId: "boulangerie",
    nameFr: "Pain au Levain",
    nameEn: "Sourdough Loaf",
    descriptionFr:
      "Levain naturel, farine T65, notes de noisette grillée. Idéal pour tartines et planches.",
    descriptionEn:
      "Natural leaven, T65 flour, roasted hazelnut notes. Perfect for tartines and boards.",
    priceFcfa: 1200,
    imageUrl: "/images/bread-levain.jpg",
    tags: ["levain naturel", "farine T65"],
    allergens: ["gluten"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-pain-complet",
    categoryId: "boulangerie",
    nameFr: "Pain Complet aux Céréales",
    nameEn: "Wholegrain Cereal Bread",
    descriptionFr:
      "Blé complet, graines de sésame, tournesol et lin. Riche en fibres.",
    descriptionEn:
      "Wholewheat with sesame, sunflower and flax seeds. Fibre-rich.",
    priceFcfa: 500,
    imageUrl: "/images/bread-country.jpg",
    tags: ["céréales", "fibres"],
    allergens: ["gluten", "sésame"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-pain-mie",
    categoryId: "boulangerie",
    nameFr: "Pain de Mie Artisanal",
    nameEn: "Artisan Sandwich Loaf",
    descriptionFr:
      "Mie tendre et moelleuse pour petits déjeuners et sandwichs maison.",
    descriptionEn: "Soft, pillowy crumb for breakfasts and homemade sandwiches.",
    priceFcfa: 750,
    imageUrl: "/images/bread-artisan.jpg",
    tags: ["moelleux", "petit-déjeuner"],
    allergens: ["gluten", "lactose"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-fougasse",
    categoryId: "boulangerie",
    nameFr: "Fougasse aux Herbes",
    nameEn: "Herb Fougasse",
    descriptionFr:
      "Pain plat provençal, huile d'olive, herbes de Provence et fleur de sel.",
    descriptionEn:
      "Provençal flatbread with olive oil, herbes de Provence and sea salt.",
    priceFcfa: 1000,
    imageUrl: "/images/bread-fougasse.jpg",
    tags: ["huile d'olive", "fleur de sel"],
    allergens: ["gluten"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-pain-burger",
    categoryId: "boulangerie",
    nameFr: "Pain Burger Sésame",
    nameEn: "Sesame Burger Bun",
    descriptionFr: "Bun brioché au sésame, pensé pour vos burgers maison.",
    descriptionEn: "Brioche sesame bun made for homemade burgers.",
    priceFcfa: 300,
    imageUrl: "/images/bread-sourdough.jpg",
    tags: ["brioché", "sésame"],
    allergens: ["gluten", "sésame", "lactose"],
    isSignature: false,
    availability: "always",
  },

  /* ---------------------- Viennoiseries ---------------------- */
  {
    id: "p-croissant-beurre",
    categoryId: "viennoiseries",
    nameFr: "Croissant au Beurre",
    nameEn: "Butter Croissant",
    descriptionFr:
      "Feuilletage 27 couches, beurre de qualité, croustillant léger. Le classique absolu.",
    descriptionEn:
      "27-layer lamination, quality butter, delicate crisp. The absolute classic.",
    priceFcfa: 500,
    imageUrl: "/images/vien-croissants.jpg",
    tags: ["feuilletage", "beurre", "27 couches"],
    allergens: ["gluten", "lactose"],
    isSignature: true,
    availability: "always",
  },
  {
    id: "p-pain-chocolat",
    categoryId: "viennoiseries",
    nameFr: "Pain au Chocolat",
    nameEn: "Chocolate Croissant",
    descriptionFr:
      "Deux bâtons de chocolat noir dans un feuilletage doré au beurre.",
    descriptionEn:
      "Two dark chocolate batons wrapped in golden buttery laminated dough.",
    priceFcfa: 750,
    imageUrl: "/images/vien-pain-chocolat.jpg",
    tags: ["chocolat noir", "feuilletage"],
    allergens: ["gluten", "lactose", "soja"],
    isSignature: true,
    availability: "always",
  },
  {
    id: "p-croissant-amande",
    categoryId: "viennoiseries",
    nameFr: "Croissant Amande",
    nameEn: "Almond Croissant",
    descriptionFr:
      "Croissant fourré à la frangipane, amandes effilées, sucre glace.",
    descriptionEn:
      "Frangipane-filled croissant topped with flaked almonds and icing sugar.",
    priceFcfa: 750,
    imageUrl: "/images/vien-almond.jpg",
    tags: ["frangipane", "amandes"],
    allergens: ["gluten", "lactose", "fruits à coque", "œuf"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-chausson-pomme",
    categoryId: "viennoiseries",
    nameFr: "Chausson aux Pommes",
    nameEn: "Apple Turnover",
    descriptionFr: "Compote de pommes maison, feuilletage caramélisé.",
    descriptionEn: "House-made apple compote in caramelised puff pastry.",
    priceFcfa: 800,
    imageUrl: "/images/vien-brioche.jpg",
    tags: ["compote maison", "caramélisé"],
    allergens: ["gluten", "lactose"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-brioche-sucre",
    categoryId: "viennoiseries",
    nameFr: "Brioche Sucrée",
    nameEn: "Sugar Brioche",
    descriptionFr:
      "Brioche moelleuse, pétrie au beurre, sucre perlé croustillant.",
    descriptionEn:
      "Pillowy butter-basted brioche with crunchy pearl sugar.",
    priceFcfa: 1000,
    imageUrl: "/images/vien-croissant-plate.jpg",
    tags: ["beurre", "sucre perlé"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-donut-glaces",
    categoryId: "viennoiseries",
    nameFr: "Donuts Glacés (pièce)",
    nameEn: "Glazed Donuts (each)",
    descriptionFr:
      "Assortiment glacé chocolat, vanille et caramel beurre salé.",
    descriptionEn:
      "Glazed assortment: chocolate, vanilla and salted-butter caramel.",
    priceFcfa: 750,
    imageUrl: "/images/vien-donuts.jpg",
    tags: ["assortiment", " glaçage maison"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: false,
    availability: "always",
  },

  /* -------------------- Pâtisseries Fines -------------------- */
  {
    id: "p-eclair-chocolat",
    categoryId: "patisseries",
    nameFr: "Éclair au Chocolat",
    nameEn: "Chocolate Éclair",
    descriptionFr:
      "Pâte à choux, crème pâtissière chocolat grand cru, fondant miroir.",
    descriptionEn:
      "Choux pastry, single-origin chocolate crème pâtissière, mirror glaze.",
    priceFcfa: 1000,
    imageUrl: "/images/pat-eclairs.jpg",
    tags: ["pâte à choux", "grand cru"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: true,
    availability: "always",
  },
  {
    id: "p-tarte-fraises",
    categoryId: "patisseries",
    nameFr: "Tarte aux Fraises",
    nameEn: "Strawberry Tart",
    descriptionFr:
      "Sablé breton, crème d'amande, fraises fraîches et nappage brillant.",
    descriptionEn:
      "Breton shortbread, almond cream, fresh strawberries and glossy glaze.",
    priceFcfa: 2000,
    imageUrl: "/images/pat-fruit-tart.jpg",
    tags: ["fraîcheur du jour", "sablé breton"],
    allergens: ["gluten", "lactose", "œuf", "fruits à coque"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-mille-feuille",
    categoryId: "patisseries",
    nameFr: "Mille-feuille Vanille",
    nameEn: "Vanilla Mille-feuille",
    descriptionFr:
      "Feuilletage caramélisé, crème légère à la vanille de Madagascar.",
    descriptionEn:
      "Caramelised puff layers, light Madagascar-vanilla cream.",
    priceFcfa: 1500,
    imageUrl: "/images/pat-millefeuille.jpg",
    tags: ["vanille Madagascar"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-macarons-6",
    categoryId: "patisseries",
    nameFr: "Macarons — Boîte de 6",
    nameEn: "Macarons — Box of 6",
    descriptionFr:
      "Assortiment du jour : pistache, framboise, caramel, chocolat, vanille, café.",
    descriptionEn:
      "Assortment of the day: pistachio, raspberry, caramel, chocolate, vanilla, coffee.",
    priceFcfa: 3000,
    imageUrl: "/images/pat-macarons.jpg",
    tags: ["coffret", "assortiment"],
    allergens: ["gluten", "lactose", "œuf", "fruits à coque"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-tarte-citron",
    categoryId: "patisseries",
    nameFr: "Tarte Citron Meringuée",
    nameEn: "Lemon Meringue Tart",
    descriptionFr:
      "Crème citron acidulée, meringue flambée au chalumeau.",
    descriptionEn: "Tangy lemon curd with blowtorched meringue.",
    priceFcfa: 1500,
    imageUrl: "/images/pat-citron.jpg",
    tags: ["meringuée", "flambée"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-opera",
    categoryId: "patisseries",
    nameFr: "Entremet Opéra",
    nameEn: "Opéra Cake",
    descriptionFr:
      "Joconde café, ganache chocolat et crème au beurre — l'élégance à la française.",
    descriptionEn:
      "Coffee joconde, chocolate ganache and buttercream — French elegance by the slice.",
    priceFcfa: 1800,
    imageUrl: "/images/pat-opera.jpg",
    tags: ["café", "ganache"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: true,
    availability: "always",
  },

  /* ------------- Gâteaux d'Anniversaire & Mariage ------------ */
  {
    id: "p-gateau-anniv-choco",
    categoryId: "gateaux",
    nameFr: "Gâteau d'Anniversaire Chocolat",
    nameEn: "Chocolate Birthday Cake",
    descriptionFr:
      "Génoise chocolat, ganache fondante, décor personnalisé — 10 parts.",
    descriptionEn:
      "Chocolate sponge, molten ganache, personalised decor — serves 10.",
    priceFcfa: 15000,
    imageUrl: "/images/cake-anniv.jpg",
    tags: ["sur-mesure", "10 parts"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: true,
    availability: "on_order",
  },
  {
    id: "p-gateau-wedding",
    categoryId: "gateaux",
    nameFr: "Pièce Montée Mariage",
    nameEn: "Wedding Tiered Cake",
    descriptionFr:
      "Étagé 3 niveaux, fleurs comestibles, dégustation incluse — devis sur-mesure.",
    descriptionEn:
      "Three tiers, edible flowers, tasting included — bespoke quote.",
    priceFcfa: 85000,
    imageUrl: "/images/cake-wedding.jpg",
    tags: ["3 étages", "fleurs comestibles", "dégustation"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: true,
    availability: "on_order",
  },
  {
    id: "p-number-cake",
    categoryId: "gateaux",
    nameFr: "Number Cake",
    nameEn: "Number Cake",
    descriptionFr:
      "Chiffres ou lettres sablés, crème chantilly, fruits frais et macarons.",
    descriptionEn:
      "Shortbread numbers or letters with chantilly, fresh fruit and macarons.",
    priceFcfa: 25000,
    imageUrl: "/images/cake-number.jpg",
    tags: ["chiffres", "fruits frais"],
    allergens: ["gluten", "lactose", "œuf", "fruits à coque"],
    isSignature: false,
    availability: "on_order",
  },
  {
    id: "p-forestier",
    categoryId: "gateaux",
    nameFr: "Gâteau Forestier Crème Fraîche",
    nameEn: "Forestier Fresh Cream Cake",
    descriptionFr:
      "Biscuit moelleux, crème fraîche légère, fruits de saison — 12 parts.",
    descriptionEn:
      "Moist sponge, light fresh cream, seasonal fruit — serves 12.",
    priceFcfa: 12000,
    imageUrl: "/images/cake-berry.jpg",
    tags: ["crème fraîche", "12 parts"],
    allergens: ["gluten", "lactose", "œuf"],
    isSignature: false,
    availability: "on_order",
  },

  /* ------------------- Boissons & Coffrets ------------------- */
  {
    id: "p-cafe-expresso",
    categoryId: "boissons",
    nameFr: "Café Expresso",
    nameEn: "Espresso",
    descriptionFr: "Torréfaction artisanale, servi jour et nuit.",
    descriptionEn: "Artisan roast, served day and night.",
    priceFcfa: 1000,
    imageUrl: "/images/drink-espresso.jpg",
    tags: ["torréfaction artisanale"],
    allergens: [],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-cafe-latte",
    categoryId: "boissons",
    nameFr: "Café au Lait / Latte",
    nameEn: "Milk Coffee / Latte",
    descriptionFr: "Lait chaud mousseux, espresso double option.",
    descriptionEn: "Frothed milk, double-shot option.",
    priceFcfa: 1500,
    imageUrl: "/images/drink-coffee.jpg",
    tags: ["double option"],
    allergens: ["lactose"],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-the-menthe",
    categoryId: "boissons",
    nameFr: "Thé à la Menthe",
    nameEn: "Mint Tea",
    descriptionFr: "Service traditionnel à la menthe fraîche.",
    descriptionEn: "Traditional fresh-mint tea service.",
    priceFcfa: 1000,
    imageUrl: "/images/drink-tea.jpg",
    tags: ["traditionnel"],
    allergens: [],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-jus-gingembre",
    categoryId: "boissons",
    nameFr: "Jus de Gingembre Frais",
    nameEn: "Fresh Ginger Juice",
    descriptionFr: "Pressé du jour, gingembre frais et citron.",
    descriptionEn: "Pressed daily, fresh ginger and lemon.",
    priceFcfa: 1000,
    imageUrl: "/images/drink-juice.jpg",
    tags: ["pressé du jour", "gingembre frais"],
    allergens: [],
    isSignature: false,
    availability: "always",
  },
  {
    id: "p-coffret-decouverte",
    categoryId: "boissons",
    nameFr: "Coffret Découverte TOM",
    nameEn: "TOM Discovery Gift Box",
    descriptionFr:
      "Sélection de mignardises, macarons et confitures maison dans un coffret cadeau.",
    descriptionEn:
      "Selection of petit fours, macarons and house jams in a gift box.",
    priceFcfa: 15000,
    imageUrl: "/images/drink-gift.jpg",
    tags: ["coffret cadeau", "mignardises"],
    allergens: ["gluten", "lactose", "œuf", "fruits à coque"],
    isSignature: true,
    availability: "on_order",
  },
];

/* ---------------------- Custom cake configurator ---------------------- */

export const CAKE_OCCASIONS: { id: CakeOccasion; labelFr: string; labelEn: string }[] = [
  { id: "anniversaire", labelFr: "Anniversaire", labelEn: "Birthday" },
  { id: "mariage", labelFr: "Mariage", labelEn: "Wedding" },
  { id: "bapteme", labelFr: "Baptême", labelEn: "Christening" },
  { id: "communion", labelFr: "Communion", labelEn: "Communion" },
  { id: "entreprise", labelFr: "Événement d'entreprise", labelEn: "Corporate Event" },
  { id: "autre", labelFr: "Autre célébration", labelEn: "Other Celebration" },
];

export const CAKE_SIZES: CakeSizeOption[] = [
  { id: "sz-10", servings: 10, labelFr: "10 convives", labelEn: "10 guests", priceFcfa: 15000 },
  { id: "sz-15", servings: 15, labelFr: "15 convives", labelEn: "15 guests", priceFcfa: 21000 },
  { id: "sz-20", servings: 20, labelFr: "20 convives", labelEn: "20 guests", priceFcfa: 27000 },
  { id: "sz-30", servings: 30, labelFr: "30 convives", labelEn: "30 guests", priceFcfa: 38000 },
  { id: "sz-50", servings: 50, labelFr: "50 convives", labelEn: "50 guests", priceFcfa: 58000 },
  { id: "sz-80", servings: 80, labelFr: "80 convives", labelEn: "80 guests", priceFcfa: 85000 },
  { id: "sz-120", servings: 120, labelFr: "120+ convives", labelEn: "120+ guests", priceFcfa: 120000 },
];

export const CAKE_FLAVORS: CakeOption[] = [
  { id: "fl-vanille", labelFr: "Vanille Bourbon", labelEn: "Bourbon Vanilla", priceFcfa: 0 },
  { id: "fl-chocolat", labelFr: "Chocolat Grand Cru", labelEn: "Chocolate Grand Cru", priceFcfa: 1500 },
  { id: "fl-red-velvet", labelFr: "Red Velvet", labelEn: "Red Velvet", priceFcfa: 2000 },
  { id: "fl-citron", labelFr: "Citron Meringué", labelEn: "Lemon Meringue", priceFcfa: 0 },
  { id: "fl-coco", labelFr: "Coco Ananas", labelEn: "Coconut Pineapple", priceFcfa: 1000 },
  { id: "fl-marbre", labelFr: "Marbré Vanille-Chocolat", labelEn: "Marble Vanilla-Chocolate", priceFcfa: 1000 },
];

export const CAKE_FILLINGS: CakeOption[] = [
  { id: "fi-ganache", labelFr: "Ganache Chocolat Fondante", labelEn: "Molten Chocolate Ganache", priceFcfa: 0 },
  { id: "fi-creme-beurre", labelFr: "Crème au Beurre Vanille", labelEn: "Vanilla Buttercream", priceFcfa: 0 },
  { id: "fi-patissiere", labelFr: "Crème Pâtissière", labelEn: "Crème Pâtissière", priceFcfa: 0 },
  { id: "fi-caramel", labelFr: "Caramel Beurre Salé", labelEn: "Salted Butter Caramel", priceFcfa: 2000 },
  { id: "fi-fruit", labelFr: "Fruits Frais de Saison", labelEn: "Fresh Seasonal Fruit", priceFcfa: 2500 },
  { id: "fi-pistache", labelFr: "Pistache", labelEn: "Pistachio", priceFcfa: 3000 },
];

export const CAKE_FINISHES: CakeOption[] = [
  { id: "fn-fondant", labelFr: "Fondant Lisse & Dorure", labelEn: "Smooth Fondant & Gold Leaf", priceFcfa: 4000 },
  { id: "fn-buttercream", labelFr: "Crème au Beurre Pipée", labelEn: "Piped Buttercream", priceFcfa: 1500 },
  { id: "fn-chantilly", labelFr: "Chantilly & Fleurs Fraîches", labelEn: "Chantilly & Fresh Flowers", priceFcfa: 2500 },
  { id: "fn-ganache-miroir", labelFr: "Ganache Miroir", labelEn: "Mirror Glaze", priceFcfa: 3500 },
  { id: "fn-naked", labelFr: "Naked Cake", labelEn: "Naked Cake", priceFcfa: 0 },
];

export const INSCRIPTION_FEE_FCFA = 0;
/** Placeholder local delivery fee — confirm with owner. */
export const CAKE_DELIVERY_FEE_FCFA = 3000;
export const ORDER_DELIVERY_FEE_FCFA = 2000;
export const INSCRIPTION_MAX_CHARS = 60;
