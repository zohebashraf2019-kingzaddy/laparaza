"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Printer, Search, Share2, X } from "lucide-react";
import { categories, menu, money, type CategoryId } from "@/data/menu";
import { fill, type Locale, type Messages } from "@/lib/i18n";
import { AddButton } from "./MyList";

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function MenuBrowser({ locale, t }: { locale: Locale; t: Messages["menuPage"] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [copied, setCopied] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      if (categories.some((c) => c.id === h)) { setCat(h as CategoryId); setQ(""); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    const box = chips.current, el = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (box && el) box.scrollTo({ left: el.offsetLeft - 24 });
  }, [cat]);

  const pick = (c: CategoryId | "all") => {
    setCat(c); setQ("");
    history.replaceState(null, "", c === "all" ? location.pathname : `#${c}`);
    const y = top.current!.getBoundingClientRect().top;
    if (y < 0) scrollTo({ top: scrollY + y - 76 });
  };

  const words = plain(q).split(/\s+/).filter(Boolean);
  const shown = useMemo(() => menu.filter((m) => {
    if (words.length) {
      const c = categories.find((x) => x.id === m.category)!;
      const hay = plain([m.name.en, m.name.es, m.description?.en, m.description?.es, c.name.en, c.name.es].join(" "));
      return words.every((w) => hay.includes(w));
    }
    return cat === "all" || m.category === cat;
  }), [q, cat]); // eslint-disable-line react-hooks/exhaustive-deps

  const share = async () => {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    } catch {}
  };
  const print = () => { setQ(""); setCat("all"); setTimeout(() => window.print(), 80); };

  return (
    <div ref={top} className="on-light print-menu">
      <div className="no-print sticky top-[4.75rem] z-20 border-b-2 border-espresso bg-cream">
        <div className="wrap pt-3 pb-3">
          <div className="flex items-center gap-2">
            <label className="relative block grow">
              <span className="sr-only">{t.search}</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-walnut" aria-hidden="true" />
              <input type="text" inputMode="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className="field !px-11 placeholder:text-walnut" />
              {q && <button type="button" onClick={() => setQ("")} aria-label={t.clear} className="absolute top-0 right-0 grid h-full w-12 place-items-center"><X className="size-5" /></button>}
            </label>
            <button type="button" onClick={print} aria-label={t.print} title={t.print} className="hidden size-12 shrink-0 place-items-center border-2 border-espresso hover:bg-ivory sm:grid"><Printer className="size-5" /></button>
            <button type="button" onClick={share} aria-label={copied ? t.copied : t.share} title={t.share} className="grid size-12 shrink-0 place-items-center border-2 border-espresso hover:bg-ivory"><Share2 className="size-5" /></button>
          </div>
          <div ref={chips} role="group" aria-label={t.categories} className="noscroll relative -mx-4 mt-2.5 flex gap-1 overflow-x-auto px-4 lg:flex-wrap">
            {[{ id: "all" as const, name: { en: t.all, es: t.all } }, ...categories].map((c) => {
              const on = !q && cat === c.id;
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => pick(c.id)}
                  className={`min-h-11 shrink-0 px-3.5 text-[1.0625rem] font-bold whitespace-nowrap ${on ? "bg-espresso text-cream" : "hover:bg-ivory"}`}>{c.name[locale]}</button>
              );
            })}
          </div>
        </div>
      </div>
      <p role="status" className="sr-only">{copied ? t.copied : shown.length === 1 ? t.result1 : fill(t.results, { n: shown.length })}</p>

      <div className="wrap py-10 md:py-14">
        {!shown.length && <p className="py-16 text-center text-2xl">{q ? fill(t.none, { q }) : t.noneNoQuery}</p>}
        {categories.map((c) => {
          const items = shown.filter((m) => m.category === c.id);
          if (!items.length) return null;
          return (
            <section key={c.id} aria-labelledby={`h-${c.id}`} className="mb-14 last:mb-0">
              <div className="border-b-[3px] border-espresso pb-3">
                <h2 id={`h-${c.id}`} className="h-lg !text-[clamp(1.9rem,3.6vw,2.9rem)]">{c.name[locale]}</h2>
                {c.note && <p className="mt-2 max-w-[68ch] text-walnut">{c.note[locale]}</p>}
              </div>
              <ul className="print-cols grid gap-x-14 md:grid-cols-2">
                {items.map((m) => (
                  <li key={m.id} id={m.id} className="flex gap-4 border-b border-gold py-5">
                    {m.image && <Image src={m.image} alt="" width={112} height={112} sizes="112px" className="no-print size-24 shrink-0 object-cover sm:size-28" />}
                    <div className="flex min-w-0 grow flex-col">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[1.3rem]">{m.name[locale]}</h3>
                        <span className="text-xl font-bold text-terracotta tabular-nums">{money(m.price)}</span>
                      </div>
                      <div className="mt-1 flex grow items-start justify-between gap-4">
                        <div className="max-w-[52ch] leading-snug">
                          {m.description && <p>{m.description[locale]}</p>}
                          {m.weekendOnly && c.id !== "weekend" ? <p className="mt-1 font-bold text-rosa">{t.weekendOnly}</p> : null}
                          {!m.available && <p className="mt-1 font-bold text-rosa">{t.soldOut}</p>}
                        </div>
                        {m.available && <AddButton id={m.id} />}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
