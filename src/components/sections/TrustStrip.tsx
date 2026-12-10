import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Wordmark } from "@/components/ui/Wordmark";
import { getProjects, type Project } from "@/lib/content";
import { Marquee } from "./Marquee";

export async function TrustStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "trust" });
  const projects = getProjects();
  const marks = (list: Project[]) => list.map((p) => <Wordmark key={p.slug} name={p.name} logo={p.logo} />);
  const rows = [
    { label: t("malls"), items: marks(projects.filter((p) => p.category === "mall")), duration: 80 },
    { label: t("clients"), items: marks(projects.filter((p) => p.category === "national" || p.category === "international")), duration: 150, reverse: true },
  ].filter((r) => r.items.length);
  return (
    <section aria-labelledby="trust-title" className="bg-paper pt-12 pb-6">
      <h2 id="trust-title" className="wrap display t-4 mb-6">{t("title")}</h2>
      <Marquee rows={rows} />
    </section>
  );
}
