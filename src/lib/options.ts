import "server-only";
import type { Locale } from "@/i18n/routing";
import { getServices } from "./content";

export const serviceOptions = (locale: Locale) => getServices().map((s) => ({ value: s.slug, label: s.name[locale] }));

/* No currency figures are assumed. TODO: client to confirm budget bands. */
export const budgetBands = [
  { id: "exploring", label: { en: "Still exploring, no budget set", ne: "अझै अन्वेषणमा, बजेट तय छैन" } },
  { id: "focused", label: { en: "Focused: one study or one outlet", ne: "सीमित: एउटा अध्ययन वा एउटा आउटलेट" } },
  { id: "growth", label: { en: "Growth: a full setup or several sites", ne: "विस्तार: पूर्ण स्थापना वा धेरै स्थान" } },
  { id: "major", label: { en: "Major: a mall, hotel, hospital or multi-year programme", ne: "ठूलो: मल, होटल, अस्पताल वा बहुवर्षीय कार्यक्रम" } },
] as const;

export const budgetOptions = (locale: Locale) => budgetBands.map((b) => ({ value: b.id, label: b.label[locale] }));
