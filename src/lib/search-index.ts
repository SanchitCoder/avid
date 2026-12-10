import "server-only";
import type { Locale } from "@/i18n/routing";
import type { L } from "@/content/types";
import { getLegal, getMessages, getPages, getProjects, getSectors, getServices } from "./content";

export type SearchEntry = { type: "page" | "service" | "sector" | "portfolio"; title: string; href: string; keywords: string };

/** Both languages go into the keywords, so either script finds the page. */
export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const nav = getMessages(locale).nav as Record<string, string>;
  const both = (...pairs: L[]) => pairs.map((p) => `${p.en} ${p.ne}`).join(" ");
  const pages: SearchEntry[] = [
    { type: "page", title: nav.home, href: "/", keywords: "home consulting Kathmandu" },
    { type: "page", title: nav.about, href: "/about", keywords: "about vision mission values team network" },
    { type: "page", title: nav.allServices, href: "/services", keywords: "services capability index" },
    { type: "page", title: nav.work, href: "/work", keywords: "work portfolio clients malls retail brands" },
    { type: "page", title: nav.testimonials, href: "/testimonials", keywords: "testimonials clients reviews video" },
    { type: "page", title: nav.contact, href: "/contact", keywords: "contact book appointment consultation whatsapp email phone office Kathmandu" },
    ...(["privacy", "terms", "cookies"] as const).map((slug): SearchEntry => ({ type: "page", title: getLegal(slug).title[locale], href: `/${slug}`, keywords: both(getLegal(slug).title) })),
    ...getPages().map((p): SearchEntry => ({ type: "page", title: p.title[locale], href: `/${p.slug}`, keywords: both(p.title, p.intro, ...p.sections.map((s) => s.heading)) })),
  ];
  return [
    ...pages,
    ...getServices().map((s): SearchEntry => ({ type: "service", title: s.name[locale], href: `/services/${s.slug}`, keywords: both(s.name, s.line, ...s.groups.flatMap((g) => [g.title, ...g.items])) })),
    ...getSectors().map((s): SearchEntry => ({ type: "sector", title: s.name[locale], href: `/sectors/${s.slug}`, keywords: both(s.name, s.headline, ...s.groups.flatMap((g) => [g.title, ...g.items])) })),
    ...getProjects().map((p): SearchEntry => ({ type: "portfolio", title: p.name, href: `/work?tab=${p.category}#${p.slug}`, keywords: `${both(p.location, p.whatWeDid)} ${p.category}` })),
  ];
}
