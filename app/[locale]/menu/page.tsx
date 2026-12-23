import { load, type PageProps } from "@/lib/page";
import { menuLd, pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/sections";
import { MenuBrowser } from "@/components/MenuBrowser";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "menu");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuLd(locale)) }} />
      <PageHead title={t.menuPage.title} intro={t.menuPage.intro} />
      <MenuBrowser locale={locale} t={t.menuPage} />
      <div className="on-light border-t-[3px] border-espresso bg-cream">
        <div className="wrap grid gap-4 py-10 md:grid-cols-3 md:gap-10">
          <p>{t.menuPage.advisory}</p><p>{t.menuPage.prices}</p><p>{t.menuPage.kids}</p>
        </div>
      </div>
    </>
  );
}
