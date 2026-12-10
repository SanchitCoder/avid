import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getServices } from "@/lib/content";
import { num } from "@/lib/localize";
import { ServicesList } from "./ServicesList";

export function serviceRows(locale: Locale) {
  return getServices().map((s, i) => ({
    href: `/services/${s.slug}`,
    number: num(String(i + 1).padStart(2, "0"), locale),
    name: s.name[locale],
    line: s.line[locale],
    preview: <Photo src={s.image} alt="" sizes="(min-width: 64rem) 30vw, 1px" className="!absolute inset-0" />,
    thumb: <Photo src={s.image} alt="" sizes="(min-width: 64rem) 1px, 7rem" className="cut-left !absolute inset-0" />,
  }));
}

export async function ServicesIndex({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "services" });
  return (
    <section aria-labelledby="services-title" className="section wrap">
      <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} intro={t("intro")} id="services-title" />
      <div className="mt-14"><ServicesList rows={serviceRows(locale)} view={t("view")} /></div>
    </section>
  );
}
