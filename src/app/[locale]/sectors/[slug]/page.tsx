import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getSector, sectors } from "@/content/sectors";
import { getService } from "@/content/services";
import { malls, nationalClients, pickProjects, retailBrands } from "@/content/portfolio";
import { PageHero } from "@/components/sections/PageHero";
import { CapabilityGroups } from "@/components/sections/CapabilityGroups";
import { CtaBand } from "@/components/sections/CtaBand";
import { Arrow } from "@/components/ui/Arrow";
import { SectionHead } from "@/components/ui/SectionHead";
import { Wordmark } from "@/components/ui/Wordmark";
import { logoFor } from "@/lib/logos";
import { resolveLocale } from "@/lib/params";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sectors.map((s) => ({ slug: s.slug }));

/* Only sectors where the client's lists clearly belong. */
const portfolioBySector: Record<string, ReturnType<typeof pickProjects>> = {
  retail: [...malls, ...retailBrands],
  hospitality: nationalClients.filter((p) => !["Wai Wai City", "Imago Dei", "The Factory"].includes(p.name)),
  healthcare: pickProjects("Max Healthcare"),
};

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const sector = getSector((await params).slug);
  if (!sector) notFound();
  return { locale, sector };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, sector } = await load(params);
  return pageMetadata({ locale, path: `/sectors/${sector.slug}`, title: sector.name[locale], description: sector.intro[locale] });
}

export default async function SectorPage({ params }: Props) {
  const { locale, sector: s } = await load(params);
  const t = await getTranslations({ locale });
  const portfolio = portfolioBySector[s.slug] ?? [];
  const relatedServices = s.services.map(getService).filter((x) => x !== undefined);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.sectors") }, { name: s.name[locale] }]} kicker={`${t("sectors.label")}: ${s.name[locale]}`} title={s.headline[locale]} intro={s.intro[locale]} image={s.image} dark />
      <ul className="wrap grid border-b border-line sm:grid-cols-2 lg:grid-cols-4">
        {s.highlights.map((h) => <li key={h.en} className="display t-4 flex items-start gap-3 py-8 pr-6"><span aria-hidden="true" className="tri mt-2.5" />{h[locale]}</li>)}
      </ul>
      <section aria-labelledby="cap-title" className="section wrap">
        <SectionHead index={1} locale={locale} kicker={s.name[locale]} title={t("sectors.capabilities")} id="cap-title" />
        <div className="mt-12"><CapabilityGroups locale={locale} groups={s.groups} /></div>
      </section>
      <section aria-labelledby="svc-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead index={2} locale={locale} kicker={s.name[locale]} title={t("sectors.relatedServices")} id="svc-title" />
          <ol className="mt-12 lg:ml-[25%]">
            {relatedServices.map((svc, i) => (
              <li key={svc.slug} className="group relative flex items-baseline gap-5 border-t border-slate py-6">
                <span aria-hidden="true" className="label">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                <div className="grow">
                  <h3 className="display t-3"><Link href={`/services/${svc.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-amber group-hover:underline-offset-8">{svc.name[locale]}</Link></h3>
                  <p className="mt-1">{svc.line[locale]}</p>
                </div>
                <Arrow />
              </li>
            ))}
          </ol>
          {portfolio.length > 0 && (
            <div className="mt-20 grid gap-x-8 gap-y-6 border-t border-slate pt-6 lg:grid-cols-12">
              <h3 className="label lg:col-span-3">{t("servicePage.portfolio")}</h3>
              <div className="lg:col-span-9">
                <ul className="flex flex-wrap items-center gap-x-9 gap-y-4 text-lg">{portfolio.map((p) => <li key={p.slug}><Wordmark name={p.name} logo={logoFor(p.slug)} /></li>)}</ul>
                <Link href="/work" className="textlink mt-6">{t("work.full")} <Arrow /></Link>
              </div>
            </div>
          )}
          <nav aria-label={t("nav.sectors")} className="mt-16 lg:ml-[25%]">
            <ul className="flex flex-wrap gap-x-8">{sectors.filter((o) => o.slug !== s.slug).map((o) => <li key={o.slug}><Link href={`/sectors/${o.slug}`} className="textlink">{o.name[locale]}</Link></li>)}</ul>
          </nav>
        </div>
      </section>
      <CtaBand locale={locale} defaultService={s.services[0]} />
    </>
  );
}
