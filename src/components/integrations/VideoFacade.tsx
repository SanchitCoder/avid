"use client";
import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { videoEmbed } from "@/lib/video";

/** Click-to-load: no third-party code until the visitor asks for the film. */
export function VideoFacade({ url, poster }: { url?: string; poster: ReactNode }) {
  const t = useTranslations("video");
  const [playing, setPlaying] = useState(false);
  const embed = videoEmbed(url);
  return (
    <div className="cut-corner relative aspect-video overflow-hidden bg-slate">
      {playing && embed ? (
        <iframe src={embed} title={t("iframeTitle")} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
      ) : (
        <>
          {poster}
          <div className="absolute inset-0 grid place-items-center">
            {embed ? (
              <button type="button" onClick={() => setPlaying(true)} className="btn btn-amber">
                <span aria-hidden="true" className="h-4 w-4 bg-slate [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                {t("play")}
              </button>
            ) : (
              <p className="on-dark label flex items-center gap-3 px-5 py-4"><span aria-hidden="true" className="tri" />{t("pending")}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
