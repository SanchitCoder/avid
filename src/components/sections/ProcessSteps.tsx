import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { process as steps } from "@/content/company";
import { SectionHead } from "@/components/ui/SectionHead";
import { num } from "@/lib/localize";

export async function ProcessSteps({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "process" });
  return (
    <section aria-labelledby="process-title" className="on-dark section">
      <div className="wrap">
        <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="process-title" size="t-1" />
        {/* Implementation gets the widest column: it is the point. */}
        <ol className="mt-16 grid gap-px bg-slate-600 lg:grid-cols-[1fr_1fr_1.7fr_1fr]">
          {steps.map((s, i) => {
            const key = s.id === "implement";
            return (
              <li key={s.id} className={`flex flex-col p-6 lg:p-8 ${key ? "bg-amber text-slate" : "bg-slate"}`}>
                <span aria-hidden="true" className="label">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                <h3 className={`display mt-8 ${key ? "t-1" : "t-3"}`}>{s.title[locale]}</h3>
                <p className={`mt-4 grow ${key ? "" : "text-slate-300"}`}>{s.body[locale]}</p>
                <p className="mt-8 border-t border-current pt-3"><span className="label block">{t("output")}</span><span className="font-semibold">{s.output[locale]}</span></p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
