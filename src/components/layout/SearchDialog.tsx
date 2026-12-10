"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type Fuse from "fuse.js";
import { useRouter } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { num } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";
import type { SearchEntry } from "@/lib/search-index";

/** ⌘K command palette. The index and Fuse.js are fetched only when it first opens. */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("search");
  const nav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [fuse, setFuse] = useState<{ locale: string; engine: Fuse<SearchEntry>; all: SearchEntry[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      track("search_open");
    }
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open || fuse?.locale === locale) return;
    let live = true;
    Promise.all([import("fuse.js"), fetch(`/search-index/${locale}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<SearchEntry[]>; })])
      .then(([{ default: Engine }, entries]) => {
        if (!live) return;
        setFailed(false);
        setFuse({ locale, all: entries, engine: new Engine(entries, { keys: [{ name: "title", weight: 3 }, { name: "keywords", weight: 1 }], threshold: 0.32, ignoreLocation: true }) });
      })
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [open, locale, fuse?.locale]);

  const results = !fuse ? [] : query.trim() ? fuse.engine.search(query.trim(), { limit: 12 }).map((r) => r.item) : fuse.all.filter((e) => e.type === "service" || e.type === "sector");

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (entry: SearchEntry) => {
    onClose();
    setQuery("");
    router.push(entry.href);
  };

  return (
    <dialog ref={dialog} className="modal on-light bg-white !mt-[8vh]" aria-labelledby={`${id}-title`} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <h2 id={`${id}-title`} className="label">{t("title")}</h2>
        <button type="button" onClick={onClose} className="textlink text-sm">{nav("close")}</button>
      </div>
      <div className="px-5 pt-4">
        <input
          autoFocus
          type="search"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
          aria-label={t("title")}
          placeholder={t("placeholder")}
          value={query}
          className="input"
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              // A search field would otherwise swallow the first Esc to clear itself.
              e.preventDefault();
              onClose();
            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (results.length) setActive((active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active]);
            }
          }}
        />
        <p role="status" className="min-h-8 pt-2 text-sm text-slate-600">
          {failed ? t("error") : !fuse ? t("loading") : query.trim() ? (results.length ? t("results", { count: results.length, shown: num(results.length, locale) }) : t("empty")) : ""}
        </p>
      </div>
      <ul ref={list} id={`${id}-list`} role="listbox" aria-label={t("title")} className="max-h-[46vh] overflow-y-auto px-2">
        {results.map((entry, i) => (
          <li key={`${entry.href}-${entry.title}`} id={`${id}-${i}`} role="option" aria-selected={i === active} onMouseMove={() => setActive(i)} onClick={() => go(entry)} className="flex min-h-12 cursor-pointer items-center justify-between gap-4 px-3 py-2 aria-selected:bg-slate aria-selected:text-white">
            <span className="flex items-center gap-3"><span aria-hidden="true" className="tri" />{entry.title}</span>
            <span className="label shrink-0 opacity-75">{t(entry.type === "page" ? "pages" : entry.type)}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-5 py-3 text-xs text-slate-600">{t("hint")}</p>
    </dialog>
  );
}
