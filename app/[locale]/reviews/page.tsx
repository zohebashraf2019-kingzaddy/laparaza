import { business } from "@/data/business";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { Follow, PageHead, ReviewQuotes } from "@/components/sections";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "reviews");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  const r = t.reviews, l = business.links;
  return (
    <>
      <PageHead title={r.title} intro={r.intro} />
      <section className="on-light bg-cream py-16 md:py-24">
        <div className="wrap">
          <ReviewQuotes locale={locale} t={t} />
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={l.google} target="_blank" rel="noopener" className="btn btn-rosa">{r.all}</a>
            <a href={l.yelp} target="_blank" rel="noopener" className="link py-2">{r.yelp}</a>
            <a href={l.facebook} target="_blank" rel="noopener" className="link py-2">{r.facebook}</a>
          </div>
        </div>
      </section>
      <section className="bg-agave text-ivory">
        <div className="wrap py-14 md:py-20"><h2 className="h-lg">{r.leave}</h2><p className="mt-4 max-w-[52ch] text-xl">{r.body}</p><a href={l.google} target="_blank" rel="noopener" className="btn btn-cream mt-7">{r.leave}</a></div>
      </section>
      <Follow t={t} />
    </>
  );
}
