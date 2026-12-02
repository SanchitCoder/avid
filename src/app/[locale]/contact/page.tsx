import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { optional, publicContact, siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { Booking } from "@/components/integrations/Booking";
import { OfficeMap } from "@/components/integrations/OfficeMap";
import { ContactForm } from "@/components/pages/ContactForm";
import { KathmanduTime } from "@/components/pages/KathmanduTime";
import { SectionHead } from "@/components/ui/SectionHead";
import { Arrow } from "@/components/ui/Arrow";
import { franchiseTypes } from "@/content/consultation";
import { budgetOptions, serviceOptions } from "@/lib/options";
import { resolveLocale } from "@/lib/params";
import { num } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/contact", title: t("contactTitle"), description: t("contactDescription") });
}

export default async function Contact({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const c = publicContact();
  const pending = <span className="text-slate-300">{t("contact.pending")}</span>;
  const rows: [string, React.ReactNode][] = [
    [t("contact.address"), <>{c.streetAddress ? <>{c.streetAddress}<br /></> : null}{t("hero.place")}{!c.streetAddress && <><br />{pending}</>}</>],
    [t("contact.email"), c.email ? <a className="underline" href={`mailto:${c.email}`}>{c.email}</a> : pending],
    [t("contact.phone"), c.phone ? <a className="underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a> : pending],
    [t("contact.whatsapp"), c.whatsapp ? <a className="underline" data-track="whatsapp_click" data-label="contact" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t("whatsapp.prefill"))}`}>{t("whatsapp.label")}</a> : pending],
    [t("contact.hours"), <>{c.officeHours ?? <span className="text-slate-300">{t("contact.hoursPending")}</span>}<br /><span className="text-sm">NPT, {num(siteConfig.contact.utcOffset, locale)}</span></>],
    [t("contact.timeNow"), <KathmanduTime key="time" />],
  ];
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: t("nav.contact") }]} kicker={t("contact.kicker")} title={t("contact.title")} intro={t("contact.intro")} image="contact">
        <div className="mt-8 flex flex-wrap gap-x-8">
          <a href="#enquiry" className="textlink">{t("contact.formTitle")}</a>
          <a href="#booking" className="textlink">{t("contact.bookingTitle")}</a>
          <a href="#office" className="textlink">{t("contact.officeTitle")}</a>
        </div>
      </PageHero>
      <div className="wrap section grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <section id="enquiry" aria-labelledby="enquiry-title" className="lg:col-span-7">
          <h2 id="enquiry-title" className="display t-2 mb-8 border-t border-slate pt-4">{t("contact.formTitle")}</h2>
          <ContactForm services={serviceOptions(locale)} budgets={budgetOptions(locale)} contact={{ email: c.email, phone: c.phone }} />
        </section>
        <aside aria-labelledby="direct-title" className="on-dark cut-corner self-start p-7 sm:p-10 lg:col-span-4 lg:col-start-9">
          <h2 id="direct-title" className="display t-3">{t("contact.directTitle")}</h2>
          <dl className="mt-6">
            {rows.map(([label, value]) => (
              <div key={label} className="border-t border-slate-600 py-4">
                <dt className="label text-amber">{label}</dt>
                <dd className="mt-1 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <section id="booking" aria-labelledby="booking-title" className="section wrap !pt-0">
        <SectionHead index={2} locale={locale} kicker={t("contact.kicker")} title={t("contact.bookingTitle")} id="booking-title" />
        <div className="mt-10 lg:ml-[25%]">
          <p className="lede max-w-[48ch]">{t("consult.sectionBody")}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {franchiseTypes.map((option) => (
              <li key={option.id}>
                {/* Without JavaScript these lead to the enquiry form above. */}
                <a href="#enquiry" data-consultation={option.id} data-track="cta_click" data-label={`contact-${option.id}`} className="cut-corner group flex h-full flex-col gap-3 bg-paper p-6 hover:bg-amber sm:p-8">
                  <span aria-hidden="true" className="tri" />
                  <span className="display t-3">{option.label[locale]}</span>
                  <span>{option.body[locale]}</span>
                  <span className="mt-auto flex items-center gap-3 pt-3 font-semibold">{t("nav.book")} <Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
          <Booking url={optional(siteConfig.integrations.bookingUrl)} />
        </div>
      </section>
      <section id="office" aria-labelledby="office-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead index={3} locale={locale} kicker={t("contact.kicker")} title={t("contact.officeTitle")} id="office-title" />
          <div className="mt-10 lg:ml-[25%]"><OfficeMap locale={locale} url={optional(siteConfig.integrations.mapEmbedUrl)} /></div>
        </div>
      </section>
    </>
  );
}
