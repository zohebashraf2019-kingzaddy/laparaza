import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";
import { announcements, business } from "@/data/business";
import { byId, money } from "@/data/menu";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { Garland } from "@/components/PapelPicado";
import { Bloom, MuralBorder } from "@/components/Mural";
import { LoopVideo } from "@/components/HeroVideo";
import { OpenStatus, WeekendStatus } from "@/components/OpenStatus";
import { AddButton } from "@/components/MyList";
import { Follow, OrderWays, ReviewQuotes, Visit } from "@/components/sections";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "home");

export default async function Home({ params }: PageProps) {
  const { locale, t } = await load(params);
  const href = (p: string) => `/${locale}/${p}`;
  const promo = announcements.promotion;
  const flavors = [
    ["mexican-breakfast", "steak-and-eggs", "bg-rosa text-ivory", "object-[50%_62%]"],
    ["classic", "deluxe-pancakes", "bg-naranja text-espresso", ""],
    ["house", "steak-and-shrimp", "bg-agave text-ivory", "object-[50%_75%]"],
    ["seafood", "shrimp-cocktail", "bg-azul text-ivory", "object-[36%_50%]"],
    ["antojitos", "guacamole-and-beer", "bg-terracotta text-ivory", "object-[50%_80%]"],
    ["drinks", "jade-cocktail", "bg-[#E2B23C] text-espresso", ""],
  ] as const;
  const photo = ["quesabirria", "deluxe-pancakes", "steak-shrimp", "molcajete-mar-tierra"].map(byId);
  const text = ["chilaquiles-trio", "molcajete-chilaquiles", "carnitas-omelet", "chorizo-benedict", "azteca-breakfast", "chile-relleno"].map(byId);
  const weekend = ["menudo", "barbacoa", "pan-dulce"].map(byId);

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] flex-col overflow-hidden bg-wall text-cream md:max-h-[60rem]">
        <LoopVideo src="/video/hero.mp4" mobileSrc="/video/hero-mobile.mp4" poster="/images/salsa-skillet.webp" priority labels={{ play: t.hero.play, pause: t.hero.pause }} className="absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(26,19,14,.94)_8%,rgba(26,19,14,.5)_48%,rgba(26,19,14,.2)_80%),linear-gradient(to_right,rgba(26,19,14,.6),transparent_70%)]" />
        <Garland className="h-24 sm:h-28 lg:h-auto lg:aspect-[1600/175]" />
        <div className="wrap pointer-events-none relative mt-auto pt-6 pb-20 md:pb-16">
          <p className="text-lg font-bold md:text-xl">{t.hero.since}</p>
          <h1 className="h-xl mt-3">{t.hero.title1}<br />{t.hero.title2}</h1>
          <p className="mt-7 max-w-[54ch] text-lg leading-snug md:text-[1.3rem]">{t.hero.body}</p>
          <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link href={href("menu")} className="btn btn-rosa">{t.hero.menu}</Link>
            <Link href={href("order")} className="btn btn-cream">{t.hero.order}</Link>
            <a href={business.links.directions} target="_blank" rel="noopener" className="link px-2 py-2">{t.hero.directions}</a>
          </div>
        </div>
        <ChevronDown aria-hidden="true" className="absolute bottom-3 left-1/2 size-8 -translate-x-1/2 motion-safe:animate-bounce" />
      </section>

      <div className="on-light bg-cream">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-xl font-bold">
          <OpenStatus t={t.hours} />
          <a href={business.links.directions} target="_blank" rel="noopener" className="inline-flex items-center gap-2 py-1 hover:underline"><MapPin className="size-5" aria-hidden="true" />{business.street}, {business.city}</a>
          <a href={business.phoneHref} className="py-1 hover:underline">{business.phone}</a>
        </div>
      </div>

      {promo.enabled && (
        <section className="bg-azul text-ivory">
          <div className="wrap grid items-center gap-8 py-10 md:grid-cols-[14rem_1fr]">
            <Image src={promo.image} alt="" width={224} height={224} className="aspect-square w-full object-cover" />
            <div><h2 className="h-lg">{promo.title[locale]}</h2><p className="mt-3 text-xl">{promo.body[locale]}</p></div>
          </div>
        </section>
      )}

      <section className="overflow-hidden bg-wall text-cream">
        <div className="wrap grid items-center gap-10 pt-16 md:grid-cols-[1.15fr_1fr] md:gap-16 md:pt-24">
          <div>
            <h2 className="h-lg !text-[clamp(2.5rem,5.4vw,4.5rem)]">{t.welcome.title}</h2>
            <p className="mt-6 max-w-[54ch] text-xl">{t.welcome.body}</p>
            <Link href={href("story")} className="link mt-6 inline-block py-1">{t.welcome.link}</Link>
          </div>
          <figure>
            <div className="grid grid-cols-[1.2fr_1fr] items-end gap-3">
              <Image src="/images/mural.webp" alt={locale === "en" ? "Hand-painted flowers and pancakes on the black outside wall" : "Flores y pancakes pintados a mano en la pared negra de afuera"} width={720} height={860} sizes="(min-width: 48rem) 24vw, 52vw" className="aspect-[4/5] w-full object-cover" />
              <Image src="/images/mariachi-corner.webp" alt={locale === "en" ? "Carved mariachi figure on the bar under papel picado" : "Figura tallada de mariachi en la barra bajo el papel picado"} width={720} height={1280} sizes="(min-width: 48rem) 20vw, 42vw" className="aspect-[3/5] w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-cream/85">{t.welcome.caption}</figcaption>
          </figure>
        </div>
        <MuralBorder className="mt-12 h-36 sm:h-52" />
      </section>

      <section className="on-light bg-cream py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-lg">{t.flavors.title}</h2>
          <div className="relative mt-10">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-walnut" />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
              {flavors.map(([id, img, cls, pos]) => (
                <li key={id}>
                  <Link href={id === "drinks" ? href("drinks") : `${href("menu")}#${id}`} className={`picado group block h-full px-2.5 pt-2.5 sm:px-4 sm:pt-4 ${cls}`}>
                    <span className="relative block aspect-[4/3.4] overflow-hidden">
                      <Image src={`/images/${img}.webp`} alt="" fill sizes="(min-width: 64rem) 25rem, 46vw" className={`object-cover transition-transform duration-500 group-hover:scale-105 ${pos}`} />
                    </span>
                    <span className="mt-3 mb-3 block font-display text-[1.15rem] leading-tight font-bold underline-offset-4 group-hover:underline sm:text-[1.65rem]">{t.flavors.items[id]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-light bg-ivory py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-lg max-w-[16ch]">{t.featured.title}</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {photo.map((m, i) => (
              <article key={m.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : i === 1 ? "sm:col-span-2" : ""}>
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[5/6]" : i === 1 ? "aspect-[2/1]" : "aspect-square"}`}>
                  <Image src={m.image!} alt="" fill sizes={i < 2 ? "(min-width: 64rem) 38rem, 92vw" : "(min-width: 64rem) 18rem, 46vw"} className={`object-cover ${i === 2 ? "object-[50%_78%]" : i === 3 ? "object-[50%_12%]" : ""}`} />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className={i === 0 ? "h-md" : "text-[1.35rem]"}>{m.name[locale]}</h3>
                    <p className="mt-0.5 text-xl font-bold text-terracotta">{money(m.price)}</p>
                  </div>
                  <AddButton id={m.id} />
                </div>
                {i < 2 && <p className="mt-2 max-w-[52ch]">{m.description![locale]}</p>}
              </article>
            ))}
          </div>
          <ul className="mt-12 grid gap-x-14 border-t-[3px] border-espresso md:grid-cols-2">
            {text.map((m) => (
              <li key={m.id} className="border-b border-gold py-5">
                <div className="flex items-baseline justify-between gap-4"><h3 className="text-[1.35rem]">{m.name[locale]}</h3><span className="text-xl font-bold text-terracotta">{money(m.price)}</span></div>
                <div className="mt-1 flex items-start justify-between gap-4"><p className="max-w-[48ch] leading-snug">{m.description![locale]}</p><AddButton id={m.id} /></div>
              </li>
            ))}
          </ul>
          <Link href={href("menu")} className="btn btn-rosa mt-10">{t.featured.all}</Link>
        </div>
      </section>

      <section className="overflow-hidden bg-rosa text-ivory">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-24">
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <Bloom className="absolute -top-12 -left-12 size-40 md:-top-16 md:-left-20 md:size-56" color="#F0922B" inner="#F5E6BB" />
            <Bloom className="absolute -right-10 -bottom-12 size-36 md:size-48" color="#1F7A68" inner="#F0922B" />
            <Image src="/images/menudo.webp" alt={locale === "en" ? "Bowl of menudo with lime, onion, cilantro and dried chiles" : "Plato de menudo con limón, cebolla, cilantro y chiles secos"} width={984} height={1476} sizes="(min-width: 48rem) 36rem, 92vw" className="relative aspect-[5/6] w-full object-cover object-[50%_60%]" />
          </div>
          <div>
            <h2 className="h-lg">{t.weekend.title}</h2>
            <p className="mt-5 max-w-[46ch] text-xl">{t.weekend.body}</p>
            <ul className="mt-8 border-t-2 border-ivory/80">
              {weekend.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-4 border-b border-ivory/50 py-3.5">
                  <h3 className="text-[1.6rem]">{m.name[locale]}</h3>
                  <span className="flex items-center gap-4 text-xl font-bold">{money(m.price)}<AddButton id={m.id} dark /></span>
                </li>
              ))}
            </ul>
            <WeekendStatus now={t.weekend.now} later={t.weekend.later} className="mt-5 text-xl font-bold text-cream" />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-wall text-cream">
        <LoopVideo src="/video/bar.mp4" poster="/images/cocktail-lineup.webp" lazy labels={{ play: t.hero.play, pause: t.hero.pause }} className="relative aspect-[4/3] w-full md:absolute md:inset-0 md:aspect-auto" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(26,19,14,.93)_15%,rgba(26,19,14,.72)_45%,transparent_85%)] md:block" />
        <div className="wrap pointer-events-none relative flex flex-col justify-center py-14 md:min-h-[42rem] md:py-24">
          <h2 className="h-lg max-w-[12ch]">{t.barSection.title}</h2>
          <p className="mt-5 max-w-[38ch] text-xl">{t.barSection.body}</p>
          <Link href={href("drinks")} className="btn btn-cream pointer-events-auto mt-8 self-start">{t.barSection.link}</Link>
        </div>
      </section>

      <section className="on-light bg-cream py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-lg">{t.reviews.title}</h2>
          <p className="mt-4 mb-10 max-w-[58ch] text-xl">{t.reviews.intro}</p>
          <ReviewQuotes locale={locale} t={t} />
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={business.links.google} target="_blank" rel="noopener" className="btn btn-rosa">{t.reviews.all}</a>
            <a href={business.links.google} target="_blank" rel="noopener" className="btn btn-line">{t.reviews.leave}</a>
          </div>
        </div>
      </section>

      <section className="on-light bg-ivory py-16 md:py-24">
        <div className="wrap"><h2 className="h-lg mb-9 max-w-[18ch]">{t.order.title}</h2><OrderWays locale={locale} t={t} /></div>
      </section>

      <Visit locale={locale} t={t} />
      <Follow t={t} />
    </>
  );
}
