import { lazy, Suspense, useEffect, useState } from "react";
import Header from "@/components/peak/Header";
import Hero from "@/components/peak/Hero";
import TrustStrip from "@/components/peak/TrustStrip";
import Services from "@/components/peak/Services";
import Works from "@/components/peak/Works";
import PricingTeaser from "@/components/peak/PricingTeaser";
import HomeEnd from "@/components/peak/HomeEnd";
import Explore from "@/components/peak/Explore";
import Footer from "@/components/peak/Footer";
import Altimeter from "@/components/peak/Altimeter";
import CookieBanner from "@/components/peak/CookieBanner";
import WhatsAppFab from "@/components/peak/WhatsAppFab";
import Crevasse from "@/components/peak/fx/Crevasse";
import Marquee from "@/components/peak/fx/Marquee";
import Preloader from "@/components/peak/fx/Preloader";
import { useNavigate } from "react-router-dom";
import { isFinePointer, useReducedMotion, usePageMeta } from "@/hooks/peak";

const Cursor = lazy(() => import("@/components/peak/fx/Cursor"));
const Avalanche = lazy(() => import("@/components/peak/fx/Avalanche"));
const Reviews = lazy(() => import("@/components/peak/Reviews"));

/**
 * Vecchi link alle sezioni che ora hanno una pagina propria (es. /#prezzi inviato su WhatsApp):
 * li porto alla pagina nuova invece di lasciarli sulla home.
 */
const VECCHIE_SEZIONI: Record<string, string> = {
  prezzi: "/prezzi",
  disgelo: "/prezzi#disgelo",
  processo: "/servizi#processo",
  "chi-sono": "/chi-sono",
  faq: "/contatti#faq",
  contatti: "/contatti",
};

const Index = () => {
  usePageMeta();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => { setFine(isFinePointer()); }, []);
  // arrivo con /#sezione: se la sezione ora è una pagina vado lì, altrimenti scorro alla sezione
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    if (VECCHIE_SEZIONI[id]) {
      navigate(VECCHIE_SEZIONI[id], { replace: true });
      return;
    }
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [navigate]);

  return (
    <>
      {!reduced && <Preloader />}
      <Header />
      <Altimeter />
      <main id="contenuto" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustStrip />
        <Marquee />
        <Services more />
        <Crevasse from="zone-ice-2" to="zone-mid" />
        <Works />
        <Suspense fallback={null}>
          <Reviews compact />
        </Suspense>
        <PricingTeaser />
        <Explore />
        <Crevasse from="zone-mid" to="zone-deep" />
        <HomeEnd />
      </main>
      <Footer />
      <WhatsAppFab />
      <CookieBanner />
      <Suspense fallback={null}>
        {fine && !reduced && <Cursor />}
        {!reduced && <Avalanche />}
      </Suspense>
    </>
  );
};

export default Index;
