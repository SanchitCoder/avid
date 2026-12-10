"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { Arrow } from "@/components/ui/Arrow";
import { num } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";
import { LanguageSwitch } from "./LanguageSwitch";
import { SearchDialog } from "./SearchDialog";

export type NavItem = { href: string; name: string; line?: string };

export function Header({ services, sectors, pages }: { services: NavItem[]; sectors: NavItem[]; pages: NavItem[] }) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [panel, setPanel] = useState<"services" | "sectors" | null>(null);
  const [search, setSearch] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);

  // Close everything when the route changes.
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) {
    setSeen(pathname);
    setPanel(null);
    setSearch(false);
  }
  useEffect(() => menu.current?.close(), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        menu.current?.close();
        setPanel(null);
        setSearch((v) => !v);
      } else if (e.key === "Escape" && panel) {
        header.current?.querySelector<HTMLButtonElement>(`[data-panel="${panel}"]`)?.focus();
        setPanel(null);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panel]);

  const closeSearch = useCallback(() => setSearch(false), []);
  const links: NavItem[] = [
    { href: "/work", name: t("work") },
    { href: "/testimonials", name: t("testimonials") },
    ...pages,
    { href: "/about", name: t("about") },
    { href: "/contact", name: t("contact") },
  ];
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = "inline-flex min-h-11 items-center gap-2 px-3 font-semibold decoration-amber decoration-2 underline-offset-8 hover:underline aria-[current]:underline";

  const disclosure = (key: "services" | "sectors") => (
    <button type="button" data-panel={key} aria-expanded={panel === key} aria-controls={`panel-${key}`} onClick={() => setPanel(panel === key ? null : key)} className={`${linkClass} cursor-pointer ${active(`/${key}`) ? "underline" : ""}`}>
      {t(key)}
      <span aria-hidden="true" className={`h-1.5 w-2 bg-current transition-transform [clip-path:polygon(0_0,100%_0,50%_100%)] ${panel === key ? "rotate-180" : ""}`} />
    </button>
  );

  const panelFor = (key: "services" | "sectors", items: NavItem[]) => (
    <div id={`panel-${key}`} hidden={panel !== key} className="on-dark absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-auto">
      <div className="wrap py-10">
        <ul className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.href} className="border-t border-slate-600">
              <Link href={item.href} onClick={() => setPanel(null)} aria-current={pathname === item.href ? "page" : undefined} className="group flex gap-4 py-5">
                <span aria-hidden="true" className="label pt-2 text-amber">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                <span>
                  <span className="display t-4 block group-hover:underline group-hover:decoration-amber group-hover:underline-offset-8">{item.name}</span>
                  {item.line && <span className="mt-1 block text-sm text-slate-300">{item.line}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {key === "services" && (
          <Link href="/services" onClick={() => setPanel(null)} className="textlink mt-6">{t("allServices")} <Arrow /></Link>
        )}
      </div>
    </div>
  );

  const searchButton = (
    <button type="button" onClick={() => setSearch(true)} aria-keyshortcuts="Meta+K Control+K" aria-label={t("search")} className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="8.5" cy="8.5" r="6" /><path d="m13 13 5 5" /></svg>
      <kbd aria-hidden="true" className="hidden font-sans text-xs text-slate-600 2xl:inline">⌘K</kbd>
    </button>
  );

  return (
    <header ref={header} className="on-light sticky top-0 z-40 border-b border-line bg-white" onBlur={(e) => { if (panel && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPanel(null); }}>
      <div className="wrap flex h-[5.5rem] items-center justify-between gap-3">
        <Link href="/" className="inline-flex shrink-0 items-center py-1" aria-label={`Avid Partners, ${t("home")}`}>
          <Logo className="h-[4.4rem] w-auto" title="" />
        </Link>
        <nav aria-label={t("primary")} className="hidden items-center nav:flex">
          {disclosure("services")}
          {panelFor("services", services)}
          {disclosure("sectors")}
          {panelFor("sectors", sectors)}
          {links.map((item) => (
            <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={linkClass}>{item.name}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          {searchButton}
          <div className="hidden sm:block"><LanguageSwitch /></div>
          <Link href="/contact#booking" data-consultation="" data-track="cta_click" data-label="header-book" className="btn btn-amber hidden !min-h-11 xl:inline-flex">{t("book")}</Link>
          <button type="button" onClick={() => { setPanel(null); menu.current?.showModal(); }} aria-haspopup="dialog" className="inline-flex min-h-11 cursor-pointer items-center gap-3 border-[1.5px] border-slate px-4 font-semibold nav:hidden">
            {t("menu")}
            <span aria-hidden="true" className="h-3 w-3.5 bg-amber [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label={t("menu")} className="sheet on-ink">
        <div className="lattice flex h-full flex-col overflow-y-auto">
          <div className="on-light shrink-0 bg-white">
            <div className="wrap flex h-[5.5rem] items-center justify-between">
              <Logo className="h-[4.4rem] w-auto" />
              <button type="button" onClick={() => menu.current?.close()} className="btn btn-line !min-h-11">{t("close")}</button>
            </div>
          </div>
          <nav aria-label={t("primary")} className="wrap grow py-8">
            <Link href="/services" onClick={() => menu.current?.close()} className="label inline-flex min-h-11 items-center text-amber">{t("services")}</Link>
            <ol className="grid sm:grid-cols-2 sm:gap-x-8">
              {services.map((item, i) => (
                <li key={item.href} className="border-t border-slate-700">
                  <Link href={item.href} onClick={() => menu.current?.close()} className="flex min-h-14 items-baseline gap-4 py-3">
                    <span aria-hidden="true" className="label text-amber">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                    <span className="display text-[1.6rem]">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <p className="label mt-8 text-amber">{t("sectors")}</p>
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {sectors.map((item) => (
                <li key={item.href}><Link href={item.href} onClick={() => menu.current?.close()} className="inline-flex min-h-11 items-center underline decoration-slate-600 underline-offset-8">{item.name}</Link></li>
              ))}
            </ul>
            <ul className="mt-8 border-t border-slate-700">
              {links.map((item) => (
                <li key={item.href} className="border-b border-slate-700"><Link href={item.href} onClick={() => menu.current?.close()} className="display flex min-h-14 items-center py-2 text-[2rem]">{item.name}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="wrap flex flex-wrap items-center justify-between gap-4 pb-8">
            <Link href="/contact#booking" onClick={() => menu.current?.close()} data-consultation="" data-track="cta_click" data-label="menu-book" className="btn btn-amber grow sm:grow-0">{t("book")} <Arrow /></Link>
            <LanguageSwitch long />
          </div>
        </div>
      </dialog>

      <SearchDialog open={search} onClose={closeSearch} />
    </header>
  );
}
