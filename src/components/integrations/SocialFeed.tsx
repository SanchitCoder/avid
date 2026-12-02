import { optional, siteConfig } from "@/config/site";
import { LazyFrame } from "./LazyFrame";

/** Stays hidden until SOCIAL_FEED_EMBED_URL is configured. */
export function SocialFeed({ title }: { title: string }) {
  const url = optional(siteConfig.integrations.socialFeedUrl);
  if (!url) return null;
  return (
    <section className="mt-16">
      <h2 className="label mb-4 text-amber">{title}</h2>
      <LazyFrame src={url} title={title} className="h-96 bg-slate" />
    </section>
  );
}
