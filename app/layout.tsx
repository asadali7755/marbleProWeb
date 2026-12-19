import type { Metadata } from "next";
import { Fraunces, Inter, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Providers from "@/components/marble/Providers";
import DeferredGTM from "@/components/marble/DeferredGTM";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/components/marble/constants";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  // "optional" instead of "swap": the hero H1 reflowed when Fraunces
  // arrived late on mobile (PageSpeed CLS 0.187). Preloaded, so it is
  // normally ready in time; otherwise the fallback stays and nothing jumps.
  display: "optional",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  // Small labels only: don't preload, so the LCP heading/text fonts download first.
  preload: false,
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  // Small labels only: don't preload, so the LCP heading/text fonts download first.
  preload: false,
});

const SITE_URL = 'https://www.marblepro.ae';
const OG_IMAGE = '/raw/twittercard.jpg'; // 1200×630 social card in /public/raw/

export const metadata: Metadata = {
  // metadataBase is REQUIRED — without it, Next.js cannot build absolute
  // URLs for canonical tags, OG images, or Twitter cards.
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'Marble Polishing Dubai | Floor Restoration UAE | MarblePro',
    // Individual pages supply their own full title — no template suffix needed.
    template: '%s',
  },
  description:
    "MarblePro — marble polishing company in Dubai. Expert floor polishing, Italian crystallization, terrazzo & granite restoration across all 7 UAE emirates. Free quote · 054 556 77 99.",

  // Explicit robots directives — tells Google to fully index & follow links.
  // Individual pages (e.g. not-found) can override this with noindex.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Open Graph — shown when pages are shared on social / WhatsApp / messaging apps.
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: SITE_URL,
    siteName: 'MarblePro UAE',
    title: 'Marble Polishing Company in Dubai | MarblePro UAE',
    description:
      'MarblePro is a marble polishing company in Dubai: marble polishing, crystallization and floor restoration, plus terrazzo, granite and quartz polishing across all 7 emirates.',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'MarblePro — Marble Polishing Company in Dubai UAE',
      },
    ],
  },

  // Twitter / X card
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE],
  },

  // ChatGPT Business Hub (Businesses in ChatGPT) website ownership verification.
  other: {
    'business-profile-verification': 'iuwnk5hZubKuCVc8eK5sotMmhGn-GB05JboEBOfrTxY',
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  // Service schema on other pages points here as its provider.
  "@id": "https://www.marblepro.ae/#business",
  "name": "MarblePro UAE",
  "description": "Marble polishing company in Dubai offering affordable marble floor polishing across the UAE. Italian marble polishing and crystallization, emergency residential marble floor restoration, premium marble countertop polishing, terrazzo floor polishing, commercial granite polishing.",
  "url": "https://www.marblepro.ae",
  "telephone": "+971545567799",
  "email": "marbleprodxb@gmail.com",
  "priceRange": "From AED 40 per m²",
  "image": "https://www.marblepro.ae/raw/twittercard.jpg",
  "hasMap": "https://maps.google.com/?cid=9770771076887647238",
  "sameAs": [
    "https://maps.google.com/?cid=9770771076887647238"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": GOOGLE_RATING,
    "reviewCount": String(GOOGLE_REVIEW_COUNT),
    "bestRating": "5",
    "worstRating": "1"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Industrial Area",
    "addressLocality": "Muwaileh Commercial",
    "addressRegion": "Sharjah",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.3095562",
    "longitude": "55.459874"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  },
  "areaServed": [
    "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Umm Al Quwain", "Fujairah"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Floor Polishing Services UAE",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Marble Polishing Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Italian Marble Polishing and Crystallization Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Premium Marble Countertop Polishing Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Terrazzo Floor Polishing Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Commercial Granite Polishing Services Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Yellow Stain Removal" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Deep Scratch Removal and Marble Crack Filling Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corian Countertop Polishing and Scratch Repair Dubai" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Quartz Polishing and Stain Protection Abu Dhabi" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Emergency Residential Marble Floor Restoration Dubai" } }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body data-theme="default">
        <DeferredGTM />
        {/* Metricool web analytics. lazyOnload: loads after the page is idle so it does not slow it down. */}
        <Script
          id="metricool-tracker"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"b78f879653a4d0c7d6034b29f5d911b0"})});`,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
