import Link from "next/link";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { OrderWays, PageHead } from "@/components/sections";
import { OpenStatus } from "@/components/OpenStatus";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "order");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  return (
    <>
      <PageHead title={t.order.title}><p className="mt-5 text-xl font-bold"><OpenStatus t={t.hours} /></p></PageHead>
      <section className="on-light bg-ivory py-14 md:py-20">
        <div className="wrap"><OrderWays locale={locale} t={t} /><Link href={`/${locale}/menu`} className="btn btn-line mt-6">{t.featured.all}</Link></div>
      </section>
    </>
  );
}
