"use client";
import { useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { num } from "@/lib/localize";
import type { Locale } from "@/i18n/routing";

const subscribe = (cb: () => void) => {
  const timer = window.setInterval(cb, 15_000);
  return () => window.clearInterval(timer);
};

// Spelled out here because many browsers ship without Nepali date data.
const days: Record<string, string> = { Sunday: "आइतबार", Monday: "सोमबार", Tuesday: "मंगलबार", Wednesday: "बुधबार", Thursday: "बिहीबार", Friday: "शुक्रबार", Saturday: "शनिबार" };

function read(locale: Locale) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("weekday");
  return `${locale === "ne" ? days[day] : day}, ${num(`${get("hour")}:${get("minute")}`, locale)}`;
}

export function KathmanduTime() {
  const locale = useLocale() as Locale;
  const now = useSyncExternalStore(subscribe, () => read(locale), () => "—");
  return <span>{now}</span>;
}
