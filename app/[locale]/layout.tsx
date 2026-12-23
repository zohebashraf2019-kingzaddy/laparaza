import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { getMessages, isLocale, locales } from "@/lib/i18n";
import { isLive, restaurantLd, siteUrl } from "@/lib/seo";
import { announcements } from "@/data/business";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/sections";
import { ListProvider } from "@/components/MyList";

const texturina = localFont({ src: "../../fonts/texturina.woff2", variable: "--font-texturina", weight: "100 900", display: "swap" });
const alegreya = localFont({
  variable: "--font-alegreya", display: "swap",
  src: [
    { path: "../../fonts/alegreya-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/alegreya-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../fonts/alegreya-sans-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = { metadataBase: new URL(siteUrl), robots: isLive ? undefined : { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#241c16" };
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);
  const banner = announcements.holidayBanner;
  return (
    <html lang={locale} className={`${texturina.variable} ${alegreya.variable}`} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd(locale)) }} />
        <a href="#main" className="btn btn-rosa !fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">{t.skip}</a>
        <ListProvider t={t} locale={locale}>
          {banner.enabled && <p className="bg-naranja px-4 py-2 text-center font-bold">{banner[locale]}</p>}
          <Header locale={locale} t={t} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer locale={locale} t={t} />
          <MobileBar locale={locale} t={t} />
        </ListProvider>
      </body>
    </html>
  );
}
