import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { useCopy } from "@/config/copy";
import { CONTATTI, whatsappUrl } from "@/config/site";
import SectionHead from "./SectionHead";

/** Vetta della home: contatto rapido (WhatsApp, telefono, email) + link al modulo completo su /contatti. */
const HomeEnd = () => {
  const { c } = useCopy();
  const t = c.pages.teaser;
  return (
    <section id="contatti" aria-labelledby="contatti-title" className="zone-deep aurora relative overflow-hidden py-24 md:py-32">
      <div className="wrap relative">
        <SectionHead id="contatti" kicker={t.endKicker} quota={4000} title={t.endTitle} intro={t.endText} />
        <div className="flex flex-wrap gap-3">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MessageCircle aria-hidden className="h-5 w-5 shrink-0" />
            <span>{t.whatsapp}</span>
          </a>
          <Link to="/contatti" className="explore-link">
            <span>{t.formLink}</span>
            <ArrowUpRight aria-hidden className="h-5 w-5" />
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          <li>
            <a href={`tel:${CONTATTI.telefono.replace(/\s/g, "")}`} className="inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4">
              <Phone aria-hidden className="h-5 w-5" />{CONTATTI.telefono}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTATTI.email}`} className="inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4">
              <Mail aria-hidden className="h-5 w-5" />{CONTATTI.email}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default HomeEnd;
