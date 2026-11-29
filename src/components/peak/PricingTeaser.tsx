import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useCopy } from "@/config/copy";
import { PIANI } from "@/config/site";
import SectionHead from "./SectionHead";

/** Prezzi in breve per la home: i piani con prezzo di partenza + link al listino completo (/prezzi). */
const PricingTeaser = () => {
  const { c, lang } = useCopy();
  const t = c.pages.teaser;
  const piani = PIANI.filter((p) => p.prezzoDa != null).slice(0, 3);
  return (
    <section id="prezzi" aria-labelledby="prezzi-title" className="zone-mid relative pb-24 pt-12 md:pb-32 md:pt-16">
      <div aria-hidden className="tech-grid" />
      <div className="wrap relative">
        <SectionHead id="prezzi" kicker={t.pricingKicker} quota={2900} title={t.pricingTitle} intro={t.pricingIntro} />
        <ul className="grid gap-5 md:grid-cols-3">
          {piani.map((p) => (
            <li key={p.id} className={`surface relative flex flex-col p-6 md:p-8 ${p.consigliato ? "ring-2 ring-[hsl(var(--cyan))]" : ""}`}>
              {p.consigliato && <span className="hud absolute right-5 top-5 rounded-full bg-[hsl(var(--cyan))] px-3 py-1 text-[hsl(var(--deep-900))]">{t.recommended}</span>}
              <p className="font-display text-2xl font-extrabold tracking-tight">{p.nome}</p>
              <p className="mt-3 font-display text-5xl font-extrabold tracking-tight">
                <span className="text-lg font-semibold text-muted-foreground">{t.from} </span>
                {p.prezzoDa!.toLocaleString("it-IT")} €
              </p>
              <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
                {p.include.slice(0, 3).map((x) => <li key={x.it}>· {x[lang]}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <Link to="/prezzi" className="explore-link mt-10 inline-flex">
          <span>{t.pricingLink}</span>
          <ArrowUpRight aria-hidden className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
};

export default PricingTeaser;
