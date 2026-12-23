import Link from "next/link";
import { business } from "@/data/business";
import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { Follow, PageHead, Visit } from "@/components/sections";
import { InquiryForm } from "@/components/InquiryForm";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "contact");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  const c = t.contactPage;
  return (
    <>
      <PageHead title={c.title} intro={c.intro}>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={business.phoneHref} className="btn btn-rosa">{t.order.call}</a>
          <Link href={`/${locale}/order`} className="btn btn-cream">{t.nav.order}</Link>
        </div>
      </PageHead>
      <Visit locale={locale} t={t} heading={false} />
      <section className="on-light bg-cream">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="h-lg">{c.formTitle}</h2><InquiryForm kind="contact" locale={locale} t={t.form} />
        </div>
      </section>
      <Follow t={t} />
    </>
  );
}
