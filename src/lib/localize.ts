import type { Locale } from "@/i18n/routing";
import type { Localized } from "@/content/types";

function isPair(v: object): v is { en: string; ne: string } {
  const keys = Object.keys(v);
  return keys.length === 2 && "en" in v && "ne" in v && typeof v.en === "string" && typeof v.ne === "string";
}

/** Deep-resolves every bilingual pair in a content object to the active locale. */
export function localize<T>(value: T, locale: Locale): Localized<T> {
  if (Array.isArray(value)) return value.map((v) => localize(v, locale)) as Localized<T>;
  if (value && typeof value === "object") {
    if (isPair(value)) return value[locale] as Localized<T>;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, locale)])) as Localized<T>;
  }
  return value as Localized<T>;
}

const digits = "०१२३४५६७८९";
/** Devanagari digits for the Nepali locale. */
export const num = (value: string | number, locale: Locale) =>
  locale === "ne" ? String(value).replace(/\d/g, (d) => digits[Number(d)]) : String(value);
