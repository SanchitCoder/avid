import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { publicContact, siteConfig, socialLinks } from "@/config/site";
import { services } from "@/content/services";
import { globalHubs, nepalRegions, tagline } from "@/content/company";
import { Logo } from "@/components/brand/Logo";
import { SocialFeed } from "@/components/integrations/SocialFeed";
import { CookieSettingsButton } from "@/components/integrations/Consent";
import { num } from "@/lib/localize";
import { LanguageSwitch } from "./LanguageSwitch";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const contact = publicContact();
  const socials = socialLinks();
  const analytics = Boolean(!siteConfig.integrations.ga4Id.startsWith("TODO_") || !siteConfig.integrations.hotjarId.startsWith("TODO_"));
  const link = "inline-flex min-h-9 items-center underline-offset-4 hover:underline";
  const head = "label mb-3 text-amber";
  return (
    <footer className="on-ink">
      <div className="wrap pt-20 pb-28 md:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo tone="dark" className="h-40 w-auto" />
            <p className="display t-4 mt-8 max-w-[16ch]">{tagline[locale]}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            <nav aria-label={t("footer.services")}>
              <h2 className={head}>{t("footer.services")}</h2>
              <ul>{services.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.name[locale]}</Link></li>)}</ul>
            </nav>
            <nav aria-label={t("footer.firm")}>
              <h2 className={head}>{t("footer.firm")}</h2>
              <ul>
                {(["about", "work", "contact"] as const).map((k) => <li key={k}><Link className={link} href={`/${k}`}>{t(`nav.${k}`)}</Link></li>)}
                <li><Link className={link} href="/contact#booking" data-consultation="" data-track="cta_click" data-label="footer-book">{t("nav.book")}</Link></li>
              </ul>
            </nav>
            <div>
              <h2 className={head}>{t("footer.network")}</h2>
              <h3 className="text-sm font-semibold">{t("footer.global")}</h3>
              <p className="mt-1 text-slate-300">{globalHubs.map((h) => h.name[locale]).join(" · ")}</p>
              <h3 className="mt-4 text-sm font-semibold">{t("footer.nepal")}</h3>
              <p className="mt-1 text-slate-300">{nepalRegions.map((r) => (r.hq ? `${r.name[locale]} (${t("network.hq")})` : r.name[locale])).join(" · ")}</p>
            </div>
            <div>
              <h2 className={head}>{t("footer.contact")}</h2>
              <address className="not-italic">
                <p className="text-slate-300">{contact.streetAddress && <>{contact.streetAddress}<br /></>}{t("hero.place")}</p>
                {contact.email && <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a>}
                {contact.phone && <a className={`${link} block`} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}
              </address>
              <Link className={`${link} underline`} href="/contact#enquiry">{t("cta.contact")}</Link>
              {socials.length > 0 && (
                <>
                  <h2 className={`${head} mt-8`}>{t("footer.social")}</h2>
                  <ul>{socials.map((s) => <li key={s.label}><a className={link} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
                </>
              )}
            </div>
          </div>
        </div>
        <SocialFeed title={t("footer.feed")} />
        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-slate-700 pt-6 text-sm">
          <p className="text-slate-300">© {num(new Date().getFullYear(), locale)} {siteConfig.name}. {t("footer.rights")}</p>
          <ul aria-label={t("footer.legal")} className="flex flex-wrap items-center gap-x-6">
            <li><Link className={link} href="/privacy">{t("footer.privacy")}</Link></li>
            <li><Link className={link} href="/terms">{t("footer.terms")}</Link></li>
            <li><Link className={link} href="/cookies">{t("footer.cookies")}</Link></li>
            {analytics && <li><CookieSettingsButton className={`${link} cursor-pointer`} label={t("footer.cookieSettings")} /></li>}
          </ul>
          <LanguageSwitch long />
        </div>
      </div>
    </footer>
  );
}
