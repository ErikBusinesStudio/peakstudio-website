import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCopy } from "@/config/copy";

const KEY = "peak-cookie-consent";

const CookieBanner = () => {
  const { c } = useCopy();
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      setShow(!window.sessionStorage.getItem(KEY));
    } catch {
      setShow(true);
    }
  }, []);
  useEffect(() => {
    if (!show) return;
    document.documentElement.dataset.cookie = "open";
    return () => { delete document.documentElement.dataset.cookie; };
  }, [show]);
  const dismiss = () => {
    try { window.sessionStorage.setItem(KEY, "seen"); } catch { /* ignore */ }
    setShow(false);
  };
  if (!show) return null;
  return (
    <div role="region" aria-label={c.cookie.label} className="zone-snow fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-border p-4 shadow-2xl md:inset-x-auto md:right-6 md:max-w-md md:p-5">
      <p className="text-sm">
        {c.cookie.text}{" "}
        <Link to="/cookie" className="font-semibold underline underline-offset-4">{c.cookie.more}</Link>
      </p>
      <div className="mt-4 flex">
        <button type="button" onClick={dismiss} className="btn btn-primary !min-h-[44px] flex-1 !px-4 !text-sm">{c.cookie.accept}</button>
      </div>
    </div>
  );
};

export default CookieBanner;
