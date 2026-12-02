"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { track } from "@/lib/analytics";
import { Arrow } from "@/components/ui/Arrow";
import { LazyFrame } from "./LazyFrame";

function embedUrl(raw: string) {
  const url = new URL(raw);
  if (url.hostname.endsWith("calendly.com")) {
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("embed_type", "Inline");
    if (typeof window !== "undefined") url.searchParams.set("embed_domain", window.location.hostname);
  } else {
    url.searchParams.set("embed", "true");
  }
  return url.toString();
}

/** Optional Cal.com or Calendly calendar, shown under the consultation form choices. */
export function Booking({ url }: { url?: string }) {
  const t = useTranslations("contact");

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin.endsWith("calendly.com") && e.data?.event === "calendly.event_scheduled") track("booking_scheduled", { provider: "calendly" });
      if (e.origin.endsWith("cal.com") && /bookingSuccessful/.test(String(e.data?.type ?? e.data?.fullType ?? ""))) track("booking_scheduled", { provider: "cal" });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!url || !URL.canParse(url)) return null;
  return (
    <div className="mt-12">
      <p className="text-sm text-slate-600">{t("bookingLoad")}</p>
      <LazyFrame src={embedUrl(url)} title={t("bookingFrame")} className="mt-3 h-[44rem] border border-line bg-paper" />
      <a href={url} target="_blank" rel="noopener noreferrer" data-track="booking_open" data-label="new-tab" className="textlink mt-4">{t("bookingOpen")} <Arrow /></a>
    </div>
  );
}
