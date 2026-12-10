import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { optional, siteConfig } from "@/config/site";
import { VideoFacade } from "@/components/integrations/VideoFacade";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { getSettings } from "@/lib/content";

export async function VideoSection({ locale, index }: { locale: Locale; index: number }) {
  const t = await getTranslations({ locale, namespace: "video" });
  const s = getSettings();
  return (
    <section aria-labelledby="video-title" className="section wrap">
      <SectionHead index={index} locale={locale} kicker={t("kicker")} title={t("title")} id="video-title" />
      <div className="mt-12 lg:ml-[25%]">
        <VideoFacade url={s.videoUrl || optional(siteConfig.integrations.videoUrl)} poster={<Photo src={s.workImage} alt={s.workImageAlt[locale]} sizes="(min-width: 64rem) 68vw, 100vw" className="!absolute inset-0" />} />
      </div>
    </section>
  );
}
