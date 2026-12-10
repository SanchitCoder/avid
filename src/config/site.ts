/**
 * Every external ID, number, address and feature flag lives here.
 * Values come from environment variables (see .env.example). A missing value stays
 * a TODO_ placeholder, and the feature that needs it renders nothing or a fallback.
 * Server-only: client components receive what they need as props.
 */
import "server-only";
import { getSettings } from "@/lib/content";

const read = (value: string | undefined, placeholder: `TODO_${string}`): string => value?.trim() || placeholder;

/** True when a real value has been supplied. */
export const isSet = (value: string): boolean => !value.startsWith("TODO_");
/** The value, or undefined while it is still a placeholder. */
export const optional = (value: string): string | undefined => (isSet(value) ? value : undefined);

const env = process.env;

export const siteConfig = {
  name: "Avid Partners",
  url: (
    env.SITE_URL?.trim() ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),

  contact: {
    email: read(env.CONTACT_EMAIL, "TODO_CONTACT_EMAIL"),
    phone: read(env.CONTACT_PHONE, "TODO_CONTACT_PHONE"),
    whatsapp: read(env.WHATSAPP_NUMBER, "TODO_WHATSAPP_NUMBER"),
    streetAddress: read(env.OFFICE_STREET_ADDRESS, "TODO_OFFICE_STREET_ADDRESS"),
    city: "Kathmandu",
    countryCode: "NP",
    officeHours: read(env.OFFICE_HOURS, "TODO_OFFICE_HOURS"),
    timeZone: "Asia/Kathmandu",
    utcOffset: "UTC+5:45",
  },

  integrations: {
    bookingUrl: read(env.BOOKING_URL, "TODO_BOOKING_URL"),
    mapEmbedUrl: read(env.MAP_EMBED_URL, "TODO_MAP_EMBED_URL"),
    chatProvider: read(env.CHAT_PROVIDER, "TODO_CHAT_PROVIDER"),
    chatId: read(env.CHAT_ID, "TODO_CHAT_ID"),
    ga4Id: read(env.GA4_ID, "TODO_GA4_ID"),
    hotjarId: read(env.HOTJAR_ID, "TODO_HOTJAR_ID"),
    videoUrl: read(env.VIDEO_URL, "TODO_VIDEO_URL"),
    socialFeedUrl: read(env.SOCIAL_FEED_EMBED_URL, "TODO_SOCIAL_FEED_EMBED_URL"),
  },

  social: {
    LinkedIn: read(env.SOCIAL_LINKEDIN_URL, "TODO_LINKEDIN_URL"),
    Facebook: read(env.SOCIAL_FACEBOOK_URL, "TODO_FACEBOOK_URL"),
    Instagram: read(env.SOCIAL_INSTAGRAM_URL, "TODO_INSTAGRAM_URL"),
    YouTube: read(env.SOCIAL_YOUTUBE_URL, "TODO_YOUTUBE_URL"),
  },

  flags: {
    /** TODO: client approval of the tagline */
    taglineApproved: false,
    /** TODO: confirm success-fee model with client */
    successFeeConfirmed: false,
  },
};

/**
 * The one webhook that receives every form. Read on the server only; the address
 * never reaches the browser.
 */
export const leadWebhook = () => ({
  url: process.env.LEAD_WEBHOOK_URL?.trim() || undefined,
  token: process.env.LEAD_WEBHOOK_TOKEN?.trim() || undefined,
});

/** Values typed in the CMS win; environment variables are the fallback. */
export const publicContact = () => {
  const s = getSettings();
  return {
    email: s.email || optional(siteConfig.contact.email),
    phone: s.phone || optional(siteConfig.contact.phone),
    whatsapp: s.whatsapp || optional(siteConfig.contact.whatsapp),
    streetAddress: s.address || optional(siteConfig.contact.streetAddress),
    officeHours: s.officeHours || optional(siteConfig.contact.officeHours),
  };
};

/** The AI assistant is on when a Gemini API key is present. */
export const chatConfig = () => ({
  enabled: Boolean(process.env.GEMINI_API_KEY?.trim()),
  model: process.env.CHAT_MODEL?.trim() || "gemini-3.5-flash-lite",
  dailyLimit: Number(process.env.CHAT_DAILY_LIMIT) || 500,
});

export const socialLinks = () => {
  const s = getSettings();
  const fromCms: Record<string, string | null | undefined> = { LinkedIn: s.linkedin, Facebook: s.facebook, Instagram: s.instagram, YouTube: s.youtube };
  return Object.entries(siteConfig.social).flatMap(([label, fallback]) => {
    const url = fromCms[label] || optional(fallback);
    return url ? [{ label, url }] : [];
  });
};
