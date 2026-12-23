import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Phone } from "lucide-react";
import { navPaths, type Locale, type Messages } from "@/lib/i18n";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";
import { Garland } from "./PapelPicado";
import { MuralBorder } from "./Mural";
import { OpenStatus } from "./OpenStatus";
import { LangSwitch } from "./Header";
import { Facebook, Instagram } from "./Icons";

export type P = { locale: Locale; t: Messages };
const ext = { target: "_blank", rel: "noopener" } as const;

export function PageHead({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-wall text-cream">
      <Garland className="no-print h-20 sm:h-28 lg:h-auto" />
      <div className="wrap pt-6 pb-12 md:pt-8 md:pb-16">
        <h1 className="h-xl !text-[clamp(2.5rem,5.6vw,4.6rem)] max-w-[18ch]">{title}</h1>
        {intro && <p className="mt-5 max-w-[56ch] text-xl md:text-[1.4rem]">{intro}</p>}
        {children}
      </div>
    </div>
  );
}

export function OrderWays({ t }: P) {
  const o = t.order;
  const ways = [
    { h: o.delivery, b: o.deliveryBody, cls: "bg-rosa text-ivory", cta: <a href={business.links.doordash} {...ext} className="btn btn-cream">{o.deliveryCta}<ExternalLink className="size-5" aria-hidden="true" /></a> },
    { h: o.takeout, b: o.takeoutBody, cls: "bg-agave text-ivory", cta: <a href={business.phoneHref} className="btn btn-cream"><Phone className="size-5" aria-hidden="true" />{o.call}</a> },
    { h: o.curbside, b: o.curbsideBody, cls: "bg-naranja text-espresso on-light", cta: <a href={business.phoneHref} className="btn btn-cream"><Phone className="size-5" aria-hidden="true" />{o.call}</a> },
  ];
  return (
    <div>
      <div aria-hidden="true" className="h-[3px] bg-walnut" />
      <ul className="grid gap-6 md:grid-cols-3 md:gap-5">
        {ways.map((w) => (
          <li key={w.h} className={`picado flex flex-col px-7 pt-8 ${w.cls}`}>
            <h3 className="h-md">{w.h}</h3>
            <p className="mt-3 mb-7">{w.b}</p>
            <div className="mt-auto pb-7">{w.cta}</div>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[60ch]">{o.listTip}</p>
    </div>
  );
}

export function ReviewQuotes({ locale, t }: P) {
  const when = (d: string) => {
    const [y, m] = d.split("-").map(Number);
    return new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, m - 1, 15));
  };
  return (
    <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
      {reviews.map((r) => (
        <li key={r.name} className="flex flex-col border-t-[3px] border-espresso pt-5">
          <blockquote lang="en" className="font-display text-[1.4rem] leading-snug font-medium">“{r.text}”</blockquote>
          <p className="mt-5"><strong>{r.name}</strong><br />Google, {when(r.date)}{t.reviews.translated && <><br /><span className="text-walnut">{t.reviews.translated}</span></>}</p>
          <a href={r.url} {...ext} className="link mt-3 inline-block py-1" aria-label={`${t.reviews.more}: ${r.name}`}>{t.reviews.more}</a>
        </li>
      ))}
    </ul>
  );
}

export function HoursTable({ t }: { t: Messages }) {
  const short = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
  return (
    <table className="w-full max-w-md text-left">
      <caption className="sr-only">{t.hours.title}</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => {
          const h = business.hours[d];
          return (
            <tr key={d} className="border-b border-current/25">
              <th scope="row" className="py-1.5 pr-6 font-medium">{t.hours.days[d]}</th>
              <td className={`py-1.5 text-right tabular-nums ${h ? "" : "font-bold"}`}>{h ? `${short(h[0])} – ${short(h[1])}` : t.hours.closed}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function Visit({ locale, t, heading = true }: P & { heading?: boolean }) {
  return (
    <section className="bg-wall text-cream">
      <div className="grid lg:grid-cols-2">
        <div className="px-[clamp(1.15rem,4vw,3rem)] py-14 lg:ml-auto lg:w-full lg:max-w-[40rem] lg:py-20">
          {heading && <h2 className="h-lg mb-6">{t.visit.title}</h2>}
          <p className="text-xl font-bold"><OpenStatus t={t.hours} /></p>
          <div className="mt-5"><HoursTable t={t} /></div>
          <p className="mt-4 max-w-[46ch]">{t.hours.holiday}</p>
          <address className="mt-7 text-[1.35rem] leading-snug not-italic">
            {business.street}<br />{business.city}, {business.region} {business.postalCode}<br />
            <a href={business.phoneHref} className="link mt-2 inline-block py-1">{business.phone}</a>
          </address>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={business.links.directions} {...ext} className="btn btn-rosa">{t.visit.directions}</a>
            {heading && <Link href={`/${locale}/contact`} className="btn btn-line">{t.visit.write}</Link>}
            <Link href={`/${locale}/catering`} className="btn btn-line">{t.visit.plan}</Link>
          </div>
        </div>
        <iframe src={business.links.mapEmbed} title={t.visit.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[24rem] w-full border-0 bg-walnut lg:h-full lg:min-h-[36rem]" />
      </div>
    </section>
  );
}

export function Follow({ t }: { t: Messages }) {
  const shots = ["mariachi-corner", "waffle-tower", "molcajete", "guacamole-and-beer"];
  return (
    <section className="bg-naranja text-espresso on-light">
      <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1fr_1.35fr] md:py-20">
        <div>
          <h2 className="h-lg">{t.visit.follow}</h2>
          <p className="mt-4 max-w-[42ch] text-xl">{t.visit.followBody}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={business.links.instagram} {...ext} className="btn bg-espresso text-cream hover:bg-black"><Instagram className="size-5" />{business.instagramHandle}</a>
            <a href={business.links.facebook} {...ext} className="btn btn-line"><Facebook className="size-5" />Facebook</a>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {shots.map((s) => (
            <div key={s} className="relative aspect-[9/16]"><Image src={`/images/${s}.webp`} alt="" fill sizes="(min-width: 48rem) 14vw, 25vw" className="object-cover" /></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer({ locale, t }: P) {
  const href = (p: string) => `/${locale}${p ? `/${p}` : ""}`;
  return (
    <footer className="bg-espresso pb-[calc(3.75rem+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div className="overflow-hidden bg-wall"><MuralBorder className="h-28 sm:h-40" /></div>
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Image src="/branding/logo-primary.webp" alt={business.name} width={960} height={651} sizes="230px" className="w-56" />
          <p className="mt-5 max-w-[30ch] font-display text-xl">{t.footer.tagline}</p>
          <div className="mt-4 -ml-2.5"><LangSwitch locale={locale} label={t.nav.switch} /></div>
        </div>
        <nav aria-label={t.footer.explore}>
          <h2 className="text-xl">{t.footer.explore}</h2>
          <ul className="mt-3">
            {[...navPaths, "order"].map((p) => (
              <li key={p}><Link href={href(p)} className="inline-block py-1 hover:underline">{t.nav[(p || "home") as keyof Messages["nav"]]}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl">{t.hours.title}</h2>
          <p className="mt-3">{t.hours.short}<br />{t.hours.days[1]}: {t.hours.closed.toLowerCase()}</p>
          <address className="mt-5 not-italic">{business.street}<br />{business.city}, {business.region} {business.postalCode}<br /><a href={business.phoneHref} className="link inline-block py-1">{business.phone}</a></address>
          <ul className="mt-4 -ml-2.5 flex flex-wrap items-center gap-1">
            <li><a href={business.links.instagram} {...ext} aria-label="Instagram" className="grid size-11 place-items-center hover:text-naranja"><Instagram className="size-6" /></a></li>
            <li><a href={business.links.facebook} {...ext} aria-label="Facebook" className="grid size-11 place-items-center hover:text-naranja"><Facebook className="size-6" /></a></li>
            <li><a href={business.links.yelp} {...ext} className="grid min-h-11 place-items-center px-2 font-bold hover:text-naranja">Yelp</a></li>
            <li><a href={business.links.google} {...ext} className="grid min-h-11 place-items-center px-2 font-bold hover:text-naranja">Google</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/30">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-5 text-[1.0625rem]">
          <p>Copyright © {new Date().getFullYear()} {business.name}. {t.footer.rights}</p>
          <Link href={href("privacy")} className="py-1 underline underline-offset-4">{t.footer.privacy}</Link>
          <Link href={href("accessibility")} className="py-1 underline underline-offset-4">{t.footer.accessibility}</Link>
          <p className="text-cream/80 lg:ml-auto">{t.footer.credit} <a href="https://www.nexoradigital.live/" {...ext} className="inline-block py-1 underline underline-offset-4">Nexora Digital LLC</a></p>
        </div>
      </div>
    </footer>
  );
}
