import { notFound } from "next/navigation";
import { getMessages, isLocale } from "./i18n";

export type PageProps = { params: Promise<{ locale: string }> };
export async function load(params: PageProps["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: getMessages(locale) };
}
