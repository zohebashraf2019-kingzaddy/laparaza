import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { paths, urlFor } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) => locales.map((l) => ({
    url: urlFor(l, p),
    alternates: { languages: { en: urlFor("en", p), es: urlFor("es", p) } },
    priority: p === "" ? 1 : p === "menu" ? 0.9 : 0.6,
  })));
}
