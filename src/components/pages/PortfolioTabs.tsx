"use client";
import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { num } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";

export type Category = "mall" | "national" | "international" | "retail";
export type Card = { slug: string; category: Category; node: ReactNode };
const categories: Category[] = ["mall", "national", "international", "retail"];
const tabs = ["all", ...categories] as const;
type Tab = (typeof tabs)[number];
const labels = { all: "all", mall: "malls", national: "national", international: "international", retail: "retail" } as const;

/* Each kind of work gets its own typographic treatment. */
const lists: Record<Category, string> = {
  mall: "grid gap-px bg-line md:grid-cols-6 [&>li]:bg-white md:[&>li]:col-span-3 md:[&>li:nth-child(n+7)]:col-span-2",
  national: "grid lg:grid-cols-2 lg:gap-x-8 [&>li]:border-b [&>li]:border-line",
  international: "grid lg:grid-cols-2 lg:gap-x-8 [&>li]:border-b [&>li]:border-line",
  retail: "grid grid-cols-2 gap-px bg-line md:grid-cols-4 xl:grid-cols-5 [&>li]:bg-paper",
};

function Panel({ cards, tab }: { cards: Card[]; tab: Tab }) {
  const t = useTranslations("work");
  const locale = useLocale() as Locale;
  const shown = cards.filter((c) => tab === "all" || c.category === tab);
  const select = (next: Tab, focus = false) => {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("tab");
    else url.searchParams.set("tab", next);
    url.hash = "";
    window.history.replaceState(null, "", url);
    if (focus) document.getElementById(`tab-${next}`)?.focus();
  };
  return (
    <>
      <div role="tablist" aria-label={t("filter")} className="flex flex-wrap gap-x-1 border-b border-slate">
        {tabs.map((key, i) => (
          <button
            key={key}
            id={`tab-${key}`}
            role="tab"
            type="button"
            aria-selected={tab === key}
            aria-controls="portfolio-panel"
            tabIndex={tab === key ? 0 : -1}
            onClick={() => select(key)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
              if (e.key === "Home" || e.key === "End") { e.preventDefault(); select(tabs[e.key === "Home" ? 0 : tabs.length - 1], true); }
            }}
            className="min-h-12 cursor-pointer px-4 font-semibold aria-selected:bg-slate aria-selected:text-white"
          >
            {t(labels[key])}
          </button>
        ))}
      </div>
      <div id="portfolio-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <p role="status" className="py-4 text-sm text-slate-600">{t("showing", { count: shown.length, shown: num(shown.length, locale) })}</p>
        {categories.map((category) => {
          const items = shown.filter((c) => c.category === category);
          if (!items.length) return null;
          return (
            <section key={category} aria-labelledby={`group-${category}`} className="grid gap-x-8 gap-y-5 border-t border-slate pt-6 pb-16 xl:grid-cols-12">
              <h2 id={`group-${category}`} className="display t-3 xl:col-span-3">
                {t(labels[category])}
                <span className="label mt-2 block font-sans text-slate-600">{num(items.length, locale)}</span>
              </h2>
              <ul className={`xl:col-span-9 ${lists[category]}`}>
                {items.map((c) => <li key={c.slug} id={c.slug} className="target:!bg-amber">{c.node}</li>)}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

function FromUrl({ cards }: { cards: Card[] }) {
  const value = useSearchParams().get("tab");
  return <Panel cards={cards} tab={tabs.find((t) => t === value) ?? "all"} />;
}

export function PortfolioTabs({ cards }: { cards: Card[] }) {
  return (
    <Suspense fallback={<Panel cards={cards} tab="all" />}>
      <FromUrl cards={cards} />
    </Suspense>
  );
}
