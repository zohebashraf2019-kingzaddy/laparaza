import Image from "next/image";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/sections";
import { InquiryForm } from "@/components/InquiryForm";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "catering");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  const c = t.cateringPage;
  const kinds = [
    [c.a, c.aBody, "cook-finishing", "object-[45%_50%]"],
    [c.b, c.bBody, "quesabirria", "object-[50%_45%]"],
    [c.c, c.cBody, "dining-room", ""],
  ];
  return (
    <>
      <PageHead title={c.title} intro={c.intro} />
      <section className="on-light bg-ivory">
        <ul className="wrap grid gap-10 py-16 md:grid-cols-3 md:py-20">
          {kinds.map(([h, b, i, pos]) => (
            <li key={h}><div className="relative aspect-[4/3]"><Image src={`/images/${i}.webp`} alt="" fill sizes="(min-width: 48rem) 25rem, 92vw" className={`object-cover ${pos}`} /></div><h2 className="h-md mt-5">{h}</h2><p className="mt-2 text-xl">{b}</p></li>
          ))}
        </ul>
      </section>
      <section className="on-light bg-cream">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div><h2 className="h-lg">{c.formTitle}</h2><p className="mt-5 max-w-[44ch] text-xl">{c.formNote}</p></div>
          <InquiryForm kind="catering" locale={locale} t={t.form} />
        </div>
      </section>
    </>
  );
}
