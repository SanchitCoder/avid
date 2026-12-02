"use client";
import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";

/** Slow wordmark rows with a visible pause control. Reduced motion turns them into a grid. */
export function Marquee({ rows }: { rows: { label: string; items: ReactNode[]; reverse?: boolean; duration: number }[] }) {
  const t = useTranslations("trust");
  const [paused, setPaused] = useState(false);
  return (
    <div data-paused={paused}>
      {rows.map((row) => (
        <div key={row.label} className="border-t border-line py-5">
          <h3 className="wrap label mb-2 text-slate-600">{row.label}</h3>
          <div className="marquee">
            <div className="marquee-track" data-reverse={row.reverse || undefined} style={{ "--duration": `${row.duration}s` } as React.CSSProperties}>
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-center">
                  {row.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-8 whitespace-nowrap py-2 pl-8 text-xl"><span aria-hidden="true" className="tri" />{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      ))}
      <div className="wrap marquee-control flex justify-end">
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="textlink cursor-pointer text-sm">{paused ? t("play") : t("pause")}</button>
      </div>
    </div>
  );
}
