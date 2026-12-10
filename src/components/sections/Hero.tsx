import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Arrow } from "@/components/ui/Arrow";
import { Photo } from "@/components/ui/Photo";
import { getSettings } from "@/lib/content";
import { MARK_HEIGHT, MARK_WIDTH, markMask, markTriangles } from "@/lib/triangles";
import { stats } from "@/lib/stats";
import { num } from "@/lib/localize";

/* Where each tile flies in from, and how much amber stays once the photograph shows. */
const flight = [
  [0, -90, -60, 1], [-110, -20, 50, 0], [0, 60, 180, 0], [110, -20, -50, 0],
  [-140, 70, -80, 0.92], [-60, 120, 120, 0], [0, 130, 60, 0], [60, 120, -120, 0], [140, 70, 80, 0],
] as const;

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  const settings = getSettings();
  const lines = settings.tagline[locale].split(/(?<=[.।])\s+/);
  const mask: CSSProperties = { maskImage: markMask, WebkitMaskImage: markMask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };
  return (
    // Plain white: the photograph is cut to the logo's shape, and the logo sits on white.
    <section aria-labelledby="hero-title" className="overflow-hidden bg-white">
      <div className="wrap grid items-center gap-x-8 gap-y-12 pt-10 pb-14 lg:grid-cols-12 lg:pt-14 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="label flex items-center gap-3"><span aria-hidden="true" className="tri" />{t("kicker")}</p>
          <h1 id="hero-title" className="display t-hero mt-6">
            {lines.map((line) => (
              <span key={line} className="line-mask"><span>{line} </span></span>
            ))}
          </h1>
          <p className="lede enter-move mt-8 max-w-[48ch]" style={{ "--delay": "250ms" } as CSSProperties}>{t("sub")}</p>
          <div className="enter-move mt-9 flex flex-wrap gap-3" style={{ "--delay": "350ms" } as CSSProperties}>
            <Link href="/contact#booking" data-consultation="" data-track="cta_click" data-label="hero-book" className="btn btn-amber grow sm:grow-0">{t("primary")} <Arrow /></Link>
            <Link href="/work" data-track="cta_click" data-label="hero-work" className="btn btn-line grow sm:grow-0">{t("secondary")}</Link>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none lg:-mr-6 xl:-mr-10">
          <div className="relative" style={{ aspectRatio: `${MARK_WIDTH} / ${MARK_HEIGHT}` }}>
            <Photo src={settings.heroImage} alt={settings.heroImageAlt[locale]} preload sizes="(min-width: 64rem) 44vw, (min-width: 40rem) 36rem, 100vw" className="photo-bright !absolute inset-0" style={mask} position="50% 55%" />
            <svg aria-hidden="true" viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`} className="absolute inset-0 h-full w-full overflow-visible">
              {markTriangles.map((points, i) => {
                const [dx, dy, r, rest] = flight[i];
                return (
                  <polygon key={points} points={points} fill="#ffab01" className="tile" style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, "--r": `${r}deg`, "--rest": rest, "--delay": `${150 + (8 - i) * 70}ms` } as CSSProperties} />
                );
              })}
            </svg>
          </div>
          <figcaption className="label mt-4 flex justify-between border-t border-slate pt-3"><span>{t("place")}</span><span aria-hidden="true">{num("27.72° N, 85.32° E", locale)}</span></figcaption>
        </figure>
      </div>
      <div className="wrap">
        <dl aria-label={t("statsLabel")} className="grid grid-cols-2 border-t border-slate md:grid-cols-3 xl:grid-cols-6">
          {stats(locale).map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end border-b border-line py-6 pr-4">
              <dt className="mt-1 text-sm leading-snug text-slate-600">{s.label}</dt>
              <dd className="display text-[3rem] leading-none">{num(s.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
