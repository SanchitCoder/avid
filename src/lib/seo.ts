import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";

const abs = (locale: string, path: string) => `${siteConfig.url}/${locale}${path === "/" ? "" : path}`;

export function pageMetadata({ locale, path, title, description }: { locale: Locale; path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: abs(locale, path),
      languages: { ...Object.fromEntries(routing.locales.map((l) => [l, abs(l, path)])), "x-default": abs(routing.defaultLocale, path) },
    },
    openGraph: { title, description, url: abs(locale, path), siteName: siteConfig.name, locale: locale === "ne" ? "ne_NP" : "en_US", type: "website", images: [{ url: `/og${path === "/" ? "/home" : path}`, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const absoluteUrl = abs;
