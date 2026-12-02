import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export async function Breadcrumbs({ locale, items }: { locale: Locale; items: { name: string; path?: string }[] }) {
  const t = await getTranslations({ locale });
  const trail = [{ name: t("nav.home"), path: "/" }, ...items];
  return (
    <>
      <nav aria-label={t("breadcrumb")}>
        <ol className="flex flex-wrap items-center gap-x-3 text-sm">
          {trail.map((item, i) => (
            <li key={item.name} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="tri scale-75" />}
              {item.path && i < trail.length - 1 ? (
                <Link href={item.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{item.name}</Link>
              ) : (
                <span aria-current={i === trail.length - 1 ? "page" : undefined} className="inline-flex min-h-11 items-center opacity-80">{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, ...(item.path ? { item: absoluteUrl(locale, item.path) } : {}) })),
        }}
      />
    </>
  );
}
