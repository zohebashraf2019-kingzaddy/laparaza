"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

export default function NotFound() {
  const locale = usePathname().startsWith("/es") ? "es" : "en";
  const t = locale === "es" ? es : en;
  return (
    <div className="bg-wall text-cream">
      <div className="wrap py-24 md:py-36">
        <h1 className="h-xl max-w-[14ch]">{t.notFound.title}</h1><p className="mt-5 text-xl">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href={`/${locale}/menu`} className="btn btn-rosa">{t.hero.menu}</Link><Link href={`/${locale}`} className="btn btn-line">{t.notFound.home}</Link></div>
      </div>
    </div>
  );
}
