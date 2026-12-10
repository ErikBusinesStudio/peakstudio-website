# Peak Studio – regole tecniche

- All variable business data (delivery days, prices, services, portfolio, legal data, altimeter camps) lives in `src/config/site.ts`; components must read from it, never hardcode. Why: one source of truth for promises and prices.
- All visible copy lives in `src/config/copy.ts` with matching `it` and `en` keys, read via `useCopy()`. Why: the IT/EN toggle must translate everything, including meta and alt.
- Section backgrounds/text use `.zone-*` classes in `index.css` that redefine tokens per zone. Why: guarantees AA contrast as the page shifts from snow to deep blue.
- Heavy visual effects live in `src/components/peak/fx/`, are lazy-loaded, pause outside the viewport and are disabled with prefers-reduced-motion. Why: keep Lighthouse mobile ≥ 90.
- Only two CTA kinds exist (`Cta` primary/secondary); don't add other CTA variants. Exception requested by the owner: the fixed WhatsApp button (`WhatsAppFab`, bottom-left, appears after the hero). Why: explicit product rule.
- Rules in `src/config/site.ts` are covered by `src/test/site-rules.test.ts`; update tests when values change.
- Service detail pages (`/servizi/:id`) read structure/copy from `src/config/servizi-dettaglio.ts`; the portfolio page (`/portfolio`) reads `CASI_PORTFOLIO`/`CATEGORIE_PORTFOLIO`. Why: adding a service or project needs only config edits.
- The public site shows no prices (no price list, quote builder or amounts in copy/FAQ); price data stays in `site.ts` only for internal use. Why: owner decision, quotes are given directly to the client.
- The private admin panel (`/admin`, Italian only, exempt from copy.ts) is gated by the `admin` role in `user_roles`; editable prices/portfolio (overrides in `portfolio`, added projects with embedded WebP data-URL images in `portfolio_nuovi`, since public storage buckets are blocked in this workspace) are stored in `site_content` and applied over `site.ts` defaults at startup via `src/config/overrides.ts`. Why: owner edits without code, site.ts stays the fallback.
