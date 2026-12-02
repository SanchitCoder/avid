import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { globalHubs, nepalRegions } from "@/content/company";
import { mapPoints } from "@/content/map-points";
import { SectionHead } from "@/components/ui/SectionHead";
import { NetworkMap } from "./NetworkMap";

export async function NetworkSection({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "network" });
  const nepal = nepalRegions.map((r) => ({ id: r.id, name: r.name[locale], hq: r.hq, ...mapPoints.nepal[r.id] }));
  const world = [
    { id: "kathmandu", name: nepalRegions[0].name[locale], hq: true, ...mapPoints.world.kathmandu },
    ...globalHubs.map((h) => ({ id: h.id, name: h.name[locale], hq: false, ...mapPoints.world[h.id] })),
  ];
  return (
    <section id="network" aria-labelledby="network-title" className="on-ink section">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} intro={t("intro")} id="network-title" size="t-1" />
        <div className="mt-12 lg:ml-[8%]"><NetworkMap nepal={nepal} world={world} /></div>
      </div>
    </section>
  );
}
