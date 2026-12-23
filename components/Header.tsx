"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MapPin, Menu, Phone, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import { navPaths, type Locale, type Messages } from "@/lib/i18n";
import { business } from "@/data/business";

const navKey = (p: string) => (p || "home") as keyof Messages["nav"];

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = usePathname();
  const save = (l: Locale) => {
    try { localStorage.setItem("lang", l); } catch {}
    document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`;
  };
  return (
    <div role="group" aria-label={label} className="flex items-center text-lg font-bold">
      {(["en", "es"] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="opacity-50">|</span>}
          <a href={path.replace(/^\/(en|es)/, `/${l}`)} hrefLang={l} lang={l} onClick={() => save(l)}
            aria-label={l === "en" ? "English" : "Español"} aria-current={l === locale ? "true" : undefined}
            className={`grid min-h-11 min-w-11 place-items-center ${l === locale ? "text-cream underline decoration-rosa decoration-[3px] underline-offset-[6px]" : "text-cream/75 hover:text-cream"}`}>
            {l.toUpperCase()}
          </a>
        </span>
      ))}
    </div>
  );
}

/** The logo: opens the homepage, or glides back to the top when already there. */
export function HomeLink({ locale, label, className, children }: { locale: Locale; label: string; className?: string; children: React.ReactNode }) {
  const path = usePathname();
  const home = `/${locale}`;
  return (
    <Link href={home} aria-label={label} className={className} onClick={(e) => {
      if (path !== home || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (location.hash) history.replaceState(null, "", home);
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // From far down, jump close first so the glide stays short.
      if (scrollY > innerHeight * 2) scrollTo({ top: innerHeight * 1.2, behavior: "instant" });
      scrollTo({ top: 0, behavior: calm ? "instant" : "smooth" });
    }}>{children}</Link>
  );
}

export function Header({ locale, t }: { locale: Locale; t: Messages }) {
  const path = usePathname();
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const href = (p: string) => `/${locale}${p ? `/${p}` : ""}`;

  useEffect(() => {
    const d = dlg.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-0 z-40 bg-espresso text-cream">
      <div className="mx-auto flex h-[4.75rem] max-w-[96rem] items-center gap-4 px-4 sm:px-6">
        <HomeLink locale={locale} label={`${business.name}, ${t.nav.home}`} className="shrink-0">
          <Image src="/branding/logo-primary.webp" alt="" width={960} height={651} priority sizes="110px" className="h-[4.1rem] w-auto" />
        </HomeLink>
        <nav aria-label={t.nav.label} className="mx-auto hidden nav:block">
          <ul className="flex items-center">
            {navPaths.slice(1).map((p) => {
              const on = path === href(p);
              return (
                <li key={p}>
                  <Link href={href(p)} aria-current={on ? "page" : undefined}
                    className={`flex min-h-11 items-center px-3 text-[1.0625rem] font-medium whitespace-nowrap hover:text-white ${on ? "underline decoration-naranja decoration-[3px] underline-offset-8" : ""}`}>
                    {t.nav[navKey(p)]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-4 nav:ml-0">
          <LangSwitch locale={locale} label={t.nav.switch} />
          <Link href={href("order")} className="btn btn-rosa !hidden !min-h-11 !px-5 whitespace-nowrap sm:!inline-flex">{t.nav.order}</Link>
          <button type="button" onClick={() => setOpen(true)} aria-label={t.nav.open} aria-expanded={open} className="grid size-11 place-items-center nav:hidden">
            <Menu className="size-7" />
          </button>
        </div>
      </div>
      <dialog ref={dlg} onClose={() => setOpen(false)} aria-label={t.nav.label}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-wall text-cream backdrop:bg-black/60">
        <div className="flex min-h-full flex-col px-6 pt-3 pb-8">
          <button type="button" onClick={() => setOpen(false)} aria-label={t.nav.close} className="-mr-2 ml-auto grid size-12 place-items-center"><X className="size-8" /></button>
          <ul className="mt-1">
            {navPaths.map((p) => (
              <li key={p}>
                <Link href={href(p)} onClick={() => { setOpen(false); if (path === href(p)) scrollTo({ top: 0, behavior: "instant" }); }} aria-current={path === href(p) ? "page" : undefined}
                  className="block py-2.5 font-display text-[1.7rem] leading-tight font-bold aria-[current]:text-naranja">{t.nav[navKey(p)]}</Link>
              </li>
            ))}
          </ul>
          <Link href={href("order")} onClick={() => setOpen(false)} className="btn btn-rosa mt-6">{t.nav.order}</Link>
          <p className="mt-6 text-cream/85">{t.hours.short}<br />{business.street}, {business.city}</p>
        </div>
      </dialog>
    </header>
  );
}

export function MobileBar({ locale, t }: { locale: Locale; t: Messages }) {
  const cls = "flex min-h-[3.75rem] flex-col items-center justify-center gap-0.5 text-[0.95rem] font-bold leading-none";
  return (
    <nav aria-label={t.bar.label} className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-gold/40 bg-espresso pb-[env(safe-area-inset-bottom)] text-cream md:hidden">
      <a href={business.phoneHref} className={cls}><Phone className="size-5" aria-hidden="true" />{t.bar.call}</a>
      <Link href={`/${locale}/menu`} className={cls}><UtensilsCrossed className="size-5" aria-hidden="true" />{t.bar.menu}</Link>
      <a href={business.links.directions} target="_blank" rel="noopener" className={cls}><MapPin className="size-5" aria-hidden="true" />{t.bar.directions}</a>
      <Link href={`/${locale}/order`} className={`${cls} bg-rosa text-ivory`}><ShoppingBag className="size-5" aria-hidden="true" />{t.bar.order}</Link>
    </nav>
  );
}
