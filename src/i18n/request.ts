import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import { en } from "@/content/messages/en";
import { ne } from "@/content/messages/ne";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return { locale, messages: locale === "ne" ? ne : en, timeZone: "Asia/Kathmandu" };
});
