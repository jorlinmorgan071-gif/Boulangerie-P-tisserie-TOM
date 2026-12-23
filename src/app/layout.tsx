import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { VERIFIED } from "@/data/catalog";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boulangerie-patisserie-tom.example"), // replace with real domain at launch
  title: {
    default: "Boulangerie Pâtisserie TOM — Artisan 24h/24 à Baconi Razel, Bamako",
    template: "%s | Boulangerie Pâtisserie TOM",
  },
  description:
    "Pains au levain, viennoiseries au beurre, pâtisseries fines et gâteaux sur-mesure — commandez en ligne, 24h/24 et 7j/7, à Baconi Razel, Bamako. 5,0★ sur Google. Livraison et retrait.",
  keywords: [
    "boulangerie Bamako",
    "pâtisserie Bamako",
    "Baconi Razel",
    "gâteau anniversaire Bamako",
    "commander pain Bamako",
    "Boulangerie Pâtisserie TOM",
  ],
  openGraph: {
    title: "Boulangerie Pâtisserie TOM — Ouvert 24h/24 • 7j/7",
    description:
      "Artisan boulangerie & pâtisserie à Baconi Razel, Bamako. Note 5,0★ (18 avis Google). Commander en ligne ou via WhatsApp +223 84 64 64 04.",
    locale: "fr_ML",
    type: "website",
    images: [{ url: "/images/hero-cake.jpg", width: 800, height: 800 }],
  },
  alternates: {
    canonical: "/",
    languages: { fr: "/", en: "/?lang=en" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0a08",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: VERIFIED.name,
  telephone: VERIFIED.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Baconi Razel",
    addressLocality: "Bamako",
    addressCountry: "ML",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: VERIFIED.rating,
    reviewCount: VERIFIED.reviewCount,
  },
  priceRange: "XOF",
  servesCuisine: "Bakery, Patisserie",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
