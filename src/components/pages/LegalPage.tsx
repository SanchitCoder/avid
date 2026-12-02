import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { legalDocs, type LegalDoc } from "@/content/legal";
import { PageHero } from "@/components/sections/PageHero";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

export function legalMetadata(locale: Locale, slug: LegalDoc["slug"]): Metadata {
  const doc = legalDocs[slug];
  return pageMetadata({ locale, path: `/${slug}`, title: doc.title[locale], description: doc.intro[locale] });
}

/* TODO: legal review */
export async function LegalPage({ locale, slug }: { locale: Locale; slug: LegalDoc["slug"] }) {
  const t = await getTranslations({ locale, namespace: "legal" });
  const doc = legalDocs[slug];
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: doc.title[locale] }]} kicker={t("kicker")} title={doc.title[locale]} intro={doc.intro[locale]}>
        <p className="mt-6 inline-flex items-center gap-3 self-start bg-amber px-4 py-2 font-semibold">{t("draft")}</p>
      </PageHero>
      <div className="wrap section !pt-4">
        {doc.sections.map((s, i) => (
          <section key={s.heading.en} className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
            <h2 className="display t-4 lg:col-span-4"><span aria-hidden="true" className="label mr-4 font-sans">{num(String(i + 1).padStart(2, "0"), locale)}</span>{s.heading[locale]}</h2>
            <div className="max-w-[68ch] space-y-3 lg:col-span-8">{s.body.map((p) => <p key={p.en}>{p[locale]}</p>)}</div>
          </section>
        ))}
      </div>
    </>
  );
}
