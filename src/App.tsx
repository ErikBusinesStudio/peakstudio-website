import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { I18nProvider } from "@/contexts/I18nContext";
import { ContentProvider } from "@/contexts/ContentProvider";
import Index from "./pages/Index.tsx";

const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Legal = lazy(() => import("./pages/Legal.tsx"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe.tsx"));
const Portfolio = lazy(() => import("./pages/Portfolio.tsx"));
const ServicePage = lazy(() => import("./pages/ServicePage.tsx"));
const Servizi = lazy(() => import("./pages/Servizi.tsx"));
const Prezzi = lazy(() => import("./pages/Prezzi.tsx"));
const ChiSono = lazy(() => import("./pages/ChiSono.tsx"));
const Recensioni = lazy(() => import("./pages/Recensioni.tsx"));
const Contatti = lazy(() => import("./pages/Contatti.tsx"));

const Admin = lazy(() => import("./pages/Admin.tsx"));
const AdminLogin = lazy(() => import("./pages/AdminLogin.tsx"));
const ResetPassword = lazy(() => import("./pages/ResetPassword.tsx"));

/**
 * Cambio pagina: riparte dall'alto; con un #sezione (es. /contatti#faq) scorre a quella sezione.
 * La home gestisce da sola i suoi # (vedi Index.tsx).
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (pathname === "/" && hash) return;
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    // le pagine sono caricate in modo pigro: riprovo finché la sezione esiste
    const iv = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 20) {
        window.clearInterval(iv);
        el?.scrollIntoView({ block: "start" });
      }
    }, 100);
    return () => window.clearInterval(iv);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <I18nProvider>
    <ContentProvider>
      <BrowserRouter>
        <ScrollManager />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/cookie" element={<Legal kind="cookie" />} />
            <Route path="/servizi" element={<Servizi />} />
            <Route path="/prezzi" element={<Prezzi />} />
            <Route path="/chi-sono" element={<ChiSono />} />
            <Route path="/recensioni" element={<Recensioni />} />
            <Route path="/contatti" element={<Contatti />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/servizi/:id" element={<ServicePage />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ContentProvider>
  </I18nProvider>
);

export default App;
