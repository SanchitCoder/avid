import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { allProjects, type Project } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PortfolioTabs } from "@/components/pages/PortfolioTabs";
import { Wordmark } from "@/components/ui/Wordmark";
import { logoFor } from "@/lib/logos";
import { resolveLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/work", title: t("workTitle"), description: t("workDescription") });
}

/** A typographic entry. It grows a case-study disclosure once the data exists. */
async function Entry({ project: p, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "work" });
  const detail = (["challenge", "approach", "outcome"] as const).filter((k) => p.caseStudy[k]);
  const sub = (p.location ?? p.group)?.[locale];
  const mall = p.category === "mall";
  const row = p.category === "national" || p.category === "international";
  return (
    <article className={mall ? "flex h-full min-h-40 flex-col justify-between gap-6 p-6 md:min-h-52" : row ? "py-5" : "flex h-full min-h-28 flex-col justify-center p-4"}>
      {mall && <span aria-hidden="true" className="tri" />}
      <div className={row ? "flex flex-wrap items-baseline justify-between gap-x-4" : ""}>
        <h3 className={mall ? "display t-3" : row ? "text-lg" : "text-base"}>
          {mall && !logoFor(p.slug) ? <span lang="en">{p.name}</span> : <Wordmark name={p.name} logo={logoFor(p.slug)} />}
        </h3>
        {sub && <p className="mt-1 text-sm text-slate-600">{sub}</p>}
      </div>
      {detail.length > 0 && (
        <details>
          <summary className="textlink">{t("caseStudy")}</summary>
          <dl>{detail.map((k) => <div key={k} className="mt-3"><dt className="label">{t(k)}</dt><dd>{p.caseStudy[k]![locale]}</dd></div>)}</dl>
        </details>
      )}
    </article>
  );
}

export default async function Work({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.work") }]} kicker={t("work.kicker")} title={t("work.pageTitle")} intro={t("work.pageIntro")} image="work" />
      <section aria-label={t("work.filter")} className="wrap section !pt-12">
        <PortfolioTabs cards={allProjects.map((p) => ({ slug: p.slug, category: p.category, node: <Entry project={p} locale={locale} /> }))} />
        <p className="text-sm text-slate-600">{t("work.trademarks")}</p>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
