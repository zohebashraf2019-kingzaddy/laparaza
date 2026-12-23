import en from "@/messages/en.json";
import es from "@/messages/es.json";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export type Messages = typeof en;
const all: Record<Locale, Messages> = { en, es };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const getMessages = (l: Locale) => all[l];
export const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
export const navPaths = ["", "story", "menu", "drinks", "catering", "gallery", "reviews", "contact"] as const;
