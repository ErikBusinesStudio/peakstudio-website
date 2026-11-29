import { lazy, Suspense } from "react";
import PageShell, { NextStep, PageHero } from "@/components/peak/PageShell";
import { useCopy } from "@/config/copy";
import { usePageMeta } from "@/hooks/peak";

const Reviews = lazy(() => import("@/components/peak/Reviews"));

const Recensioni = () => {
  const { c } = useCopy();
  const t = c.pages.recensioni;
  usePageMeta(t.metaTitle, t.metaDesc);
  return (
    <PageShell>
      <PageHero id="recensioni" zone="zone-mid" kicker={t.kicker} title={t.title} intro={t.intro} />
      <Suspense fallback={null}>
        <Reviews head={false} />
      </Suspense>
      <NextStep />
    </PageShell>
  );
};

export default Recensioni;
