"use client";
import { useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export type ServiceRow = { href: string; number: string; name: string; line: string; preview: ReactNode; thumb: ReactNode };

/** Numbered index with a photograph that follows the row under the pointer or focus. */
export function ServicesList({ rows, view }: { rows: ServiceRow[]; view: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-x-8 lg:grid-cols-12">
      <ol className="border-b border-slate lg:col-span-8">
        {rows.map((row, i) => (
          <li key={row.href} className="border-t border-slate">
            <Link href={row.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-6 sm:gap-x-8 lg:py-8">
              <span aria-hidden="true" className="label self-start pt-2">{row.number}</span>
              <span>
                <span className="display t-3 block">{row.name}</span>
                <span className="mt-2 block max-w-[46ch] text-slate-600">{row.line}</span>
                <span className="sr-only">{view}</span>
              </span>
              <span className="relative size-20 shrink-0 sm:size-28 lg:hidden">{row.thumb}</span>
              <span aria-hidden="true" className={`hidden h-7 w-6 bg-amber transition-[transform,opacity] duration-200 [clip-path:polygon(0_0,100%_50%,0_100%)] lg:block ${active === i ? "opacity-100" : "-translate-x-3 opacity-0"}`} />
            </Link>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="hidden lg:col-span-4 lg:block">
        <div className="cut-corner sticky top-28 aspect-[4/5] overflow-hidden bg-slate">
          {rows.map((row, i) => (
            <div key={row.href} className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out-quart ${active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>{row.preview}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
