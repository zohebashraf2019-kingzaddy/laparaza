import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/sections";
import { Gallery } from "@/components/Gallery";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "gallery");

export default async function Page({ params }: PageProps) {
  const { locale, t } = await load(params);
  return <div className="bg-wall text-cream"><PageHead title={t.galleryPage.title} intro={t.galleryPage.intro} /><Gallery locale={locale} t={t.galleryPage} /></div>;
}
