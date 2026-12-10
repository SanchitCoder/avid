import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PortfolioTabs } from "@/components/pages/PortfolioTabs";
import { Photo } from "@/components/ui/Photo";
import { Wordmark } from "@/components/ui/Wordmark";
import { getProjects, getSettings, type Project } from "@/lib/content";
import { resolveLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/work", title: t("workTitle"), description: t("workDescription") });
}

/** Logo and name; "What we did" and photos appear once they are filled in the CMS. */
async function Entry({ project: p, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "work" });
  const mall = p.category === "mall";
  const row = p.category === "national" || p.category === "international";
  const photos = p.photos.filter((x) => x.image);
  const sub = p.location[locale] || (p.group && p.group !== "none" ? t(p.group === "fashion" ? "groupFashion" : p.group === "food" ? "groupFood" : "groupLifestyle") : "");
  return (
    <article className={mall ? "flex h-full min-h-40 flex-col justify-between gap-6 p-6 md:min-h-52" : row ? "py-5" : "flex h-full min-h-28 flex-col justify-center p-4"}>
      {mall && !p.logo && <span aria-hidden="true" className="tri" />}
      {p.logo && <Wordmark name={p.name} logo={p.logo} className="self-start" />}
      <div className={row && !p.logo ? "flex flex-wrap items-baseline justify-between gap-x-4" : ""}>
        <h3 className={mall ? "display t-3" : row ? "text-lg" : "text-base"}>
          {mall ? <span lang="en">{p.name}</span> : <Wordmark name={p.name} />}
        </h3>
        {sub && <p className="mt-1 text-sm text-slate-600">{sub}</p>}
      </div>
      {(p.whatWeDid[locale] || photos.length > 0) && (
        <details>
          <summary className="textlink">{t("whatWeDid")}</summary>
          {p.whatWeDid[locale].split(/\n{2,}/).filter(Boolean).map((text, i) => <p key={i} className="mt-3">{text}</p>)}
          {photos.length > 0 && (
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {photos.map((photo, i) => <li key={i}><Photo src={photo.image} alt={photo.alt[locale]} sizes="(min-width: 48rem) 20vw, 50vw" className="aspect-[4/3]" /></li>)}
            </ul>
          )}
        </details>
      )}
    </article>
  );
}

export default async function Work({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const settings = getSettings();
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.work") }]} kicker={t("work.kicker")} title={t("work.pageTitle")} intro={t("work.pageIntro")} image={{ src: settings.workImage, alt: settings.workImageAlt[locale] }} />
      <section aria-label={t("work.filter")} className="wrap section !pt-12">
        <PortfolioTabs cards={getProjects().map((p) => ({ slug: p.slug, category: p.category, node: <Entry project={p} locale={locale} /> }))} />
        <p className="text-sm text-slate-600">{t("work.trademarks")}</p>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
