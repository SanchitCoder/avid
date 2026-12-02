import type { Locale } from "@/i18n/routing";
import { en } from "@/content/messages/en";
import { ne } from "@/content/messages/ne";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { allProjects } from "@/content/portfolio";
import { legalDocs } from "@/content/legal";

export type SearchEntry = { type: "page" | "service" | "sector" | "portfolio"; title: string; href: string; keywords: string };

/** Both languages go into the keywords, so either script finds the page. */
export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const m = locale === "ne" ? ne : en;
  const both = (...pairs: { en: string; ne: string }[]) => pairs.map((p) => `${p.en} ${p.ne}`).join(" ");
  const pages: SearchEntry[] = [
    { type: "page", title: m.nav.home, href: "/", keywords: `${en.nav.home} ${en.meta.siteDescription}` },
    { type: "page", title: m.nav.about, href: "/about", keywords: `${en.nav.about} vision mission values team network` },
    { type: "page", title: m.nav.allServices, href: "/services", keywords: `${en.nav.services} capability index` },
    { type: "page", title: m.nav.work, href: "/work", keywords: "portfolio clients malls retail brands" },
    { type: "page", title: m.nav.contact, href: "/contact", keywords: "contact book appointment whatsapp email phone office Kathmandu" },
    ...Object.values(legalDocs).map((d): SearchEntry => ({ type: "page", title: d.title[locale], href: `/${d.slug}`, keywords: both(d.title) })),
  ];
  return [
    ...pages,
    ...services.map((s): SearchEntry => ({ type: "service", title: s.name[locale], href: `/services/${s.slug}`, keywords: both(s.name, s.line, ...s.groups.flatMap((g) => [g.title, ...g.items])) })),
    ...sectors.map((s): SearchEntry => ({ type: "sector", title: s.name[locale], href: `/sectors/${s.slug}`, keywords: both(s.name, s.headline, ...s.groups.flatMap((g) => [g.title, ...g.items])) })),
    ...allProjects.map((p): SearchEntry => ({ type: "portfolio", title: p.name, href: `/work?tab=${p.category}#${p.slug}`, keywords: [p.location && both(p.location), p.group && both(p.group), p.category].filter(Boolean).join(" ") })),
  ];
}
