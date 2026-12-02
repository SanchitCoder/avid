import type { Locale } from "@/i18n/routing";
import { services } from "@/content/services";
import { budgetBands } from "@/content/company";

export const serviceOptions = (locale: Locale) => services.map((s) => ({ value: s.slug, label: s.name[locale] }));
export const budgetOptions = (locale: Locale) => budgetBands.map((b) => ({ value: b.id, label: b.label[locale] }));
