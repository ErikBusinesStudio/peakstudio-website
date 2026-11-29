import PageShell, { PageHero } from "@/components/peak/PageShell";
import Contact from "@/components/peak/Contact";
import Faq from "@/components/peak/Faq";
import { useCopy } from "@/config/copy";
import { DOMINIO_PRINCIPALE } from "@/config/site";
import { useJsonLd, usePageMeta } from "@/hooks/peak";

const Contatti = () => {
  const { c } = useCopy();
  const t = c.pages.contatti;
  usePageMeta(t.metaTitle, t.metaDesc);
  // domande frequenti per i motori di ricerca (lette da copy.ts)
  useJsonLd("contatti", {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ContactPage", name: t.metaTitle, url: `${DOMINIO_PRINCIPALE}/contatti` },
      { "@type": "FAQPage", mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  });
  return (
    <PageShell>
      <PageHero id="contatti" zone="zone-deep" kicker={t.kicker} title={t.title} intro={t.intro} />
      <Contact head={false} />
      <Faq />
    </PageShell>
  );
};

export default Contatti;
