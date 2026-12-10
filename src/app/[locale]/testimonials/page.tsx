import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { VideoFacade } from "@/components/integrations/VideoFacade";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { getTestimonials } from "@/lib/content";
import { resolveLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { videoEmbed } from "@/lib/video";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/testimonials", title: t("testimonialsTitle"), description: t("testimonialsDescription") });
}

export default async function Testimonials({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const items = getTestimonials();
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.testimonials") }]} kicker={t("testimonials.kicker")} title={t("testimonials.title")} intro={t("testimonials.intro")} />
      <div className="wrap pb-24">
        {items.length === 0 ? (
          /* Nothing is shown until a real client's words are added in the CMS. */
          <p className="display t-3 flex items-center gap-4 border-y border-slate py-16"><span aria-hidden="true" className="tri" />{t("testimonials.empty")}</p>
        ) : (
          <ul className="border-b border-slate">
            {items.map((item, i) => {
              const hasVideo = Boolean(item.videoFile || videoEmbed(item.videoUrl));
              return (
                <li key={item.slug} className="grid items-center gap-x-8 gap-y-6 border-t border-slate py-12 lg:grid-cols-12">
                  {(hasVideo || item.photo) && (
                    <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                      {item.videoFile ? (
                        <video controls preload="metadata" poster={item.photo ?? undefined} className="aspect-video w-full bg-slate" aria-label={`${t("testimonials.watch")}: ${item.name}`}>
                          <source src={item.videoFile} />
                        </video>
                      ) : hasVideo ? (
                        <VideoFacade url={item.videoUrl ?? undefined} poster={<Photo src={item.photo} alt="" sizes="(min-width: 64rem) 40vw, 100vw" className="!absolute inset-0" />} />
                      ) : (
                        <Photo src={item.photo} alt={item.name} sizes="(min-width: 64rem) 40vw, 100vw" className="cut-corner aspect-[4/3]" />
                      )}
                    </div>
                  )}
                  <figure className={`lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                    {item.quote[locale] && <blockquote className="display t-3">“{item.quote[locale]}”</blockquote>}
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span aria-hidden="true" className="tri" />
                      <span><span className="font-semibold">{item.name}</span>{[item.role, item.company].filter(Boolean).length > 0 && <span className="block text-sm text-slate-600">{[item.role, item.company].filter(Boolean).join(", ")}</span>}</span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
