import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SectionHead } from "@/components/ui/SectionHead";
import { getCompany } from "@/lib/content";
import { num } from "@/lib/localize";

export async function ProcessSteps({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "process" });
  return (
    <section aria-labelledby="process-title" className="on-dark section">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="process-title" size="t-1" />
        {/* The highlighted step (implementation) gets the widest column. */}
        <ol className="mt-16 flex flex-col gap-px bg-slate-600 lg:flex-row">
          {getCompany().process.map((s, i) => (
            <li key={i} className={`flex flex-col p-6 lg:min-w-0 lg:basis-0 lg:p-8 ${s.highlight ? "bg-amber text-slate lg:grow-[1.7]" : "bg-slate lg:grow"}`}>
              <span aria-hidden="true" className="label">{num(String(i + 1).padStart(2, "0"), locale)}</span>
              <h3 className={`display mt-8 ${s.highlight ? "t-1" : "t-3"}`}>{s.title[locale]}</h3>
              <p className={`mt-4 grow ${s.highlight ? "" : "text-slate-300"}`}>{s.body[locale]}</p>
              <p className="mt-8 border-t border-current pt-3"><span className="label block">{t("output")}</span><span className="font-semibold">{s.output[locale]}</span></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
