import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, ExternalLink, PenLine, Quote, Star } from "lucide-react";
import { useCopy } from "@/config/copy";
import { RECENSIONI } from "@/config/site";
import { useRevealOnce } from "@/hooks/peak";
import SectionHead from "./SectionHead";

type Review = { id: string; name: string; role: string; text: string; rating: number };

const Stars = ({ n, size = "h-4 w-4" }: { n: number; size?: string }) => (
  <span className="flex gap-0.5" aria-hidden>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} className={`${size} ${i <= n ? "fill-[hsl(var(--cyan))] text-[hsl(var(--cyan))]" : "text-muted-foreground/40"}`} />
    ))}
  </span>
);

/**
 * Recensioni vere: mostra solo quelle approvate da /admin (tabella `reviews`).
 * Le recensioni nuove arrivano in coda "pending" e compaiono dopo l'approvazione.
 */
/**
 * compact = versione per la home: voto medio + ultime 3 recensioni + link alla pagina /recensioni.
 * Senza recensioni approvate non mostra statistiche a zero.
 * head = false quando il titolo è già nell'intestazione della pagina.
 */
const Reviews = ({ compact = false, head = true }: { compact?: boolean; head?: boolean }) => {
  const { c, lang } = useCopy();
  const r = c.reviews;
  const [list, setList] = useState<Review[]>([]);
  const [ratings, setRatings] = useState<number[]>([]);
  const [f, setF] = useState({ name: "", role: "", text: "", rating: 5, consent: false, trap: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error" | "invalid">("idle");
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = useRevealOnce(gridRef);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { data } = await supabase
          .from("reviews")
          .select("id,name,role,text,rating")
          .eq("status", "approved")
          .order("created_at", { ascending: false })
          .limit(compact ? 3 : 30);
        if (alive && data) setList(data as Review[]);
        const all = await supabase.from("reviews").select("rating").eq("status", "approved").limit(1000);
        if (alive && all.data) setRatings(all.data.map((x: { rating: number }) => x.rating));
      } catch {
        /* senza rete la sezione mostra solo il modulo */
      }
    })();
    return () => { alive = false; };
  }, [compact]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (f.trap) return; // campo trappola per i bot
    if (!f.name.trim() || f.text.trim().length < 10 || !f.consent) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.functions.invoke("submit-review", {
        body: { name: f.name.trim(), role: f.role.trim() || (lang === "en" ? "Client" : "Cliente"), text: f.text.trim(), rating: f.rating },
      });
      if (error) throw error;
      setStatus("ok");
      setF({ name: "", role: "", text: "", rating: 5, consent: false, trap: "" });
    } catch {
      setStatus("error");
    }
  };

  const total = ratings.length;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, v: ratings.filter((x) => x === n).length }));
  const avg = total ? ratings.reduce((a, b) => a + b, 0) / total : 0;
  const nf = (n: number) => n.toLocaleString(lang === "en" ? "en-GB" : "it-IT", { maximumFractionDigits: 1, minimumFractionDigits: 1 });

  const links = [
    { href: RECENSIONI.google, label: r.google },
    { href: RECENSIONI.trustpilot, label: r.trustpilot },
  ].filter((l) => l.href);

  const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((w) => w.charAt(0)).join("").toUpperCase();

  const input = "mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--cyan))]";

  return (
    <section id="recensioni" aria-labelledby="recensioni-title" className={`zone-mid ${compact ? "pb-10 pt-20 md:pb-12 md:pt-28" : "py-24 md:py-32"}`}>
      <div className="wrap">
        {head && <SectionHead id="recensioni" kicker={r.kicker} quota={2650} title={r.title} intro={compact ? undefined : r.intro} />}

        {/* riepilogo: compare solo quando c'è almeno un voto, in un'unica fascia */}
        {total > 0 && (
          <div className={`surface grid gap-8 p-6 md:p-8 md:items-center ${compact ? "md:grid-cols-[1fr_auto]" : "md:grid-cols-[auto_1fr_auto] md:gap-12"}`}>
            <div className="flex items-center gap-5">
              <p className="font-display text-7xl font-extrabold leading-none tracking-tight">{nf(avg)}</p>
              <div>
                <p className="sr-only">{r.avg}</p>
                <Stars n={Math.round(avg)} size="h-5 w-5" />
                <p className="mt-1.5 text-sm text-muted-foreground">{r.count(total)}</p>
              </div>
            </div>
            {!compact && (
              <ul className="space-y-1.5" aria-label={r.chartTitle}>
                {dist.map(({ n, v }) => (
                  <li key={n} className="flex items-center gap-3 text-sm">
                    <span className="flex w-8 shrink-0 items-center gap-1 tabular-nums">{n}<Star aria-hidden className="h-3.5 w-3.5 fill-[hsl(var(--cyan))] text-[hsl(var(--cyan))]" /></span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted/60" aria-hidden>
                      <span className="block h-full rounded-full bg-[hsl(var(--cyan))] transition-[width] duration-700" style={{ width: `${(v / total) * 100}%` }} />
                    </span>
                    <span className="w-6 shrink-0 text-right tabular-nums text-muted-foreground">{v}<span className="sr-only"> {r.star(n)}</span></span>
                  </li>
                ))}
              </ul>
            )}
            {compact ? (
              <Link to="/recensioni" className="explore-link inline-flex justify-self-start">
                <span>{c.pages.teaser.reviewsLink}</span>
                <ArrowUpRight aria-hidden className="h-5 w-5" />
              </Link>
            ) : (
              <a href="#scrivi" className="btn btn-primary justify-self-start">
                <PenLine aria-hidden className="h-5 w-5" />{r.write}
              </a>
            )}
          </div>
        )}

        <div ref={gridRef} className={total > 0 ? "mt-5" : ""}>
          {list.length > 0 ? (
            <ul className="flex flex-wrap justify-center gap-5">
              {list.map((x, i) => (
                <li
                  key={x.id}
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className={`reveal ${shown ? "is-in" : ""} surface flex w-full flex-col p-6 md:w-[calc(50%-0.625rem)] md:p-7 lg:w-[calc((100%-2.5rem)/3)]`}
                >
                  <div className="flex items-center justify-between">
                    <p className="sr-only">{r.star(x.rating)}</p>
                    <Stars n={x.rating} />
                    <Quote aria-hidden className="h-8 w-8 text-[hsl(var(--cyan))] opacity-50" />
                  </div>
                  <blockquote className="mt-4 flex-1 break-words text-base leading-relaxed md:text-lg">{x.text}</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                    <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--cyan))] font-display font-extrabold text-[hsl(var(--deep-900))]">{initials(x.name)}</span>
                    <p className="min-w-0 leading-tight">
                      <span className="block font-semibold">{x.name}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{x.role}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="surface flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <p className="max-w-xl text-lg text-muted-foreground">{r.empty}</p>
              {compact ? (
                <Link to="/recensioni" className="explore-link inline-flex shrink-0">
                  <span>{r.write}</span>
                  <ArrowUpRight aria-hidden className="h-5 w-5" />
                </Link>
              ) : (
                <a href="#scrivi" className="btn btn-primary shrink-0"><PenLine aria-hidden className="h-5 w-5" />{r.write}</a>
              )}
            </div>
          )}
        </div>

        {!compact && <>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground" aria-label={r.stepsTitle}>
          {r.trust.map((t: string) => (
            <li key={t} className="inline-flex items-center gap-2"><BadgeCheck aria-hidden className="h-4 w-4 text-[hsl(var(--cyan))]" />{t}</li>
          ))}
        </ul>

        <div id="scrivi" className="surface mt-12 grid scroll-mt-28 gap-8 p-6 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-extrabold">{r.formTitle}</h3>
            <p className="mt-2 text-muted-foreground">{r.formIntro}</p>
            <p className="mt-3 text-sm text-muted-foreground">{r.pending}</p>
            {links.length > 0 && (
              <div className="mt-6">
                <p className="hud text-muted-foreground">{r.also}</p>
                <ul className="mt-2">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4">
                        {l.label}
                        <ExternalLink aria-hidden className="h-4 w-4" />
                        <span className="sr-only">({r.outbound})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <form onSubmit={submit} className="space-y-4 lg:col-span-8" noValidate>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold">
                {r.name}
                <input className={input} value={f.name} maxLength={100} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} required />
              </label>
              <label className="block text-sm font-semibold">
                {r.role}
                <input className={input} value={f.role} maxLength={100} onChange={(e) => setF({ ...f, role: e.target.value })} />
              </label>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold">{r.rating}</legend>
              <div className="mt-1.5 flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={f.rating === n}
                    aria-label={r.star(n)}
                    onClick={() => setF({ ...f, rating: n })}
                    className="flex h-11 w-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--cyan))]"
                  >
                    <Star aria-hidden className={`h-7 w-7 transition-colors ${n <= f.rating ? "fill-[hsl(var(--cyan))] text-[hsl(var(--cyan))]" : "text-muted-foreground/50"}`} />
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block text-sm font-semibold">
              {r.text}
              <textarea className={`${input} min-h-[120px]`} value={f.text} maxLength={500} onChange={(e) => setF({ ...f, text: e.target.value })} required />
            </label>

            {/* trappola anti-bot: invisibile alle persone */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Sito web<input tabIndex={-1} autoComplete="off" value={f.trap} onChange={(e) => setF({ ...f, trap: e.target.value })} /></label>
            </div>

            <label className="flex min-h-[44px] items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
              <span>{r.consent}</span>
            </label>

            <div role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
              {status === "ok" && <p className="font-semibold">{r.ok}</p>}
              {status === "error" && <p className="text-destructive">{r.err}</p>}
              {status === "invalid" && <p className="text-destructive">{r.invalid}</p>}
            </div>

            <button type="submit" disabled={status === "loading"} className="btn btn-primary">
              {status === "loading" ? r.sending : r.send}
            </button>
          </form>
        </div>
        </>}
      </div>
    </section>
  );
};

export default Reviews;
