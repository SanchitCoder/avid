import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { WhyAvid } from "@/components/sections/WhyAvid";
import { NetworkSection } from "@/components/sections/NetworkSection";
import { SectorsMosaic } from "@/components/sections/SectorsMosaic";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { VideoSection } from "@/components/sections/VideoSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { resolveLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return { ...pageMetadata({ locale, path: "/", title: t("homeTitle"), description: t("siteDescription") }), title: { absolute: t("siteTitle") } };
}

export default async function Home({ params }: Props) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Hero locale={locale} />
      <TrustStrip locale={locale} />
      <ServicesIndex locale={locale} index={1} />
      <WhyAvid locale={locale} index={2} />
      <NetworkSection locale={locale} index={3} />
      <SectorsMosaic locale={locale} index={4} />
      <FeaturedWork locale={locale} index={5} />
      <ProcessSteps locale={locale} index={6} />
      <VideoSection locale={locale} index={7} />
      <CtaBand locale={locale} />
    </>
  );
}
