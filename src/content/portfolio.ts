// NEEDS NATIVE REVIEW: the second argument of every l() call is draft Nepali.
// Client and brand names are third-party trademarks and stay in their own spelling.
import { l, type L } from "./types";

export const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/\+/g, "plus").replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type Category = "mall" | "national" | "international" | "retail";

export type Project = {
  slug: string;
  name: string;
  category: Category;
  location?: L;
  group?: L;
  /** TODO: client to supply. A card grows into a case study once these are filled. */
  caseStudy: { challenge?: L; approach?: L; outcome?: L };
};

type Extra = Partial<Pick<Project, "location" | "group">>;
const make = (category: Category) => (name: string, extra: Extra = {}): Project => ({
  slug: slugify(name),
  name,
  category,
  caseStudy: { challenge: undefined, approach: undefined, outcome: undefined }, // TODO: challenge, approach, outcome
  ...extra,
});

const mall = make("mall");
const national = make("national");
const international = make("international");
const retail = make("retail");

// Only locations stated in the client's material are listed. TODO: client to confirm the rest.
export const malls: Project[] = [
  mall("Civil Mall", { location: l("Sundhara, Kathmandu", "सुन्धारा, काठमाडौं") }),
  mall("Labim Mall"),
  mall("Chhaya Center"),
  mall("KL Tower"),
  mall("Pokhara Trade Mall", { location: l("Pokhara", "पोखरा") }),
  mall("The Hub", { location: l("Narayanghat", "नारायणघाट") }),
  mall("Narayani Mall"),
  mall("Central Mall", { location: l("Biratnagar", "विराटनगर") }),
  mall("Centurion Mall"),
  mall("Skyline Mall"),
  mall("SR Mall"),
  mall("CTC Mall"),
];

export const nationalClients: Project[] = [
  national("Bits n Bites Food Court", { location: l("City Center, Kamalpokhari", "सिटी सेन्टर, कमलपोखरी") }),
  national("Central Food Court", { location: l("Civil Mall", "सिभिल मल") }),
  national("Gorkha Kitchen", { location: l("Gorkha Department Store, Itahari", "गोर्खा डिपार्टमेन्ट स्टोर, इटहरी") }),
  national("Wai Wai City"),
  national("The International Club", { location: l("Kathmandu Recreation Center", "काठमाडौं रिक्रिएसन सेन्टर") }),
  national("KFC / Pizza Hut"),
  national("Imago Dei"),
  national("The Factory"),
  national("Third Eye Restaurant"),
  national("Ying Yang Restaurant"),
  national("Himalayan Java"),
  national("Mango Tree"),
];

export const internationalClients: Project[] = [
  "Compunication", "Danport", "Finnmap FM-International", "IFB", "Max Healthcare", "Perodua",
  "Seagram's", "Amore Gourmet Italian Gelato", "Turning Point", "International Labour Organization", "Cisco", "Solutions",
].map((n) => international(n));

export const retailGroups = {
  fashion: l("Fashion & apparel", "फेसन र पहिरन"),
  food: l("Food & beverage", "खाद्य र पेय"),
  lifestyle: l("Beauty, accessories & lifestyle", "सौन्दर्य, सहायक सामग्री र जीवनशैली"),
};

export const retailBrands: Project[] = (
  [
    ["Allen Solly", "fashion"], ["Pantaloons", "fashion"], ["Sunglass Hut", "lifestyle"], ["Krispy Kreme", "food"],
    ["H&M", "fashion"], ["Van Heusen", "fashion"], ["People", "fashion"], ["W", "fashion"], ["Burger King", "food"],
    ["Forever 21", "fashion"], ["Louis Philippe", "fashion"], ["Max", "fashion"], ["Pure Home + Living", "lifestyle"],
    ["Subway", "food"], ["Uniqlo", "fashion"], ["Planet Fashion", "fashion"], ["Claire's", "lifestyle"],
    ["Gold's Gym", "lifestyle"], ["McDonald's", "food"], ["Sephora", "lifestyle"],
  ] as const
).map(([name, g]) => retail(name, { group: retailGroups[g] }));

export const allProjects = [...malls, ...nationalClients, ...internationalClients, ...retailBrands];

export const pickProjects = (...names: string[]) =>
  names.map((n) => allProjects.find((p) => p.name === n)).filter((p): p is Project => Boolean(p));
