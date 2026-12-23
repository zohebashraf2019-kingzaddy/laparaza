"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domMax, m } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, type GalleryTag } from "@/data/gallery";
import { fill, type Locale, type Messages } from "@/lib/i18n";

export function Gallery({ locale, t }: { locale: Locale; t: Messages["galleryPage"] }) {
  const [tag, setTag] = useState<GalleryTag | "all">("all");
  const [at, setAt] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const dlg = useRef<HTMLDialogElement>(null);
  const tags = (["breakfast", "mexican", "seafood", "cocktails", "interior", "community"] as const).filter((x) => gallery.some((p) => p.tags.includes(x)));
  const list = tag === "all" ? gallery : gallery.filter((p) => p.tags.includes(tag));

  useEffect(() => {
    const d = dlg.current!;
    if (at !== null && !d.open) d.showModal();
    if (at === null && d.open) d.close();
  }, [at]);
  const go = (by: number) => { setDir(by); setAt((i) => (i === null ? i : (i + by + list.length) % list.length)); };
  const cur = at === null ? null : list[at];

  return (
    <div className="wrap pb-20">
      <div role="group" aria-label={t.filter} className="noscroll -mx-4 mb-7 flex gap-1 overflow-x-auto px-4 sm:flex-wrap">
        {(["all", ...tags] as const).map((x) => (
          <button key={x} type="button" aria-pressed={tag === x} onClick={() => setTag(x)}
            className={`min-h-11 shrink-0 px-4 font-bold whitespace-nowrap ${tag === x ? "bg-cream text-espresso" : "text-cream hover:bg-cream/15"}`}>{t[x]}</button>
        ))}
      </div>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {list.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid md:mb-4">
            <button type="button" onClick={() => { setDir(1); setAt(i); }} aria-label={fill(t.view, { alt: p.alt[locale] })} className="group block w-full overflow-hidden">
              <Image src={p.src} alt="" width={p.w} height={p.h} sizes="(min-width: 80rem) 19rem, (min-width: 48rem) 33vw, 50vw" className="w-full transition-transform duration-500 group-hover:scale-[1.04]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} onClose={() => setAt(null)} aria-label={t.title}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-wall text-cream">
        {cur && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-2">
              <span className="tabular-nums">{fill(t.of, { a: at! + 1, b: list.length })}</span>
              <button type="button" onClick={() => setAt(null)} aria-label={t.close} className="grid size-12 place-items-center"><X className="size-8" /></button>
            </div>
            <div className="relative min-h-0 grow">
              <LazyMotion features={domMax}><MotionConfig reducedMotion="user">
                <AnimatePresence initial={false} custom={dir}>
                  <m.div key={cur.src} custom={dir} className="absolute inset-0 touch-pan-y"
                    initial={{ x: dir * 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: dir * -80, opacity: 0 }} transition={{ duration: 0.22 }}
                    drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5}
                    onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1); }}>
                    <Image src={cur.src} alt={cur.alt[locale]} fill sizes="100vw" draggable={false} className="object-contain" />
                  </m.div>
                </AnimatePresence>
              </MotionConfig></LazyMotion>
              <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-wall/80"><ChevronLeft className="size-8" /></button>
              <button type="button" onClick={() => go(1)} aria-label={t.next} className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-wall/80"><ChevronRight className="size-8" /></button>
            </div>
            <p aria-live="polite" className="px-6 py-5 text-center">{cur.alt[locale]}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
