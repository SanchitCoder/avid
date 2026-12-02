import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/pages/LegalPage";
import { resolveLocale } from "@/lib/params";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legalMetadata(await resolveLocale(params), "privacy");
}

export default async function PrivacyPage({ params }: Props) {
  return <LegalPage locale={await resolveLocale(params)} slug="privacy" />;
}
