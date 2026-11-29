import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import WhatsAppFab from "./WhatsAppFab";
import Cta from "./Cta";
import { useCopy } from "@/config/copy";
import { whatsappUrl } from "@/config/site";

/**
 * Intestazione delle pagine interne: breadcrumb, kicker, titolo gigante (h1), intro.
 * L'h1 ha id `${id}-title`, così la sezione sotto (aria-labelledby) resta collegata.
 */
export const PageHero = ({ id, zone, kicker, title, intro, children }: { id: string; zone: string; kicker: string; title: string; intro?: string; children?: ReactNode }) => {
  const { c } = useCopy();
  return (
    <section className={`${zone} relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-44`}>
      <div aria-hidden className="tech-grid" />
      <div className="wrap relative">
        <nav aria-label="Breadcrumb" className="hud mb-8 text-muted-foreground">
          <Link to="/" className="underline-offset-4 hover:underline">{c.pages.home}</Link> <span aria-hidden>/</span> <span aria-current="page">{title}</span>
        </nav>
        <p className="kicker mb-5">{kicker}</p>
        <h1 id={`${id}-title`} className="giant !text-[clamp(3rem,11vw,10rem)]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
};

/** Chiusura delle pagine interne: invito al contatto (CTA primaria + WhatsApp). */
export const NextStep = ({ zone = "zone-deep" }: { zone?: string }) => {
  const { c } = useCopy();
  const t = c.pages.next;
  return (
    <section aria-labelledby="next-title" className={`${zone} aurora relative overflow-hidden border-t border-border py-20 md:py-28`}>
      <div className="wrap relative">
        <h2 id="next-title" className="section-title">{t.title}</h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{t.text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Cta kind="primary" />
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="explore-link">
            <MessageCircle aria-hidden className="h-5 w-5" />
            <span>{t.whatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

/** Struttura comune delle pagine interne. */
const PageShell = ({ children }: { children: ReactNode }) => (
  <>
    <Header />
    <main id="contenuto" tabIndex={-1} className="outline-none">
      {children}
    </main>
    <Footer />
    <WhatsAppFab />
    <CookieBanner />
  </>
);

export default PageShell;
