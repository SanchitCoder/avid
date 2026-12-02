/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { about } from "@/content/company";
import { team } from "@/content/team";
import { PageHero } from "@/components/sections/PageHero";
import { NetworkSection } from "@/components/sections/NetworkSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHead } from "@/components/ui/SectionHead";
import { resolveLocale } from "@/lib/params";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/about", title: t("aboutTitle"), description: t("aboutDescription") });
}

export default async function About({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.about") }]} kicker={t("about.kicker")} title={t("about.title")} image="about" />
      <section aria-labelledby="story-title" className="section wrap grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="story-title" className="label border-t border-slate pt-3">{num("01", locale)} · {t("about.story")}</h2>
          <p className="display t-2 mt-6">{t("about.years")}</p>
        </div>
        <div className="space-y-6 lg:col-span-7 lg:col-start-6">
          {about.story.map((p, i) => <p key={i} className={i === 0 ? "display t-3" : "lede"}>{p[locale]}</p>)}
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap section grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="label border-t border-slate pt-3">{num("02", locale)} · {t("about.vision")}</h2>
            <p className="display t-2 mt-6">{about.vision[locale]}</p>
          </div>
          <div className="self-end lg:col-span-4 lg:col-start-9">
            <h2 className="label border-t border-slate pt-3">{num("03", locale)} · {t("about.mission")}</h2>
            <p className="display t-4 mt-6">{about.mission[locale]}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="section wrap">
        <SectionHead index={4} locale={locale} kicker={t("about.values")} title={t("about.valuesTitle")} id="values-title" />
        <ol className="mt-12 lg:ml-[25%]">
          {about.values.map((v) => (
            <li key={v.title.en} className="grid gap-x-8 gap-y-2 border-t border-slate py-8 sm:grid-cols-2">
              <h3 className="display t-3 flex items-baseline gap-4"><span aria-hidden="true" className="tri" />{v.title[locale]}</h3>
              <p className="lede">{v.body[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <NetworkSection locale={locale} index={5} />

      {/* TODO: client to supply people & photos. Hidden until siteConfig.flags.showTeam is true. */}
      {siteConfig.flags.showTeam && team.length > 0 && (
        <section aria-labelledby="team-title" className="section wrap">
          <SectionHead index={6} locale={locale} kicker={t("about.team")} title={t("about.team")} id="team-title" />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((p) => (
              <li key={p.name} className="border-t border-slate pt-4">
                {p.photo && <img src={p.photo} alt={p.name} loading="lazy" className="mb-4 aspect-[4/5] w-full object-cover grayscale" />}
                <h3 className="display t-4">{p.name}</h3>
                <p>{p.role[locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <CtaBand locale={locale} />
    </>
  );
}
