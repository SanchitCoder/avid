/**
 * Reads the content the CMS writes into content/. Server only.
 * In development every call reads from disk, so saved edits show on refresh.
 */
import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { L, Localized } from "@/content/types";
import textDefaults from "@/content/text-defaults.json";
import config from "../../keystatic.config";
import type { Locale } from "@/i18n/routing";
import { localize } from "./localize";

export type Slugged = { slug: string; order?: number | null };
export type CapabilityGroup = { title: L; items: L[] };
export type Titled = { title: L; body: L };

export type Service = Slugged & {
  name: L; line: L; headline: L; intro: L; image?: string | null; imageAlt: L;
  problemTitle: L; problemBody: L; problemPoints: L[]; groups: CapabilityGroup[]; how: Titled[];
  sectors: string[]; faq: { q: L; a: L }[]; gallery: { image?: string | null; caption: L; alt: L }[];
};
export type Sector = Slugged & {
  name: L; headline: L; intro: L; image?: string | null; imageAlt: L; highlights: L[]; groups: CapabilityGroup[]; services: string[];
};
export type Category = "mall" | "national" | "international" | "retail";
export type Project = Slugged & {
  name: string; category: Category; group?: "none" | "fashion" | "food" | "lifestyle"; location: L; logo?: string | null;
  whatWeDid: L; photos: { image?: string | null; alt: L }[]; sectors: string[];
};
export type Testimonial = Slugged & { name: string; role?: string; company?: string; quote: L; photo?: string | null; videoUrl?: string | null; videoFile?: string | null };
export type CustomPage = Slugged & {
  published: boolean; showInMenu: boolean; showInFooter: boolean; title: L; intro: L; image?: string | null; imageAlt: L;
  sections: { heading: L; body: L; image?: string | null; imageAlt: L }[];
};
export type LegalDoc = { title: L; intro: L; sections: { heading: L; paragraphs: L[] }[] };
export type Settings = {
  tagline: L; yearsInPractice: string; email?: string; phone?: string; whatsapp?: string; address?: string; officeHours?: string;
  instagram?: string | null; facebook?: string | null; linkedin?: string | null; youtube?: string | null; videoUrl?: string | null;
  heroImage?: string | null; heroImageAlt: L; aboutImage?: string | null; aboutImageAlt: L; contactImage?: string | null; contactImageAlt: L; workImage?: string | null; workImageAlt: L;
};
export type Usp = { title: L; statement: L; body: L };
export type Company = {
  story: L[]; vision: L; mission: L; values: Titled[]; usps: { tailor: Usp; success: Usp; network: Usp };
  process: { title: L; body: L; output: L; highlight?: boolean }[]; widerCapabilities: L[];
  team: { name: string; role: L; photo?: string | null }[];
};
export type Place = { id: string; name: L; latitude: number; longitude: number; headquarters?: boolean; label: string };
export type Network = { regions: Place[]; hubs: Place[] };
export type Chatbot = { greeting: L; notes?: string; answers: { question: string; answer: string }[] };

const root = path.join(process.cwd(), "content");
const cache = new Map<string, unknown>();

type Field = { kind: string; fields?: Record<string, Field>; element?: Field; defaultValue?: () => unknown };

/**
 * The editor leaves empty fields out of the file altogether. Walking the CMS schema
 * puts every field back, and lets an empty translation fall back to the other language.
 */
function shape(value: unknown, field: Field): unknown {
  if (field.kind === "array") return (Array.isArray(value) ? value : []).map((v) => shape(v, field.element!));
  if (field.kind === "object") {
    const source = (value ?? {}) as Record<string, unknown>;
    const out: Record<string, unknown> = Object.fromEntries(Object.entries(field.fields!).map(([k, f]) => [k, shape(source[k], f)]));
    const keys = Object.keys(field.fields!);
    if (keys.length === 2 && keys.includes("en") && keys.includes("ne")) return { en: out.en || out.ne, ne: out.ne || out.en };
    return out;
  }
  return value ?? field.defaultValue?.() ?? null;
}

const record = (schema: unknown): Field => ({ kind: "object", fields: schema as Record<string, Field> });
const singletonSchema = (name: string) => record((config.singletons as Record<string, { schema: unknown }>)[name].schema);
const collectionSchema = (name: string) => record((config.collections as Record<string, { schema: unknown }>)[name].schema);

function remember<T>(key: string, load: () => T): T {
  if (process.env.NODE_ENV !== "production") return load();
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as T;
}

const parse = (file: string): unknown => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const one = <T>(name: string) => remember(name, () => shape(parse(`${name}.json`), singletonSchema(name)) as T);

function many<T extends Slugged>(folder: string): T[] {
  return remember(folder, () => {
    let files: string[] = [];
    try {
      files = readdirSync(path.join(root, folder)).filter((f) => f.endsWith(".json"));
    } catch {
      return [];
    }
    const schema = collectionSchema(folder);
    return files
      .map((f) => ({ ...(shape(parse(`${folder}/${f}`), schema) as T), slug: f.slice(0, -5) }))
      .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.slug.localeCompare(b.slug));
  });
}

export const getSettings = () => one<Settings>("settings");
export const getCompany = () => one<Company>("company");
export const getNetwork = () => one<Network>("network");
export const getChatbot = () => one<Chatbot>("chatbot");
export const getServices = () => many<Service>("services");
export const getSectors = () => many<Sector>("sectors");
export const getProjects = () => many<Project>("projects");
export const getTestimonials = () => many<Testimonial>("testimonials");
export const getPages = () => many<CustomPage>("pages").filter((p) => p.published !== false);
export function getLegal(slug: "privacy" | "terms" | "cookies"): LegalDoc {
  const found = many<LegalDoc & Slugged>("legal").find((d) => d.slug === slug);
  return found ?? { title: { en: "", ne: "" }, intro: { en: "", ne: "" }, sections: [] };
}

export const getService = (slug: string) => getServices().find((s) => s.slug === slug);
export const getSector = (slug: string) => getSectors().find((s) => s.slug === slug);

type Phrases = Record<string, unknown>;

/** A label cleared in the editor keeps its default wording rather than going blank. */
function withDefaults(value: unknown, fallback: unknown): unknown {
  const f = fallback as Phrases;
  const v = (value ?? {}) as Phrases;
  if (typeof f.en === "string") return { en: v.en || v.ne || f.en, ne: v.ne || v.en || f.ne };
  return Object.fromEntries(Object.keys(f).map((k) => [k, withDefaults(v[k], f[k])]));
}

/** Interface wording (headings, buttons, labels) for one language. */
export const getMessages = (locale: Locale) => localize(remember("text", () => withDefaults(parse("text.json"), textDefaults) as Phrases), locale) as Localized<Phrases>;
