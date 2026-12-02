import { NextResponse } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildSearchIndex } from "@/lib/search-index";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return NextResponse.json([], { status: 404 });
  return NextResponse.json(buildSearchIndex(locale));
}
