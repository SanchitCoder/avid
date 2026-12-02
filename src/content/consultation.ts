// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
// The English label is what the webhook receives, whatever language the visitor used.
import { l, type L } from "./types";

export type Choice = { id: string; label: L };
const choice = (id: string, en: string, ne: string): Choice => ({ id, label: l(en, ne) });

export const franchiseTypes = [
  { id: "buy", label: l("Buy a franchise", "फ्रेन्चाइज किन्ने"), body: l("Own and run an outlet of an existing brand.", "स्थापित ब्रान्डको आउटलेट आफैँ चलाउने।") },
  { id: "develop", label: l("Develop your own franchise", "आफ्नै फ्रेन्चाइज विकास गर्ने"), body: l("Grow your business through franchise partners.", "फ्रेन्चाइज साझेदारमार्फत आफ्नो व्यवसाय विस्तार गर्ने।") },
] as const;

export type FranchiseType = (typeof franchiseTypes)[number]["id"];
export const isFranchiseType = (v: unknown): v is FranchiseType => v === "buy" || v === "develop";

export const consultationChoices = {
  sector: [
    choice("food-beverage", "Food & beverage", "खाद्य र पेय"),
    choice("fashion", "Fashion & apparel", "फेसन र पहिरन"),
    choice("lifestyle", "Beauty, fitness & lifestyle", "सौन्दर्य, फिटनेस र जीवनशैली"),
    choice("retail", "Retail", "रिटेल"),
    choice("hospitality", "Hospitality", "आतिथ्य"),
    choice("healthcare", "Healthcare", "स्वास्थ्य सेवा"),
    choice("fmcg", "FMCG", "एफएमसीजी"),
    choice("publication", "Publication", "प्रकाशन"),
    choice("other", "Other / not sure yet", "अन्य / अझै निश्चित छैन"),
  ],
  timeline: [
    choice("asap", "As soon as possible", "सकेसम्म चाँडो"),
    choice("3-months", "Within 3 months", "३ महिनाभित्र"),
    choice("6-months", "In 3 to 6 months", "३ देखि ६ महिनामा"),
    choice("exploring", "Later, still exploring", "पछि, अझै अन्वेषणमा"),
  ],
  space: [
    choice("have", "I already have a space", "ठाउँ छ"),
    choice("looking", "I am looking for one", "ठाउँ खोज्दैछु"),
    choice("not-yet", "Not yet", "अझै छैन"),
  ],
  outlets: [
    choice("pre-launch", "Not trading yet", "अझै सुरु भएको छैन"),
    choice("1", "1 outlet", "१ आउटलेट"),
    choice("2-5", "2 to 5 outlets", "२ देखि ५ आउटलेट"),
    choice("6-20", "6 to 20 outlets", "६ देखि २० आउटलेट"),
    choice("20-plus", "More than 20 outlets", "२० भन्दा बढी आउटलेट"),
  ],
  contactMethod: [
    choice("phone", "Phone call", "फोन कल"),
    choice("whatsapp", "WhatsApp", "WhatsApp"),
    choice("email", "Email", "इमेल"),
    choice("video", "Video call", "भिडियो कल"),
  ],
  preferredTime: [
    choice("morning", "Morning (Nepal time)", "बिहान (नेपाली समय)"),
    choice("afternoon", "Afternoon (Nepal time)", "दिउँसो (नेपाली समय)"),
    choice("evening", "Evening (Nepal time)", "साँझ (नेपाली समय)"),
  ],
} satisfies Record<string, Choice[]>;

export type ChoiceField = keyof typeof consultationChoices;
