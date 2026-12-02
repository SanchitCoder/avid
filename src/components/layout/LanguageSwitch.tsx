"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const names = { en: { short: "EN", long: "English" }, ne: { short: "ने", long: "नेपाली" } } as const;

export function LanguageSwitch({ long = false }: { long?: boolean }) {
  const current = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  return (
    <ul aria-label={t("language")} className="flex items-center">
      {routing.locales.map((locale) => (
        <li key={locale}>
          <Link
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            aria-label={long ? undefined : `${names[locale].short} · ${names[locale].long}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-semibold decoration-amber decoration-2 underline-offset-8 hover:underline aria-[current]:underline"
          >
            {names[locale][long ? "long" : "short"]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
