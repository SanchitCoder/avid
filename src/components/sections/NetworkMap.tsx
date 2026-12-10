"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";

export type MapPlace = { id: string; name: string; x: number; y: number; hq?: boolean; anchor: string };
type View = "nepal" | "world";

const W = 1000;
const H = 560;

/* Server and browser disagree in the last digits of atan2 and hypot, which React
   reports as a hydration mismatch. Two decimals are identical on both. */
const round = (n: number) => Math.round(n * 100) / 100;

/* Label placement relative to each point, set per city in the CMS. */
type Anchor = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
const place: Record<Anchor, string> = {
  n: "-translate-x-1/2 -translate-y-[170%]", s: "-translate-x-1/2 translate-y-[70%]", e: "translate-x-3 -translate-y-1/2", w: "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2",
  ne: "translate-x-2 -translate-y-[130%]", nw: "-translate-x-[calc(100%+0.5rem)] -translate-y-[130%]", se: "translate-x-2 translate-y-[30%]", sw: "-translate-x-[calc(100%+0.5rem)] translate-y-[30%]",
};

export function NetworkMap({ nepal, world, counts }: { nepal: MapPlace[]; world: MapPlace[]; counts: Record<View, string> }) {
  const t = useTranslations("network");
  const [view, setView] = useState<View>("nepal");
  const [active, setActive] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Nepal lines are tied to scroll position. Without JS or with reduced motion they are simply drawn.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let best = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.62)));
      if (p >= best) {
        best = p;
        el.style.setProperty("--p", p.toFixed(3));
      }
      if (best === 1) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const nk = nepal.find((p) => p.hq)!;
  const wk = world.find((p) => p.hq)!;
  const dx = ((wk.x - nk.x) / W) * 100;
  const dy = ((wk.y - nk.y) / H) * 100;

  const layer = (which: View, places: MapPlace[]) => {
    const hq = places.find((p) => p.hq)!;
    const shown = view === which;
    const camera: CSSProperties = {
      transformOrigin: `${hq.x / 10}% ${(hq.y / H) * 100}%`,
      transform: shown ? "none" : which === "nepal" ? `translate(${dx}%, ${dy}%) scale(0.08)` : `translate(${-dx}%, ${-dy}%) scale(5)`,
      opacity: shown ? 1 : 0,
    };
    const distance = (p: MapPlace) => round(Math.hypot(p.x - hq.x, p.y - hq.y));
    const spokes = places.filter((p) => !p.hq).sort((a, b) => distance(a) - distance(b));
    const progress = (i: number): string =>
      which === "nepal" ? `clamp(0, calc(var(--p, 1) * 2.2 - ${(i * 0.14).toFixed(2)}), 1)` : shown ? "1" : "0";
    const delay = (i: number) => (which === "world" && shown ? `${700 + i * 160}ms` : "0ms");
    return (
      <div role="img" aria-label={t(which === "nepal" ? "mapNepal" : "mapWorld")} aria-hidden={!shown} className="pointer-events-none absolute inset-0 transition-[transform,opacity] duration-[1100ms] ease-camera" style={camera}>
        <img src={`/maps/${which}.svg`} alt="" width={W} height={H} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
          {spokes.map((p, i) => {
            const len = distance(p);
            const angle = round((Math.atan2(p.y - hq.y, p.x - hq.x) * 180) / Math.PI);
            const hot = active === p.id;
            return (
              <g key={p.id} transform={`translate(${hq.x} ${hq.y}) rotate(${angle})`}>
                <line x1="0" y1="0" x2={len} y2="0" stroke={hot ? "#ffffff" : "#ffab01"} strokeWidth={hot ? 3 : 1.6} style={{ transformOrigin: "0 0", transform: `scaleX(${progress(i)})`, transition: which === "world" ? `transform 800ms cubic-bezier(.165,.84,.44,1) ${delay(i)}` : undefined }} />
              </g>
            );
          })}
          {spokes.map((p, i) => (
            <path key={p.id} d={`M${p.x} ${p.y - 9}L${p.x + 8} ${p.y + 5}H${p.x - 8}Z`} fill={active === p.id ? "#ffffff" : "#ffab01"} stroke="#1e293b" strokeWidth="1.5" style={{ opacity: which === "nepal" ? `clamp(0, calc(var(--p, 1) * 6 - ${(i * 0.4 + 1.6).toFixed(2)}), 1)` : shown ? 1 : 0, transition: which === "world" ? `opacity 300ms ease ${delay(i + 3)}` : undefined }} />
          ))}
          <path d={which === "nepal" ? `M${hq.x} ${hq.y - 19}L${hq.x + 17} ${hq.y + 10}H${hq.x - 17}Z` : `M${hq.x} ${hq.y - 12}L${hq.x + 11} ${hq.y + 7}H${hq.x - 11}Z`} fill="#ffab01" stroke="#ffffff" strokeWidth="2" />
        </svg>
        <ul aria-hidden="true">
          {places.map((p) => (
            <li key={p.id} className={`absolute whitespace-nowrap px-1.5 py-0.5 text-[0.7rem] font-semibold leading-tight sm:text-[0.8rem] ${place[(p.anchor as Anchor) in place ? (p.anchor as Anchor) : "ne"]} ${p.hq || active === p.id ? "z-10 bg-amber text-slate" : "hidden bg-slate-ink/85 text-white sm:block"}`} style={{ left: `${p.x / 10}%`, top: `${(p.y / H) * 100}%` }}>
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const list = (which: View, places: MapPlace[], title: string) => (
    <div>
      <h3 className="label border-b border-slate-600 pb-3 text-amber">{title}</h3>
      <ul className="flex flex-wrap gap-x-2">
        {places.map((p) => (
          <li key={p.id}>
            <button type="button" aria-pressed={view === which && active === p.id} onClick={() => { setView(which); setActive(p.id); }} onFocus={() => { setView(which); setActive(p.id); }} onMouseEnter={() => { if (view === which) setActive(p.id); }} onMouseLeave={() => setActive(null)} onBlur={() => setActive(null)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-1 underline decoration-transparent decoration-2 underline-offset-8 hover:decoration-amber aria-pressed:decoration-amber">
              <span aria-hidden="true" className={`tri ${p.hq ? "" : "scale-75"}`} />
              {p.name}
              {p.hq && <span className="text-slate-300">({t("hq")})</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      <div role="group" aria-label={t("viewLabel")} className="mb-6 inline-flex border-[1.5px] border-slate-400">
        {(["nepal", "world"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => { setView(v); setActive(null); }} className="min-h-12 cursor-pointer px-5 text-left font-semibold leading-tight aria-pressed:bg-amber aria-pressed:text-slate">
            {t(v)} <span className="block text-xs font-normal">{t(v === "nepal" ? "nepalCount" : "worldCount", { count: counts[v] })}</span>
          </button>
        ))}
      </div>
      <div ref={stage} className="relative -mx-(--gutter) aspect-[1000/560] overflow-hidden border-y border-slate-600 sm:mx-0">
        {layer("nepal", nepal)}
        {layer("world", world)}
      </div>
      <button type="button" onClick={() => { setView(view === "nepal" ? "world" : "nepal"); setActive(null); }} className="textlink mt-4 cursor-pointer">
        {t(view === "nepal" ? "zoomOut" : "zoomIn")} <span aria-hidden="true" className="arrow" />
      </button>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {list("nepal", nepal, t("listNepal"))}
        {list("world", world, t("listWorld"))}
      </div>
    </div>
  );
}
