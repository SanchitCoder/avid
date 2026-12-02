import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), ...sectors.map((s) => `/sectors/${s.slug}`), "/work", "/contact", "/privacy", "/terms", "/cookies"];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/services") ? 0.8 : 0.6,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, path)])) },
    })),
  );
}
