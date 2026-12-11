/* eslint-disable @next/next/no-img-element */
import { getTranslations } from "next-intl/server";
import { getNetwork } from "@/lib/content";
import { project } from "@/lib/geo";
import type { Locale } from "@/i18n/routing";
import { LazyFrame } from "./LazyFrame";

/** Google Maps embed, or a static drawing of Nepal with a link out to Google Maps. */
export async function OfficeMap({ locale, url, address }: { locale: Locale; url?: string; address?: string }) {
  const t = await getTranslations({ locale, namespace: "contact" });
  if (url) return <LazyFrame src={url} title={t("mapFrame")} className="h-[26rem] bg-paper" />;
  const regions = getNetwork().regions;
  const hq = regions.find((r) => r.headquarters) ?? regions[0];
  const k = project("nepal", hq.latitude, hq.longitude);
  return (
    <figure className="on-dark p-6 sm:p-10">
      <div className="relative aspect-[1000/560]">
        <img src="/maps/nepal.svg" alt="" width={1000} height={560} loading="lazy" className="h-full w-full" />
        <span aria-hidden="true" className="absolute h-5 w-6 -translate-x-1/2 -translate-y-full bg-amber [clip-path:polygon(0_0,100%_0,50%_100%)]" style={{ left: `${k.x / 10}%`, top: `${k.y / 5.6}%` }} />
      </div>
      <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <span>{address ?? t("mapPending")}</span>
        <a className="textlink" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address ?? "Kathmandu, Nepal")}`} target="_blank" rel="noopener noreferrer">{t("mapLink")}</a>
      </figcaption>
    </figure>
  );
}
