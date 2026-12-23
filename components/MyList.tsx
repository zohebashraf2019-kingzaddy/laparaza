"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ClipboardList, Minus, Phone, Plus, Share2, X } from "lucide-react";
import { fill, type Locale, type Messages } from "@/lib/i18n";
import { menu, money } from "@/data/menu";
import { business } from "@/data/business";

type Items = Record<string, number>;
const Ctx = createContext<{ items: Items; change: (id: string, by: number) => void; t: Messages; locale: Locale } | null>(null);
const useList = () => useContext(Ctx)!;

export function ListProvider({ children, t, locale }: { children: React.ReactNode; t: Messages; locale: Locale }) {
  const [items, setItems] = useState<Items>({});
  const loaded = useRef(false);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("laparada-list") ?? "{}") as Items;
      setItems(Object.fromEntries(Object.entries(raw).filter(([id, n]) => menu.some((m) => m.id === id && m.available) && Number.isInteger(n) && n > 0)));
    } catch {}
    loaded.current = true;
  }, []);
  const save = useCallback((next: Items) => {
    setItems(next);
    try { localStorage.setItem("laparada-list", JSON.stringify(next)); } catch {}
  }, []);
  const change = useCallback((id: string, by: number) => {
    if (!loaded.current) return;
    const next = { ...items };
    const n = Math.min(50, (next[id] ?? 0) + by);
    if (n > 0) next[id] = n; else delete next[id];
    save(next);
  }, [items, save]);
  const value = useMemo(() => ({ items, change, t, locale }), [items, change, t, locale]);
  return <Ctx.Provider value={value}>{children}<ListPanel onClear={() => save({})} /></Ctx.Provider>;
}

export function AddButton({ id, dark }: { id: string; dark?: boolean }) {
  const { items, change, t, locale } = useList();
  const dish = menu.find((m) => m.id === id)!.name[locale];
  const n = items[id] ?? 0;
  const round = `grid size-11 shrink-0 place-items-center rounded-full border-2 ${dark ? "border-cream/70 hover:bg-cream hover:text-espresso" : "border-walnut hover:bg-walnut hover:text-ivory"}`;
  return (
    <span className="no-print inline-flex items-center gap-1.5">
      {n > 0 && <>
        <button type="button" onClick={() => change(id, -1)} aria-label={fill(t.menuPage.remove, { dish })} className={round}><Minus className="size-5" /></button>
        <span className="min-w-6 text-center font-bold tabular-nums" aria-live="polite">{n}</span>
      </>}
      <button type="button" onClick={() => change(id, 1)} aria-label={fill(t.menuPage.add, { dish })} className={round}><Plus className="size-5" /></button>
    </span>
  );
}

function ListPanel({ onClear }: { onClear: () => void }) {
  const { items, t, locale } = useList();
  const dlg = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const path = usePathname();
  useEffect(() => dlg.current?.close(), [path]);

  const rows = menu.filter((m) => items[m.id]);
  const count = rows.reduce((s, m) => s + items[m.id], 0);
  const total = rows.reduce((s, m) => s + items[m.id] * m.price, 0);
  useEffect(() => { if (!count) dlg.current?.close(); }, [count]);
  const countText = count === 1 ? t.list.count1 : fill(t.list.count, { n: count });

  const share = async () => {
    const text = `${business.name}\n${rows.map((m) => `${items[m.id]} x ${m.name[locale]} ${money(m.price)}`).join("\n")}\n${t.list.total}: ${money(total)}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    } catch {}
  };

  return (
    <>
      {count > 0 && !/\/(catering|contact)$/.test(path) && (
        <button type="button" onClick={() => dlg.current?.showModal()}
          className="no-print fixed right-4 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] z-30 flex min-h-12 items-center gap-2.5 bg-agave px-5 font-bold text-ivory shadow-lg hover:bg-[#175f51] md:bottom-6">
          <ClipboardList className="size-5" aria-hidden="true" /><span className="sr-only">{t.list.open}: </span>{countText}, {money(total)}
        </button>
      )}
      <dialog ref={dlg} aria-label={t.list.title} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        className="on-light m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-y-auto bg-cream text-espresso backdrop:bg-black/60 md:mt-0 md:ml-auto md:h-dvh md:max-h-none md:max-w-md">
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <h2 className="h-md">{t.list.title}</h2>
            <button type="button" onClick={() => dlg.current?.close()} aria-label={t.list.close} className="-mr-2 grid size-12 place-items-center"><X className="size-7" /></button>
          </div>
          <ul className="mt-3 border-t-2 border-espresso">
            {rows.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-4 border-b border-walnut/40 py-3">
                <span className="leading-tight"><strong>{m.name[locale]}</strong><br /><span className="tabular-nums">{money(m.price * items[m.id])}</span></span>
                <AddButton id={m.id} />
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between gap-4 font-bold"><span>{t.list.total}</span><span className="tabular-nums">{money(total)}</span></p>
          <p className="mt-3 text-walnut">{t.list.note}</p>
          <div className="mt-auto grid gap-3 pt-6">
            <a href={business.phoneHref} className="btn btn-rosa"><Phone className="size-5" aria-hidden="true" />{t.list.call}</a>
            <button type="button" onClick={share} className="btn btn-line"><Share2 className="size-5" aria-hidden="true" /><span aria-live="polite">{copied ? t.list.copied : t.list.share}</span></button>
            <button type="button" onClick={onClear} className="link min-h-11">{t.list.clear}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
