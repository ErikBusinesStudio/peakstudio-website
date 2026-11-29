import PageShell, { NextStep, PageHero } from "@/components/peak/PageShell";
import Me from "@/components/peak/Me";
import { useCopy } from "@/config/copy";
import { DOMINIO_PRINCIPALE } from "@/config/site";
import { useJsonLd, usePageMeta } from "@/hooks/peak";

const ChiSono = () => {
  const { c } = useCopy();
  const t = c.pages.chi;
  usePageMeta(t.metaTitle, t.metaDesc);
  useJsonLd("chi-sono", {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: t.metaTitle,
    url: `${DOMINIO_PRINCIPALE}/chi-sono`,
    about: { "@id": `${DOMINIO_PRINCIPALE}/#business` },
  });
  return (
    <PageShell>
      <PageHero id="chi-sono" zone="zone-deep" kicker={t.kicker} title={t.title} intro={t.intro} />
      <Me head={false} />
      <NextStep zone="zone-mid" />
    </PageShell>
  );
};

export default ChiSono;
