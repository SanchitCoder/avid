import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { optional, siteConfig } from "@/config/site";
import { VideoFacade } from "@/components/integrations/VideoFacade";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";

export async function VideoSection({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "video" });
  return (
    <section aria-labelledby="video-title" className="section wrap">
      <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="video-title" />
      <div className="mt-12 lg:ml-[25%]">
        {/* TODO: client to supply a video. Set VIDEO_URL. */}
        <VideoFacade url={optional(siteConfig.integrations.videoUrl)} poster={<Photo name="work" locale={locale} sizes="(min-width: 64rem) 68vw, 100vw" className="!absolute inset-0" />} />
      </div>
    </section>
  );
}
