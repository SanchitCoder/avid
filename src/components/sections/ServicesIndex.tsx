import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { services } from "@/content/services";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { num } from "@/lib/localize";
import { ServicesList } from "./ServicesList";

export async function serviceRows(locale: Locale) {
  return services.map((s, i) => ({
    href: `/services/${s.slug}`,
    number: num(String(i + 1).padStart(2, "0"), locale),
    name: s.name[locale],
    line: s.line[locale],
    preview: <Photo name={s.image} locale={locale} decorative sizes="(min-width: 64rem) 30vw, 1px" className="!absolute inset-0" />,
    thumb: <Photo name={s.image} locale={locale} decorative sizes="(min-width: 64rem) 1px, 7rem" className="cut-left !absolute inset-0" />,
  }));
}

export async function ServicesIndex({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "services" });
  return (
    <section aria-labelledby="services-title" className="section wrap">
      <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} intro={t("intro")} id="services-title" />
      <div className="mt-14"><ServicesList rows={await serviceRows(locale)} view={t("view")} /></div>
    </section>
  );
}
