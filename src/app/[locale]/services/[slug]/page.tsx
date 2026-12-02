import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getService, services } from "@/content/services";
import { getSector } from "@/content/sectors";
import { globalHubs } from "@/content/company";
import { pickProjects } from "@/content/portfolio";
import { PageHero } from "@/components/sections/PageHero";
import { CapabilityGroups } from "@/components/sections/CapabilityGroups";
import { CtaBand } from "@/components/sections/CtaBand";
import { Arrow } from "@/components/ui/Arrow";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { Wordmark } from "@/components/ui/Wordmark";
import { logoFor } from "@/lib/logos";
import { resolveLocale } from "@/lib/params";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const service = getService((await params).slug);
  if (!service) notFound();
  return { locale, service };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, service } = await load(params);
  return pageMetadata({ locale, path: `/services/${service.slug}`, title: service.name[locale], description: service.intro[locale] });
}

export default async function ServicePage({ params }: Props) {
  const { locale, service: s } = await load(params);
  const t = await getTranslations({ locale });
  const related = s.sectors.map(getSector).filter((x) => x !== undefined);
  const portfolio = pickProjects(...s.portfolio);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.services"), path: "/services" }, { name: s.name[locale] }]} kicker={s.name[locale]} title={s.headline[locale]} intro={s.intro[locale]} image={s.image}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/contact#booking" data-consultation="" data-service={s.slug} data-track="cta_click" data-label={`service-${s.slug}`} className="btn btn-amber">{t("nav.book")} <Arrow /></Link>
          <a href="#included" className="btn btn-line">{t("servicePage.included")}</a>
        </div>
      </PageHero>

      <section aria-labelledby="problem-title" className="on-dark section">
        <div className="wrap grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <p className="label self-start border-t border-current pt-3 lg:col-span-3">{num("01", locale)} · {t("servicePage.problem")}</p>
          <div className="lg:col-span-9">
            <h2 id="problem-title" className="display t-1 max-w-[16ch] text-amber">{s.problem.title[locale]}</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <p className="lede text-slate-300">{s.problem.body[locale]}</p>
              <ul className="tri-list space-y-3 border-t border-slate-600 pt-5 lg:border-t-0 lg:pt-0">{s.problem.points.map((p) => <li key={p.en}>{p[locale]}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="included" aria-labelledby="included-title" className="section wrap">
        <SectionHead index={2} locale={locale} kicker={s.name[locale]} title={t("servicePage.included")} id="included-title" />
        <div className="mt-12"><CapabilityGroups locale={locale} groups={s.groups} /></div>
      </section>

      {s.gallery && (
        <div className="wrap grid gap-6 pb-20 sm:grid-cols-12">
          {s.gallery.map((key, i) => (
            <figure key={key} className={i === 0 ? "sm:col-span-8" : "sm:col-span-4"}>
              <Photo name={key} locale={locale} sizes={i === 0 ? "(min-width: 40rem) 64vw, 100vw" : "(min-width: 40rem) 32vw, 100vw"} className="cut-corner h-72 sm:h-[28rem]" />
              <figcaption className="label mt-3 border-t border-slate pt-2">{globalHubs.find((h) => h.id === (key === "net-helsinki" ? "helsinki" : "delhi"))!.name[locale]}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <section aria-labelledby="how-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead index={3} locale={locale} kicker={s.name[locale]} title={t("servicePage.how")} id="how-title" />
          <ol className="mt-12 lg:ml-[25%]">
            {s.how.map((step, i) => (
              <li key={step.title.en} className="relative grid grid-cols-[3.5rem_1fr] gap-x-4 pb-10 last:pb-0">
                {i < s.how.length - 1 && <span aria-hidden="true" className="absolute left-[1.05rem] top-9 bottom-1 w-px bg-slate" />}
                <span aria-hidden="true" className="grid h-8 w-9 place-items-end justify-center bg-amber pb-0.5 text-xs font-semibold [clip-path:polygon(50%_0,100%_100%,0_100%)]">{num(i + 1, locale)}</span>
                <div>
                  <h3 className="display t-3">{step.title[locale]}</h3>
                  <p className="mt-2 max-w-[56ch]">{step.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="related-title" className="section wrap">
        <SectionHead index={4} locale={locale} kicker={s.name[locale]} title={t("servicePage.sectors")} id="related-title" />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((sec, i) => (
            <li key={sec.slug} className={`group relative ${i % 2 ? "lg:mt-14" : ""}`}>
              <Photo name={sec.image} locale={locale} sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 50vw, 100vw" className="cut-corner aspect-[4/5]" />
              <h3 className="display t-4 mt-3 border-b border-slate pb-2"><Link href={`/sectors/${sec.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-amber group-hover:underline-offset-8">{sec.name[locale]}</Link></h3>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-x-8 gap-y-6 border-t border-slate pt-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="label">{t("servicePage.portfolio")}</h3>
            <p className="mt-2 text-sm text-slate-600">{t("servicePage.portfolioNote")}</p>
          </div>
          <div className="lg:col-span-9">
            <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {portfolio.map((p) => (
                <li key={p.slug} className="flex min-h-28 flex-col justify-center bg-paper p-5 text-lg">
                  <Wordmark name={p.name} logo={logoFor(p.slug)} />
                  {(p.location ?? p.group) && <span className="text-sm text-slate-600">{(p.location ?? p.group)![locale]}</span>}
                </li>
              ))}
            </ul>
            <Link href="/work" className="textlink mt-5">{t("work.full")} <Arrow /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead index={5} locale={locale} kicker="FAQ" title={t("servicePage.faq")} id="faq-title" />
          <div className="mt-12 border-b border-slate lg:ml-[25%]">
            {s.faq.map((f) => (
              <details key={f.q.en} className="group border-t border-slate">
                <summary className="flex min-h-16 items-center justify-between gap-6 py-4">
                  <h3 className="display t-4">{f.q[locale]}</h3>
                  <span aria-hidden="true" className="h-3.5 w-4 shrink-0 bg-slate transition-transform [clip-path:polygon(0_0,100%_0,50%_100%)] group-open:rotate-180" />
                </summary>
                <p className="max-w-[62ch] pb-7">{f.a[locale]}</p>
              </details>
            ))}
          </div>
          <nav aria-label={t("servicePage.others")} className="mt-16 lg:ml-[25%]">
            <h3 className="label">{t("servicePage.others")}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-8">
              {services.filter((o) => o.slug !== s.slug).map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="textlink">{o.name[locale]}</Link></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <CtaBand locale={locale} defaultService={s.slug} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale, mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })) }} />
    </>
  );
}
