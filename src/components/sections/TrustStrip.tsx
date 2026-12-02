import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { internationalClients, malls, nationalClients } from "@/content/portfolio";
import { Wordmark } from "@/components/ui/Wordmark";
import { logoFor } from "@/lib/logos";
import { Marquee } from "./Marquee";

export async function TrustStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "trust" });
  const marks = (list: typeof malls) => list.map((p) => <Wordmark key={p.slug} name={p.name} logo={logoFor(p.slug)} />);
  return (
    <section aria-labelledby="trust-title" className="bg-paper pt-12 pb-6">
      <h2 id="trust-title" className="wrap display t-4 mb-6">{t("title")}</h2>
      <Marquee rows={[
        { label: t("malls"), items: marks(malls), duration: 80 },
        { label: t("clients"), items: marks([...nationalClients, ...internationalClients]), duration: 150, reverse: true },
      ]} />
    </section>
  );
}
