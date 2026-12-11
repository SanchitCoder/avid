import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Hindi, Ysabeau } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { chatConfig, optional, publicContact, siteConfig, socialLinks, leadWebhook } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Chat } from "@/components/integrations/Chat";
import { ChatAssistant } from "@/components/integrations/ChatAssistant";
import { Consent } from "@/components/integrations/Consent";
import { Consultation } from "@/components/integrations/Consultation";
import { LeadPopup } from "@/components/integrations/LeadPopup";
import { TrackClicks } from "@/components/integrations/TrackClicks";
import { WhatsAppButton } from "@/components/integrations/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { resolveLocale } from "@/lib/params";
import { serviceOptions } from "@/lib/options";
import { getChatbot, getNetwork, getPages, getSectors, getServices, getSettings } from "@/lib/content";
import "../globals.css";

const ysabeau = Ysabeau({ subsets: ["latin"], weight: "400", variable: "--font-ysabeau", display: "swap" });
// Only the Latin files are preloaded; Devanagari is fetched by unicode-range when Nepali text appears.
const mukta = Mukta({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mukta", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap", preload: false });

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#1e293b" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("siteTitle"), template: `%s | ${siteConfig.name}` },
    description: t("siteDescription"),
    applicationName: siteConfig.name,
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale });
  const contact = publicContact();
  const { chatProvider, chatId, ga4Id, hotjarId } = siteConfig.integrations;
  const provider = optional(chatProvider)?.toLowerCase();
  const chat = optional(chatId) && (provider === "crisp" || provider === "tidio") ? { provider, id: chatId } as const : null;

  const services = getServices();
  const sectors = getSectors();
  const network = getNetwork();
  const settings = getSettings();
  const assistant = chatConfig().enabled;
  const org = `${siteConfig.url}/#organization`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon.svg`,
        slogan: settings.tagline.en,
        ...(socialLinks().length ? { sameAs: socialLinks().map((s) => s.url) } : {}),
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${siteConfig.url}/#kathmandu`,
        name: siteConfig.name,
        url: `${siteConfig.url}/${locale}`,
        ...(settings.heroImage ? { image: `${siteConfig.url}${settings.heroImage}` } : {}),
        parentOrganization: { "@id": org },
        // The full office address names its own city (Lalitpur), so no other is asserted beside it.
        address: { "@type": "PostalAddress", addressCountry: siteConfig.contact.countryCode, ...(contact.streetAddress ? { streetAddress: contact.streetAddress } : { addressLocality: siteConfig.contact.city }) },
        ...(contact.phone ? { telephone: contact.phone } : {}),
        ...(contact.email ? { email: contact.email } : {}),
        areaServed: [...network.regions, ...network.hubs].map((p) => p.name.en),
        knowsAbout: services.map((s) => s.name.en),
      },
    ],
  };

  return (
    <html lang={locale} className={`${ysabeau.variable} ${mukta.variable} ${tiro.variable}`} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>
          <a href="#main" className="btn btn-amber sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-[60]">{t("nav.skip")}</a>
          <Header
            services={services.map((s) => ({ href: `/services/${s.slug}`, name: s.name[locale], line: s.line[locale] }))}
            sectors={sectors.map((s) => ({ href: `/sectors/${s.slug}`, name: s.name[locale], line: s.highlights.slice(0, 3).map((h) => h[locale]).join(" · ") }))}
            pages={getPages().filter((p) => p.showInMenu).map((p) => ({ href: `/${p.slug}`, name: p.title[locale] }))}
          />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer locale={locale} />
          {contact.whatsapp && <WhatsAppButton number={contact.whatsapp} message={t("whatsapp.prefill")} label={t("whatsapp.label")} side={assistant || chat ? "left" : "right"} />}
          {/* The AI assistant replaces a third-party chat widget; never two bubbles. */}
          {assistant ? <ChatAssistant greeting={getChatbot().greeting[locale]} /> : chat && <Chat {...chat} />}
          <LeadPopup canSend={Boolean(leadWebhook().url)} services={serviceOptions(locale)} contact={{ email: contact.email, phone: contact.phone }} />
          {(optional(ga4Id) || optional(hotjarId)) && <Consent gaId={optional(ga4Id)} hotjarId={optional(hotjarId)} />}
          <Consultation contact={{ email: contact.email, phone: contact.phone }} />
          <TrackClicks />
        </NextIntlClientProvider>
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
