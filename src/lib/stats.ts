import "server-only";
import type { Locale } from "@/i18n/routing";
import { getNetwork, getProjects, getSettings } from "./content";

const labels = {
  years: { en: "years in practice", ne: "वर्षको अनुभव" },
  mall: { en: "mall projects", ne: "मल आयोजना" },
  regions: { en: "regions in Nepal", ne: "नेपालका क्षेत्र" },
  hubs: { en: "global hubs", ne: "विश्वव्यापी केन्द्र" },
  clients: { en: "national & international clients", ne: "स्वदेशी र विदेशी ग्राहक" },
  retail: { en: "retail brands", ne: "रिटेल ब्रान्ड" },
};

/** Every figure is counted from the content, so none can drift or be invented. */
export function stats(locale: Locale) {
  const projects = getProjects();
  const network = getNetwork();
  const count = (...c: string[]) => projects.filter((p) => c.includes(p.category)).length;
  return [
    { value: getSettings().yearsInPractice, label: labels.years[locale] },
    { value: String(count("mall")), label: labels.mall[locale] },
    { value: String(network.regions.length), label: labels.regions[locale] },
    { value: String(network.hubs.length), label: labels.hubs[locale] },
    { value: `${count("national", "international")}+`, label: labels.clients[locale] },
    { value: String(count("retail")), label: labels.retail[locale] },
  ].filter((s) => s.value && s.value !== "0" && s.value !== "0+");
}
