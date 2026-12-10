import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SectionHead } from "@/components/ui/SectionHead";
import { getNetwork, type Place } from "@/lib/content";
import { project } from "@/lib/geo";
import { num } from "@/lib/localize";
import { NetworkMap } from "./NetworkMap";

export async function NetworkSection({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "network" });
  const { regions, hubs } = getNetwork();
  const at = (map: "nepal" | "world") => (p: Place) => ({ id: p.id, name: p.name[locale], hq: Boolean(p.headquarters), anchor: p.label, ...project(map, p.latitude, p.longitude) });
  const hq = regions.find((r) => r.headquarters) ?? regions[0];
  const nepal = regions.map(at("nepal"));
  const world = [{ ...hq, headquarters: true }, ...hubs].map(at("world"));
  return (
    <section id="network" aria-labelledby="network-title" className="on-ink section">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} intro={t("intro")} id="network-title" size="t-1" />
        <div className="mt-12 lg:ml-[8%]"><NetworkMap nepal={nepal} world={world} counts={{ nepal: num(regions.length, locale), world: num(hubs.length, locale) }} /></div>
      </div>
    </section>
  );
}
