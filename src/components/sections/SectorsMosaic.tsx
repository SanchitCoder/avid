import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getSectors } from "@/lib/content";
import { Arrow } from "@/components/ui/Arrow";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { num } from "@/lib/localize";

/* A deliberately uneven composition: widths, ratios and offsets differ. */
const layout = [
  { col: "md:col-span-7", ratio: "aspect-[4/3]", w: "58vw" },
  { col: "md:col-span-5 md:mt-28", ratio: "aspect-[4/5]", w: "42vw" },
  { col: "md:col-span-5", ratio: "aspect-[1/1]", w: "42vw" },
  { col: "md:col-span-7 md:mt-20", ratio: "aspect-[3/2]", w: "58vw" },
  { col: "md:col-span-6", ratio: "aspect-[5/4]", w: "50vw" },
  { col: "md:col-span-6 md:mt-24", ratio: "aspect-[5/4]", w: "50vw" },
];

export async function SectorsMosaic({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "sectors" });
  return (
    <section aria-labelledby="sectors-title" className="section wrap">
      <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="sectors-title" />
      <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
        {getSectors().map((s, i) => (
          <li key={s.slug} className={layout[i % layout.length].col}>
            <article className="group relative">
              <Photo src={s.image} alt={s.imageAlt[locale]} sizes={`(min-width: 48rem) ${layout[i % layout.length].w}, 100vw`} className={`cut-corner ${layout[i % layout.length].ratio}`} />
              <div className="mt-5 flex items-baseline gap-4 border-b border-slate pb-3">
                <span aria-hidden="true" className="label">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                <h3 className="display t-3">
                  <Link href={`/sectors/${s.slug}`} className="underline-offset-8 after:absolute after:inset-0 group-hover:underline group-hover:decoration-amber">{s.name[locale]}</Link>
                </h3>
              </div>
              <ul className="tri-list mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {s.highlights.map((h, n) => <li key={n}>{h[locale]}</li>)}
              </ul>
              <p aria-hidden="true" className="textlink mt-3">{t("explore")} <Arrow /></p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
