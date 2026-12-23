import Image from "next/image";
import { business } from "@/data/business";
import { beers, signature, specialties } from "@/data/drinks";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/sections";
import { money } from "@/data/menu";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "drinks");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  const d = t.drinksPage;
  const [a, b] = specialties.filter((s) => s.image);
  return (
    <div className="bg-wall text-cream">
      <PageHead title={d.title} intro={d.intro} />
      <div className="relative aspect-[4/3] sm:aspect-[21/9]"><Image src="/images/cocktail-lineup.webp" alt={locale === "en" ? "A row of bright cocktails along the bar" : "Una fila de cocteles de colores sobre la barra"} fill priority sizes="100vw" className="object-cover object-[60%_60%]" /></div>
      <section className="wrap py-16 md:py-24">
        <h2 className="h-lg">{d.specialty}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {[a, b].map((s) => (
            <article key={s.id}>
              <div className="relative aspect-[4/3]"><Image src={s.image!} alt="" fill sizes="(min-width: 48rem) 37rem, 92vw" className="object-cover" /></div>
              <h3 className="h-md mt-5">{s.name[locale]}</h3><p className="mt-1.5 text-xl">{s.description![locale]}</p>
              {s.price && <p className="font-bold">{money(s.price)}</p>}
            </article>
          ))}
        </div>
        <ul className="mt-12 grid gap-x-10 border-t-[3px] border-gold md:grid-cols-3">
          {specialties.filter((s) => !s.image).map((s) => (
            <li key={s.id} className="border-b border-gold/40 py-6 md:border-0"><h3 className="h-md">{s.name[locale]}</h3><p className="mt-1.5 text-xl">{s.description![locale]}</p>{s.price && <p className="font-bold">{money(s.price)}</p>}</li>
          ))}
        </ul>
      </section>
      <section className="on-light bg-cream text-espresso">
        <div className="wrap grid gap-14 py-16 md:grid-cols-[1.5fr_1fr] md:py-24">
          <div>
            <h2 className="h-lg">{d.signature}</h2>
            <ul className="mt-6 border-t-[3px] border-espresso sm:columns-2 sm:gap-10">
              {signature.map((s) => <li key={s.id} className="break-inside-avoid border-b border-walnut/40 py-3 font-display text-[1.3rem] font-bold">{s.name[locale]}{s.price && ` ${money(s.price)}`}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="h-lg">{d.beer}</h2>
            {beers.map((g) => (
              <div key={g.group.en} className="mt-6 border-t-[3px] border-espresso pt-4">
                <h3 className="text-xl">{g.group[locale]}</h3>
                <ul className="mt-2 text-xl">{g.names.map((n) => <li key={n.en} className="py-1">{n[locale]}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="border-l-8 border-rosa pl-6 md:col-span-2">
            <p className="max-w-[60ch] text-xl">{d.price} <a href={business.phoneHref} className="link whitespace-nowrap">{business.phone}</a></p>
            <p className="mt-3 max-w-[60ch]">{d.age}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
