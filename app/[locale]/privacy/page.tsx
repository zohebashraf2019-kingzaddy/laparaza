import { load, type PageProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/sections";

export const generateMetadata = async ({ params }: PageProps) => pageMeta((await load(params)).locale, "privacy");

export default async function Page({ params }: PageProps) {
  const { t } = await load(params);
  return (
    <>
      <PageHead title={t.privacy.title} />
      <div className="bg-ivory"><div className="wrap space-y-5 py-14 text-xl md:py-20">{t.privacy.body.map((p) => <p key={p} className="max-w-[64ch]">{p}</p>)}</div></div>
    </>
  );
}
