import PageShell, { NextStep, PageHero } from "@/components/peak/PageShell";
import Services from "@/components/peak/Services";
import Process from "@/components/peak/Process";
import Crevasse from "@/components/peak/fx/Crevasse";
import { useCopy } from "@/config/copy";
import { SERVIZI } from "@/config/site";
import { useJsonLd, usePageMeta } from "@/hooks/peak";

const Servizi = () => {
  const { c, lang } = useCopy();
  const t = c.pages.servizi;
  usePageMeta(t.metaTitle, t.metaDesc);
  useJsonLd("servizi", {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: t.title,
        itemListElement: SERVIZI.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.titolo[lang], url: `https://peakstudio.click/servizi/${s.id}` })),
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Peak Studio", item: "https://peakstudio.click/" },
        { "@type": "ListItem", position: 2, name: t.title, item: "https://peakstudio.click/servizi" },
      ] },
    ],
  });
  return (
    <PageShell>
      <PageHero id="servizi" zone="zone-ice-2" kicker={t.kicker} title={t.title} intro={t.intro} />
      <Services head={false} />
      <Crevasse from="zone-ice-2" to="zone-snow" />
      <Process />
      <NextStep />
    </PageShell>
  );
};

export default Servizi;
