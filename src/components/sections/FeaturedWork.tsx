import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { malls, retailBrands, retailGroups } from "@/content/portfolio";
import { Arrow } from "@/components/ui/Arrow";
import { SectionHead } from "@/components/ui/SectionHead";
import { Wordmark } from "@/components/ui/Wordmark";
import { logoFor } from "@/lib/logos";
import { num } from "@/lib/localize";

export async function FeaturedWork({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "work" });
  return (
    <section aria-labelledby="work-title" className="section bg-paper">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} intro={t("intro")} id="work-title" />

        <h3 className="label mt-16 flex justify-between border-b border-slate pb-3"><span>{t("malls")}</span><span>{num(malls.length, locale)}</span></h3>
        <ol className="grid sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-3">
          {malls.map((m, i) => (
            <li key={m.slug} className="flex items-baseline gap-4 border-b border-line py-5">
              <span aria-hidden="true" className="label w-6 shrink-0 text-slate-600">{num(String(i + 1).padStart(2, "0"), locale)}</span>
              <span>
                <span className="display t-3 block"><MallName name={m.name} logo={logoFor(m.slug)} /></span>
                {m.location && <span className="block text-sm text-slate-600">{m.location[locale]}</span>}
              </span>
            </li>
          ))}
        </ol>

        <h3 className="label mt-20 flex justify-between border-b border-slate pb-3"><span>{t("brands")}</span><span>{num(retailBrands.length, locale)}</span></h3>
        <div>
          {Object.values(retailGroups).map((group) => (
            <div key={group.en} className="grid gap-x-8 gap-y-4 border-b border-line py-7 lg:grid-cols-12">
              <h4 className="font-semibold lg:col-span-3">{group[locale]}</h4>
              <ul className="flex flex-wrap items-center gap-x-9 gap-y-4 text-lg lg:col-span-9">
                {retailBrands.filter((b) => b.group === group).map((b) => <li key={b.slug}><Wordmark name={b.name} logo={logoFor(b.slug)} /></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/work" data-track="cta_click" data-label="home-portfolio" className="btn btn-slate">{t("full")} <Arrow /></Link>
          <p className="text-sm text-slate-600">{t("trademarks")}</p>
        </div>
      </div>
    </section>
  );
}

/* Mall names set large in the display face, unless a real logo exists. */
function MallName({ name, logo }: { name: string; logo?: string }) {
  return logo ? <Wordmark name={name} logo={logo} /> : <span lang="en">{name}</span>;
}
