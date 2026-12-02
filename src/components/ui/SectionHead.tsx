import type { ReactNode } from "react";
import { num } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";

/** Numbered editorial heading: narrow index column, wide argument column. */
export function SectionHead({ index, kicker, title, intro, locale, id, children, size = "t-2" }: {
  index: number; kicker: string; title: string; intro?: string; locale: Locale; id?: string; children?: ReactNode; size?: "t-1" | "t-2";
}) {
  return (
    <header className="grid gap-x-8 gap-y-5 lg:grid-cols-12">
      <p className="label flex items-baseline gap-3 self-start border-t border-current pt-3 lg:col-span-3">
        <span aria-hidden="true">{num(String(index).padStart(2, "0"), locale)}</span>
        <span>{kicker}</span>
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className={`display ${size} max-w-[22ch]`}>{title}</h2>
        {intro && <p className="lede mt-6 max-w-[52ch] opacity-90">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
