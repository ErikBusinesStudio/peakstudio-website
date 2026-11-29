import { Link } from "react-router-dom";
import { ArrowUpRight, Calculator, ClipboardList, HelpCircle, LayoutGrid, Route, UserRound } from "lucide-react";
import { useCopy } from "@/config/copy";
import SectionHead from "./SectionHead";

const ICONS = [Calculator, ClipboardList, Route, LayoutGrid, UserRound, HelpCircle];

/** Scorciatoie della home verso strumenti e sezioni che vivono nelle pagine interne. */
const Explore = () => {
  const { c } = useCopy();
  const t = c.pages.esplora;
  return (
    <section id="esplora" aria-labelledby="esplora-title" className="zone-mid relative pb-24 pt-4 md:pb-32">
      <div className="wrap relative">
        <SectionHead id="esplora" kicker={t.kicker} quota={3500} title={t.title} intro={t.intro} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((x, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li key={x.to} className="flex">
                <Link to={x.to} className="surface group flex w-full items-start gap-4 p-5 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none md:p-6">
                  <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--cyan))] text-[hsl(var(--deep-900))]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
                      {x.t}
                      <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{x.d}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Explore;
