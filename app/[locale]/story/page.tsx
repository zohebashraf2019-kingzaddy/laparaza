import Image from "next/image";
import Link from "next/link";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { gallery } from "@/data/gallery";
import { PageHead } from "@/components/sections";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "story");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  const s = t.storyPage;
  const img = (n: string, cls: string, sizes = "(min-width: 48rem) 50vw, 100vw") => {
    const p = gallery.find((g) => g.src.endsWith(`/${n}.webp`))!;
    return <Image src={p.src} alt={p.alt[locale]} width={p.w} height={p.h} sizes={sizes} className={`object-cover ${cls}`} />;
  };
  return (
    <>
      <PageHead title={s.title} />
      {img("this-is-us", "h-[42vw] max-h-[34rem] w-full", "100vw")}
      <section className="on-light bg-ivory">
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr] md:gap-20 md:py-24">
          <div className="max-w-[60ch] space-y-6 text-xl">
            <p className="font-display text-[1.7rem] leading-snug font-medium md:text-[2.1rem]">{s.p1}</p>
            <p>{s.p2}</p><p>{s.p3}</p><p>{s.p4}</p>
            <p><Link href={`/${locale}/menu`} className="btn btn-rosa">{t.hero.menu}</Link></p>
          </div>
          {img("welcome", "aspect-[4/5] w-full self-start object-top")}
        </div>
      </section>
      {img("dining-room", "aspect-[4/3] w-full sm:aspect-[21/9]", "100vw")}
      <section className="overflow-hidden bg-wall text-cream">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div><h2 className="h-lg">{s.wall}</h2><p className="mt-5 max-w-[46ch] text-xl">{s.wallBody}</p></div>
          <div className="grid grid-cols-2 gap-3">{img("mural", "aspect-[4/5] w-full", "25vw")}{img("barrels", "aspect-[4/5] w-full", "50vw")}</div>
        </div>
      </section>
    </>
  );
}
