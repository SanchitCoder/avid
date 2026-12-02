import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import type { ImageKey } from "@/content/image-manifest";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";

export function PageHero({ locale, crumbs, kicker, title, intro, image, dark = false, position, children }: {
  locale: Locale; crumbs: { name: string; path?: string }[]; kicker: string; title: string; intro?: string; image?: ImageKey; dark?: boolean; position?: string; children?: ReactNode;
}) {
  return (
    <section className={`${dark ? "on-dark" : ""} lattice overflow-hidden`}>
      <div className={`grid lg:grid-cols-12 ${image ? "lg:min-h-[34rem]" : ""}`}>
        <div className={`wrap flex flex-col pt-4 pb-14 lg:pb-20 ${image ? "lg:col-span-7 lg:pr-8" : "lg:col-span-12"}`}>
          <Breadcrumbs locale={locale} items={crumbs} />
          <p className="label mt-10 flex items-center gap-3 lg:mt-16"><span aria-hidden="true" className="tri" />{kicker}</p>
          <h1 className={`display t-1 mt-5 ${image ? "max-w-[15ch]" : "max-w-[17ch]"}`}>{title}</h1>
          {intro && <p className="lede mt-7 max-w-[50ch]">{intro}</p>}
          {children}
        </div>
        {image && (
          <Photo name={image} locale={locale} preload position={position} sizes="(min-width: 64rem) 42vw, 100vw" className="aspect-[4/3] [clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)] lg:col-span-5 lg:aspect-auto lg:[clip-path:polygon(32%_0,100%_0,100%_100%,0_100%)]" />
        )}
      </div>
    </section>
  );
}
