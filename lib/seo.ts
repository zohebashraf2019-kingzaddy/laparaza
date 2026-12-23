import type { Metadata } from "next";
import { getMessages, type Locale, type Messages } from "./i18n";
import { business } from "@/data/business";
import { menu, categories } from "@/data/menu";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");
export const isLive = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const paths = ["", "menu", "drinks", "story", "catering", "gallery", "reviews", "contact", "order", "privacy", "accessibility"] as const;
export const urlFor = (l: Locale, p: string) => `${siteUrl}/${l}${p ? `/${p}` : ""}`;

export function pageMeta(locale: Locale, key: keyof Messages["meta"]): Metadata {
  const [title, description] = getMessages(locale).meta[key];
  const p = key === "home" ? "" : key;
  return {
    title, description,
    alternates: {
      canonical: urlFor(locale, p),
      languages: { en: urlFor("en", p), es: urlFor("es", p), "x-default": urlFor("en", p) },
    },
    openGraph: {
      title, description, url: urlFor(locale, p), siteName: business.name, type: "website",
      locale: locale === "en" ? "en_US" : "es_US",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hh = (n: number) => `${String(n).padStart(2, "0")}:00`;

export const restaurantLd = (l: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: business.name,
  url: urlFor(l, ""),
  image: `${siteUrl}/images/og.jpg`,
  logo: `${siteUrl}/branding/logo-primary.png`,
  telephone: "+1-775-786-6359",
  priceRange: "$20–$30",
  servesCuisine: ["Mexican", "American", "Breakfast"],
  foundingDate: String(business.established),
  address: {
    "@type": "PostalAddress", streetAddress: business.street, addressLocality: business.city,
    addressRegion: business.region, postalCode: business.postalCode, addressCountry: "US",
  },
  openingHoursSpecification: Object.entries(business.hours).flatMap(([d, h]) =>
    h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: dayNames[+d], opens: hh(h[0]), closes: hh(h[1]) }] : []),
  hasMenu: urlFor(l, "menu"),
  sameAs: [business.links.instagram, business.links.facebook, business.links.yelp],
});

export const menuLd = (l: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Menu",
  inLanguage: l,
  url: urlFor(l, "menu"),
  hasMenuSection: categories.map((c) => ({
    "@type": "MenuSection", name: c.name[l],
    hasMenuItem: menu.filter((m) => m.category === c.id && m.available).map((m) => ({
      "@type": "MenuItem", name: m.name[l], ...(m.description && { description: m.description[l] }),
      offers: { "@type": "Offer", price: m.price.toFixed(2), priceCurrency: "USD" },
    })),
  })),
});
