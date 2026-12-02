"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { Arrow } from "@/components/ui/Arrow";

export default function NotFound() {
  const t = useTranslations();
  const links = [["/", "nav.home"], ["/services", "nav.allServices"], ["/work", "nav.work"], ["/about", "nav.about"], ["/contact", "nav.contact"]] as const;
  return (
    <section className="on-dark lattice overflow-hidden">
      <title>{`${t("notFound.code")} | Avid Partners`}</title>
      <div className="wrap section grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label text-amber">{t("notFound.code")}</p>
          <h1 className="display t-1 mt-5 max-w-[13ch]">{t("notFound.title")}</h1>
          <p className="lede mt-6">{t("notFound.body")}</p>
          <ul className="mt-8 border-b border-slate-600">
            {links.map(([href, key]) => (
              <li key={href} className="border-t border-slate-600"><Link href={href} className="display t-4 flex min-h-16 items-center justify-between gap-4 py-3 hover:text-amber">{t(key)} <Arrow /></Link></li>
            ))}
          </ul>
        </div>
        {/* The mark with its apex missing: the plot still to be built. */}
        <Logo variant="mark" title="" className="mx-auto w-full max-w-sm overflow-visible lg:col-span-4 lg:col-start-9 [&_polygon:first-child]:[transform-box:fill-box] [&_polygon:first-child]:origin-center [&_polygon:first-child]:translate-x-[150px] [&_polygon:first-child]:-translate-y-[10px] [&_polygon:first-child]:rotate-[18deg] [&_polygon:first-child]:fill-transparent [&_polygon:first-child]:stroke-amber [&_polygon:first-child]:stroke-[4]" />
      </div>
    </section>
  );
}
