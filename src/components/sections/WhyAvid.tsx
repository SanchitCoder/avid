import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { usps } from "@/content/company";
import { Arrow } from "@/components/ui/Arrow";
import { SectionHead } from "@/components/ui/SectionHead";
import { markTriangles } from "@/lib/triangles";
import { num } from "@/lib/localize";

export async function WhyAvid({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "why" });
  const spec = [["program", "programValue"], ["fee", "feeValue"], ["delivery", "deliveryValue"], ["price", "priceValue"]] as const;
  return (
    <section aria-labelledby="why-title" className="section bg-paper">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="why-title" />

        <article className="mt-16 grid gap-x-8 gap-y-4 border-t border-slate pt-8 lg:grid-cols-12">
          <p aria-hidden="true" className="display text-[5rem] leading-none lg:col-span-3">{num("01", locale)}</p>
          <div className="lg:col-span-5">
            <h3 className="label">{usps.tailor.title[locale]}</h3>
            <p className="display t-2 mt-3">{usps.tailor.statement[locale]}</p>
          </div>
          <p className="lede self-end lg:col-span-4">{usps.tailor.body[locale]}</p>
        </article>

        <article className="on-dark cut-corner relative mt-16 overflow-hidden px-6 py-12 sm:px-12 lg:px-16 lg:py-20">
          <svg aria-hidden="true" viewBox="0 0 640 554" className="pointer-events-none absolute -right-24 -bottom-16 w-[34rem] max-w-none opacity-[0.14]">
            {markTriangles.map((p) => <polygon key={p} points={p} fill="#ffab01" />)}
          </svg>
          <div className="relative grid gap-x-8 gap-y-8 lg:grid-cols-12">
            <h3 className="label flex items-center gap-3 lg:col-span-12"><span aria-hidden="true">{num("02", locale)}</span>{usps.success.title[locale]}</h3>
            {/* TODO: confirm success-fee model with client */}
            <p className="display t-1 max-w-[14ch] text-amber lg:col-span-8">{usps.success.statement[locale]}</p>
            <div className="lg:col-span-6">
              <p className="lede text-slate-300">{usps.success.body[locale]}</p>
              <Link href="/contact#enquiry" data-track="cta_click" data-label="why-fee" className="btn btn-amber mt-8">{t("cta")} <Arrow /></Link>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h4 className="label border-b border-slate-600 pb-3">{t("terms")}</h4>
              <dl>
                {spec.map(([k, v]) => (
                  <div key={k} className={`grid grid-cols-[7.5rem_1fr] gap-4 border-b border-slate-600 py-3 ${k === "fee" ? "text-amber" : ""}`}>
                    <dt>{t(k)}</dt>
                    <dd className="font-semibold">{t(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </article>

        <article className="mt-16 grid gap-x-8 gap-y-4 border-t border-slate pt-8 lg:grid-cols-12">
          <p aria-hidden="true" className="display text-[5rem] leading-none lg:col-span-3">{num("03", locale)}</p>
          <div className="lg:col-span-5">
            <h3 className="label">{usps.network.title[locale]}</h3>
            <p className="display t-2 mt-3">{usps.network.statement[locale]}</p>
          </div>
          <p className="lede self-end lg:col-span-4">{usps.network.body[locale]}</p>
        </article>
      </div>
    </section>
  );
}
