"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const KEY = "avid-consent";
const EVENT = "avid:consent";
type Choice = "granted" | "denied" | "unset" | "unknown";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const read = (): Choice => (localStorage.getItem(KEY) as Choice | null) ?? "unset";
const write = (value: "granted" | "denied" | null) => {
  if (value) localStorage.setItem(KEY, value);
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
};

function inject(id: string, src: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Minimal banner. GA4 and Hotjar are only ever injected after "Accept". */
export function Consent({ gaId, hotjarId }: { gaId?: string; hotjarId?: string }) {
  const t = useTranslations("consent");
  const choice = useSyncExternalStore(subscribe, read, (): Choice => "unknown");

  useEffect(() => {
    if (choice !== "granted") return;
    if (gaId && !window.gtag) {
      window.dataLayer = window.dataLayer ?? [];
      window.gtag = function gtag() {
        // gtag.js expects the arguments object itself.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId);
      inject("ga4", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
    }
    if (hotjarId && !window.hj) {
      const hj: NonNullable<Window["hj"]> = (...args: unknown[]) => { (hj.q = hj.q ?? []).push(args); };
      window.hj = hj;
      window._hjSettings = { hjid: Number(hotjarId), hjsv: 6 };
      inject("hotjar", `https://static.hotjar.com/c/hotjar-${encodeURIComponent(hotjarId)}.js?sv=6`);
    }
  }, [choice, gaId, hotjarId]);

  if (choice !== "unset") return null;
  return (
    <section aria-label={t("title")} className="on-dark fixed inset-x-3 bottom-3 z-50 max-w-xl border-t-4 border-amber p-5 shadow-2xl sm:left-5 sm:right-auto">
      <h2 className="label text-amber">{t("title")}</h2>
      <p className="mt-2 text-sm">{t("body")} <Link href="/cookies" className="underline">{t("policy")}</Link></p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => write("granted")} className="btn btn-amber !min-h-11">{t("accept")}</button>
        <button type="button" onClick={() => write("denied")} className="btn btn-line !min-h-11">{t("decline")}</button>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ label, className }: { label: string; className: string }) {
  return (
    <button type="button" className={className} onClick={() => { const had = localStorage.getItem(KEY) === "granted"; write(null); if (had) window.location.reload(); }}>
      {label}
    </button>
  );
}
