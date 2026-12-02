import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { services } from "@/content/services";
import { widerCapabilities } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Arrow } from "@/components/ui/Arrow";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { resolveLocale } from "@/lib/params";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/services", title: t("servicesTitle"), description: t("servicesDescription") });
}

export default async function Services({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.services") }]} kicker={t("overview.kicker")} title={t("overview.title")} intro={t("overview.intro")} dark />
      <ol className="wrap py-8">
        {services.map((s, i) => (
          <li key={s.slug} className="grid items-center gap-x-8 gap-y-6 border-b border-line py-14 lg:grid-cols-12">
            <Photo name={s.image} locale={locale} sizes="(min-width: 64rem) 40vw, 100vw" className={`cut-corner aspect-[3/2] lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`} />
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
              <p aria-hidden="true" className="label">{num(String(i + 1).padStart(2, "0"), locale)}</p>
              <h2 className="display t-2 mt-3">{s.name[locale]}</h2>
              <p className="lede mt-4 max-w-[46ch]">{s.intro[locale]}</p>
              <ul className="tri-list mt-5 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {s.groups.map((g) => <li key={g.title.en}>{g.title[locale]}</li>)}
              </ul>
              <Link href={`/services/${s.slug}`} className="btn btn-line mt-7">{t("services.view")}<span className="sr-only">: {s.name[locale]}</span> <Arrow /></Link>
            </div>
          </li>
        ))}
      </ol>
      <section aria-labelledby="wider-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead index={7} locale={locale} kicker={t("overview.kicker")} title={t("overview.wider")} id="wider-title" />
          <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-8 lg:ml-[25%]">
            {widerCapabilities.map((c) => <li key={c.en} className="display t-4 flex items-center gap-4 border-b border-slate py-4"><span aria-hidden="true" className="tri" />{c[locale]}</li>)}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
