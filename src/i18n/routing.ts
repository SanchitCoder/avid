import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ne"],
  defaultLocale: "en",
  localePrefix: "always",
  // hreflang is emitted through page metadata and the sitemap, using SITE_URL.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
