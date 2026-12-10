import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { getPages } from "@/lib/content";
import { resolveLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

/* Pages created in the CMS. Anything else that reaches this route is a 404. */
type Props = { params: Promise<{ locale: string; rest: string[] }> };

export const generateStaticParams = () => getPages().map((p) => ({ rest: [p.slug] }));

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const { rest } = await params;
  const page = rest.length === 1 ? getPages().find((p) => p.slug === rest[0]) : undefined;
  if (!page) notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await load(params);
  return pageMetadata({ locale, path: `/${page.slug}`, title: page.title[locale], description: page.intro[locale] });
}

export default async function CustomPage({ params }: Props) {
  const { locale, page } = await load(params);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: page.title[locale] }]} kicker="Avid Partners" title={page.title[locale]} intro={page.intro[locale]} image={{ src: page.image, alt: page.imageAlt[locale] }} />
      <div className="wrap section !pt-6">
        {page.sections.map((section, i) => (
          <section key={i} className="grid gap-x-8 gap-y-5 border-t border-slate py-10 lg:grid-cols-12">
            <h2 className="display t-3 lg:col-span-4">{section.heading[locale]}</h2>
            <div className="max-w-[68ch] space-y-4 lg:col-span-8">
              {section.body[locale].split(/\n{2,}/).filter(Boolean).map((text, n) => <p key={n} className="whitespace-pre-line">{text}</p>)}
              {section.image && <Photo src={section.image} alt={section.imageAlt[locale]} sizes="(min-width: 64rem) 55vw, 100vw" className="cut-corner mt-6 aspect-[3/2]" />}
            </div>
          </section>
        ))}
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
