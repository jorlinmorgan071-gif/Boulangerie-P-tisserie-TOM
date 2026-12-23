/**
 * French-first bilingual dictionary (FR default — natural for the French market).
 * EN is the secondary toggle language. Every user-facing string passes
 * through here so the FR/EN pill stays a one-file concern.
 */

export const dict = {
  fr: {
    /* Nav */
    navMenu: "Carte",
    navCake: "Gâteau Sur-Mesure",
    navStory: "Notre Maison",
    navReviews: "Avis",
    navContact: "Nous Trouver",
    navOrder: "Commander",
    langLabel: "FR",

    /* Hero */
    heroEyebrow: "Artisan Boulangerie • Beaucausière",
    heroTitle1: "L'artisanat",
    heroTitleGold: "doré",
    heroTitle2: "du four, jour et nuit.",
    heroSubtitle:
      "Pains au levain, viennoiseries au beurre et pâtisseries fines — façonnés à la main à la Beaucausière, cuits devant vous, 24h/24 et 7j/7.",
    heroCtaOrder: "Commander",
    heroCtaCake: "Gâteau Sur-Mesure",
    heroBadgeRating: "sur 18 avis Google",
    heroBadgeOpen: "Ouvert 24h/24 • 7j/7",
    heroBadgeLocation: "4 av. de la Beaucausière",
    heroScroll: "Découvrir la carte",
    heroFreshNight: "Fournée de nuit",
    heroFreshNightDesc: "Le four ne s'éteint jamais — pain chaud à toute heure.",
    heroStars: "Étoiles Google",

    /* Showcase slideshow */
    showcaseEyebrow: "La Vitrine",
    showcaseTitle: "Nos créations signature, en lumière",
    showcaseSubtitle:
      "Un défilement lent et volontaire — chaque pièce mérite d'être contemplée. Glissez, cliquez ou laissez-vous guider.",
    showcaseSlideLabel: "Diapositive",
    showcaseSlideOf: "sur",
    showcaseDotsLabel: "Choisir une création",
    showcaseGoTo: "Aller à la création",
    showcasePrev: "Création précédente",
    showcaseNext: "Création suivante",

    /* Menu */
    menuEyebrow: "La Carte",
    menuTitle: "Nos créations du four",
    menuSubtitle:
      "Sélectionnez une famille de produits. Prix en FCFA (XOF), disponibilité 24h/24 sur la plupart des articles.",
    menuFilterAll: "Tout",
    menuSignature: "Signature",
    menuSignatureDesc: "Les incontournables de la maison",
    menuAddToCart: "Ajouter",
    menuQuickView: "Aperçu",
    menuDetails: "Détails",
    menuIngredients: "Ingrédients & points forts",
    menuAllergens: "Allergènes",
    menuAllergensNone: "Aucun allergène majeur déclaré",
    menuOnOrder: "Sur commande — prévoir 48h",
    menuAlways: "Disponible 24/7",
    menuCountSuffix: "articles",

    /* Cake builder */
    cakeEyebrow: "Atelier Sur-Mesure",
    cakeTitle: "Composez votre gâteau de célébration",
    cakeSubtitle:
      "Occasion, parfums, finition, inscription et retrait — un estimateur live en FCFA vous suit à chaque étape.",
    cakeStep: "Étape",
    cakeStep1Title: "Occasion & convives",
    cakeStep2Title: "Parfum de la génoise",
    cakeStep3Title: "Garniture & finition",
    cakeStep4Title: "Inscription personnalisée",
    cakeStep5Title: "Retrait / Livraison & horaire",
    cakeStep6Title: "Référence d'inspiration",
    cakeOccasion: "Quelle occasion célébrons-nous ?",
    cakeSize: "Combien de convives ?",
    cakeFlavor: "Parfum de la génoise",
    cakeFilling: "Garniture",
    cakeFinish: "Finition & glaçage",
    cakeInscription: "Inscription à la main",
    cakeInscriptionPlaceholder: "Ex. : Joyeux Anniversaire Aminata !",
    cakeInscriptionCount: "caractères restants",
    cakeFulfilment: "Retrait ou livraison ?",
    cakePickup: "Retrait — 4 av. de la Beaucausière",
    cakeDelivery: "Livraison — à domicile",
    cakeDate: "Date souhaitée",
    cakeTime: "Heure souhaitée (24h/24)",
    cake247Note: "Précisez l'heure qui vous convient — le four tourne 24h/24.",
    cakeInspiration: "Votre inspiration (description)",
    cakeInspirationPlaceholder:
      "Décrivez le style souhaité, ou partagez une photo via WhatsApp après l'envoi.",
    cakeEstimate: "Estimation live",
    cakeEstimateNote:
      "Estimation indicative en FCFA — confirmation finale par WhatsApp ou téléphone.",
    cakeSubmit: "Envoyer la demande",
    cakeWhatsapp: "Commander via WhatsApp",
    cakeNext: "Continuer",
    cakeBack: "Retour",
    cakeAdded: "Demande gâteau ajoutée au panier",
    cakeDeliveryFee: "Livraison locale",

    /* Cart */
    cartTitle: "Votre commande",
    cartEmpty: "Votre panier est vide",
    cartEmptyDesc: "Parcourez la carte ou composez un gâteau sur-mesure.",
    cartBrowse: "Voir la carte",
    cartSubtotal: "Sous-total",
    cartDelivery: "Livraison",
    cartDeliveryFree: "Retrait (gratuit)",
    cartTotal: "Total",
    cartCheckout: "Passer commande",
    cartContinue: "Continuer mes achats",
    cartRemove: "Retirer",
    cartDemoNotice:
      "Démo de commande — aucun paiement en ligne pour l'instant. Le paiement (Orange Money, Wave, carte) sera activé à la connexion de la passerelle.",
    cartFulfilment: "Mode de réception",
    cartPickup: "Retrait à la boulangerie",
    cartDeliveryOpt: "Livraison à domicile",
    cartName: "Nom complet",
    cartNamePlaceholder: "Ex. : Aïcha Traoré",
    cartPhone: "Téléphone",
    cartPhonePlaceholder: "Ex. : 76 00 00 00",
    cartPhoneRequired: "Numéro de téléphone requis (10 chiffres min.)",
    cartNote: "Note pour la boulangerie",
    cartNotePlaceholder: "Instructions de livraison, heure exacte, allergies…",
    cartConfirm: "Confirmer la commande",
    cartSubmitting: "Envoi en cours…",

    /* Confirmation */
    confirmTitle: "Commande enregistrée",
    confirmRef: "Référence",
    confirmRefCopy: "Copier",
    confirmRefCopied: "Copié !",
    confirmDesc:
      "Votre commande a été enregistrée en mode démo. Envoyez-la au comptoir via WhatsApp pour confirmation immédiate — le paiement Orange Money / Wave / carte arrive à l'étape suivante.",
    confirmWhatsapp: "Commander via WhatsApp (+33 7 84 96 22 08)",
    confirmCall: "Appeler la boulangerie",
    confirmNew: "Passer une nouvelle commande",
    confirmStatus: "Statut",

    /* Story */
    storyEyebrow: "Notre Maison",
    storyTitle: "Paris et la Beaucausière, un même geste",
    storyP1:
      "À la Beaucausière, nos artisans travaillent le feuilletage, le levain et la crème avec la rigueur des grandes maisons parisiennes — et la chaleur d'un atelier de quartier.",
    storyP2:
      "Ouvert 24h/24, le four chauffe en continu : la baguette de 6h du matin comme l'éclair de minuit sortent à la minute près.",
    storyStat1: "Ouvert",
    storyStat1Value: "24h/24",
    storyStat2: "Note Google",
    storyStat2Value: "5,0/5",
    storyStat3: "Avis vérifiés",
    storyStat3Value: "18",
    storyCta: "Commander une fournée",
    storyImgAlt: "Artisan boulanger pétrissant la pâte dans l'atelier",
    storyImgAlt2: "Viennoiseries dorées à la sortie du four",

    /* Reviews */
    reviewsEyebrow: "Avis Clients",
    reviewsTitle: "18 avis vérifiés, une note parfaite",
    reviewsSubtitle:
      "Ce que les clients disent de Boulangerie Pâtisserie TOM sur Google.",
    reviewsVerified: "Avis Google vérifié",
    reviewsSeeAll: "Voir les avis sur Google",
    reviewsMarqueeLabel: "Ils nous ont fait confiance",

    /* Location */
    locationEyebrow: "Nous Trouver",
    locationTitle: "4 av. de la Beaucausière",
    locationOpen: "Ouvert 24h/24 • 7j/7",
    locationOpenDesc:
      "Pain chaud et pâtisseries à toute heure — même la nuit, même le dimanche.",
    locationDirections: "Itinéraire Google Maps",
    locationCall: "Appeler +33 7 84 96 22 08",
    locationWhatsapp: "WhatsApp conciergerie",
    locationWhatsappDesc:
      "Gâteaux de célébration, traiteurs en gros et commandes de nuit — réponse rapide.",
    locationEmail: "Email",
    locationEmailDesc: "Commandes et demandes de devis — réponse sous 24 h.",
    locationAddressLabel: "Adresse",
    locationHoursLabel: "Horaires",
    locationPhoneLabel: "Téléphone / Commandes",
    locationImgAlt: "Boulangerie artisanale — ambiance chaleureuse",
  },

  en: {
    /* Nav */
    navMenu: "Menu",
    navCake: "Custom Cake",
    navStory: "Our House",
    navReviews: "Reviews",
    navContact: "Find Us",
    navOrder: "Order Now",
    langLabel: "EN",

    /* Hero */
    heroEyebrow: "Artisan Bakery • Beaucausière",
    heroTitle1: "The golden",
    heroTitleGold: "craft",
    heroTitle2: "of the oven, day and night.",
    heroSubtitle:
      "Levain breads, all-butter viennoiseries and fine pâtisserie — hand-shaped at Beaucausière, baked in front of you, 24/7.",
    heroCtaOrder: "Order Now",
    heroCtaCake: "Custom Cake",
    heroBadgeRating: "from 18 Google reviews",
    heroBadgeOpen: "Open 24/7",
    heroBadgeLocation: "4 av. de la Beaucausière",
    heroScroll: "Explore the menu",
    heroFreshNight: "Night bake",
    heroFreshNightDesc: "The oven never sleeps — warm bread at any hour.",
    heroStars: "Google stars",

    /* Showcase slideshow */
    showcaseEyebrow: "The Showcase",
    showcaseTitle: "Our signature creations, in the spotlight",
    showcaseSubtitle:
      "A slow, deliberate pace — every piece deserves to be savoured. Swipe, click, or simply let it glide.",
    showcaseSlideLabel: "Slide",
    showcaseSlideOf: "of",
    showcaseDotsLabel: "Choose a creation",
    showcaseGoTo: "Go to creation",
    showcasePrev: "Previous creation",
    showcaseNext: "Next creation",

    /* Menu */
    menuEyebrow: "The Menu",
    menuTitle: "Creations from the oven",
    menuSubtitle:
      "Pick a family of products. Prices in FCFA (XOF), most items available 24/7.",
    menuFilterAll: "All",
    menuSignature: "Signature",
    menuSignatureDesc: "The house essentials",
    menuAddToCart: "Add",
    menuQuickView: "Quick view",
    menuDetails: "Details",
    menuIngredients: "Ingredients & highlights",
    menuAllergens: "Allergens",
    menuAllergensNone: "No major allergens declared",
    menuOnOrder: "Made to order — allow 48h",
    menuAlways: "Available 24/7",
    menuCountSuffix: "items",

    /* Cake builder */
    cakeEyebrow: "Bespoke Atelier",
    cakeTitle: "Compose your celebration cake",
    cakeSubtitle:
      "Occasion, flavours, finish, inscription and pickup — a live FCFA estimator follows every step.",
    cakeStep: "Step",
    cakeStep1Title: "Occasion & servings",
    cakeStep2Title: "Sponge flavour",
    cakeStep3Title: "Filling & finish",
    cakeStep4Title: "Custom inscription",
    cakeStep5Title: "Pickup / Delivery & time",
    cakeStep6Title: "Inspiration reference",
    cakeOccasion: "What are we celebrating?",
    cakeSize: "How many guests?",
    cakeFlavor: "Sponge flavour",
    cakeFilling: "Filling",
    cakeFinish: "Frosting & finish",
    cakeInscription: "Hand-piped inscription",
    cakeInscriptionPlaceholder: "E.g.: Happy Birthday Aminata!",
    cakeInscriptionCount: "characters left",
    cakeFulfilment: "Pickup or delivery?",
    cakePickup: "Pickup — 4 av. de la Beaucausière",
    cakeDelivery: "Delivery — to your door",
    cakeDate: "Preferred date",
    cakeTime: "Preferred time (24/7)",
    cake247Note: "Pick any hour that suits you — the oven runs 24/7.",
    cakeInspiration: "Your inspiration (description)",
    cakeInspirationPlaceholder:
      "Describe the style you want, or share a photo via WhatsApp after sending.",
    cakeEstimate: "Live estimate",
    cakeEstimateNote:
      "Indicative FCFA estimate — final confirmation via WhatsApp or phone.",
    cakeSubmit: "Send request",
    cakeWhatsapp: "Order via WhatsApp",
    cakeNext: "Continue",
    cakeBack: "Back",
    cakeAdded: "Custom cake request added to cart",
    cakeDeliveryFee: "Local delivery",

    /* Cart */
    cartTitle: "Your order",
    cartEmpty: "Your cart is empty",
    cartEmptyDesc: "Browse the menu or compose a custom cake.",
    cartBrowse: "View the menu",
    cartSubtotal: "Subtotal",
    cartDelivery: "Delivery",
    cartDeliveryFree: "Pickup (free)",
    cartTotal: "Total",
    cartCheckout: "Checkout",
    cartContinue: "Continue shopping",
    cartRemove: "Remove",
    cartDemoNotice:
      "Checkout demo — no online payment yet. Payment (Orange Money, Wave, card) activates once the gateway is connected.",
    cartFulfilment: "Fulfilment",
    cartPickup: "Pickup at the bakery",
    cartDeliveryOpt: "Home delivery",
    cartName: "Full name",
    cartNamePlaceholder: "E.g.: Aïcha Traoré",
    cartPhone: "Phone",
    cartPhonePlaceholder: "E.g.: 76 00 00 00",
    cartPhoneRequired: "Phone number required (10 digits min.)",
    cartNote: "Note for the bakery",
    cartNotePlaceholder: "Delivery instructions, exact time, allergies…",
    cartConfirm: "Confirm order",
    cartSubmitting: "Sending…",

    /* Confirmation */
    confirmTitle: "Order received",
    confirmRef: "Reference",
    confirmRefCopy: "Copy",
    confirmRefCopied: "Copied!",
    confirmDesc:
      "Your order was recorded in demo mode. Send it to the counter via WhatsApp for immediate confirmation — Orange Money / Wave / card payment comes at the next step.",
    confirmWhatsapp: "Order via WhatsApp (+33 7 84 96 22 08)",
    confirmCall: "Call the bakery",
    confirmNew: "Place a new order",
    confirmStatus: "Status",

    /* Story */
    storyEyebrow: "Our House",
    storyTitle: "Paris and Beaucausière, the same gesture",
    storyP1:
      "At Beaucausière, our artisans work laminated dough, leaven and cream with the discipline of the great Parisian houses — and the warmth of a neighborhood workshop.",
    storyP2:
      "Open 24/7, the oven heats continuously: the 6am baguette and the midnight éclair leave at exactly the right minute.",
    storyStat1: "Open",
    storyStat1Value: "24/7",
    storyStat2: "Google rating",
    storyStat2Value: "5.0/5",
    storyStat3: "Verified reviews",
    storyStat3Value: "18",
    storyCta: "Order a batch",
    storyImgAlt: "Artisan baker kneading dough in the workshop",
    storyImgAlt2: "Golden viennoiseries fresh from the oven",

    /* Reviews */
    reviewsEyebrow: "Client Reviews",
    reviewsTitle: "18 verified reviews, a perfect score",
    reviewsSubtitle:
      "What customers say about Boulangerie Pâtisserie TOM on Google.",
    reviewsVerified: "Verified Google review",
    reviewsSeeAll: "See reviews on Google",
    reviewsMarqueeLabel: "They trusted us",

    /* Location */
    locationEyebrow: "Find Us",
    locationTitle: "4 av. de la Beaucausière",
    locationOpen: "Open 24/7",
    locationOpenDesc:
      "Warm bread and pastries at any hour — even at night, even on Sunday.",
    locationDirections: "Google Maps directions",
    locationCall: "Call +33 7 84 96 22 08",
    locationWhatsapp: "WhatsApp concierge",
    locationWhatsappDesc:
      "Celebration cakes, bulk catering and late-night orders — fast replies.",
    locationEmail: "Email",
    locationEmailDesc: "Orders and quote requests — reply within 24h.",
    locationAddressLabel: "Address",
    locationHoursLabel: "Hours",
    locationPhoneLabel: "Phone / Orders",
    locationImgAlt: "Artisan bakery — warm atmosphere",
  },
} as const;

export type Lang = "fr" | "en";
export type DictKey = keyof typeof dict.fr;

export function translate(lang: Lang, key: DictKey): string {
  return dict[lang][key];
}
