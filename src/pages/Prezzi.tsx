import PageShell, { NextStep, PageHero } from "@/components/peak/PageShell";
import Pricing from "@/components/peak/Pricing";
import Thaw from "@/components/peak/Thaw";
import Faq from "@/components/peak/Faq";
import Crevasse from "@/components/peak/fx/Crevasse";
import { useCopy } from "@/config/copy";
import { ADDON, DOMINIO_PRINCIPALE, IDENTITA, MANUTENZIONE, PIANI } from "@/config/site";
import { useJsonLd, usePageMeta } from "@/hooks/peak";

/** Domande della FAQ che riguardano i prezzi (costo, dominio, manutenzione, pagamento). */
const FAQ_PREZZI = [1, 3, 5, 6];

const Prezzi = () => {
  const { c, lang } = useCopy();
  const t = c.pages.prezzi;
  const url = `${DOMINIO_PRINCIPALE}/prezzi`;
  usePageMeta(t.metaTitle, t.metaDesc);
  // listino per i motori di ricerca: letto da site.ts, mai scritto a mano
  useJsonLd("prezzi", {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OfferCatalog",
        name: lang === "en" ? "Peak Studio services and starting prices" : "Servizi e prezzi di partenza Peak Studio",
        url,
        itemListElement: [
          ...PIANI.filter((p) => p.prezzoDa != null).map((p) => ({ "@type": "Offer", name: p.nome, priceSpecification: { "@type": "PriceSpecification", minPrice: p.prezzoDa, priceCurrency: "EUR" }, url })),
          ...IDENTITA.map((x) => ({ "@type": "Offer", name: x.nome[lang], priceSpecification: { "@type": "PriceSpecification", minPrice: x.prezzoDa, priceCurrency: "EUR" }, url })),
          ...ADDON.filter((a) => a.prezzo != null).map((a) => ({ "@type": "Offer", name: a.nome[lang], priceSpecification: { "@type": "PriceSpecification", minPrice: a.prezzo, priceCurrency: "EUR" }, url })),
          { "@type": "Offer", name: lang === "en" ? "Monthly maintenance" : "Manutenzione mensile", priceSpecification: { "@type": "UnitPriceSpecification", price: MANUTENZIONE.prezzoMese, priceCurrency: "EUR", unitText: "MON" }, url },
        ],
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Peak Studio", item: `${DOMINIO_PRINCIPALE}/` },
        { "@type": "ListItem", position: 2, name: t.title, item: url },
      ] },
    ],
  });
  return (
    <PageShell>
      <PageHero id="prezzi" zone="zone-mid" kicker={t.kicker} title={t.title} intro={t.intro} />
      <Pricing head={false} />
      <Crevasse from="zone-mid" to="zone-ice" />
      <Thaw />
      <Crevasse from="zone-ice" to="zone-deep" />
      <Faq pick={FAQ_PREZZI} title={t.faqTitle} />
      <NextStep />
    </PageShell>
  );
};

export default Prezzi;
