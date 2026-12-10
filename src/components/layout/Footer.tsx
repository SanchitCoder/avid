import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { isSet, publicContact, siteConfig, socialLinks } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { SocialFeed } from "@/components/integrations/SocialFeed";
import { CookieSettingsButton } from "@/components/integrations/Consent";
import { getNetwork, getPages, getServices, getSettings } from "@/lib/content";
import { num } from "@/lib/localize";
import { LanguageSwitch } from "./LanguageSwitch";
import { SocialIcons } from "./SocialIcons";

/* White, so the logo always sits on white. */
export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const contact = publicContact();
  const network = getNetwork();
  const analytics = isSet(siteConfig.integrations.ga4Id) || isSet(siteConfig.integrations.hotjarId);
  const link = "inline-flex min-h-9 items-center underline-offset-4 hover:underline";
  const head = "label mb-3 flex items-center gap-2";
  const mark = <span aria-hidden="true" className="tri" />;
  const firm = [
    { href: "/about", name: t("nav.about") },
    { href: "/work", name: t("nav.work") },
    { href: "/testimonials", name: t("nav.testimonials") },
    ...getPages().filter((p) => p.showInFooter).map((p) => ({ href: `/${p.slug}`, name: p.title[locale] })),
    { href: "/contact", name: t("nav.contact") },
  ];
  return (
    <footer className="on-light border-t-4 border-amber bg-white">
      <div className="wrap pt-16 pb-28 md:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo className="h-40 w-auto" />
            <p className="display t-4 mt-8 max-w-[16ch]">{getSettings().tagline[locale]}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            <nav aria-label={t("footer.services")}>
              <h2 className={head}>{mark}{t("footer.services")}</h2>
              <ul>{getServices().map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.name[locale]}</Link></li>)}</ul>
            </nav>
            <nav aria-label={t("footer.firm")}>
              <h2 className={head}>{mark}{t("footer.firm")}</h2>
              <ul>
                {firm.map((item) => <li key={item.href}><Link className={link} href={item.href}>{item.name}</Link></li>)}
                <li><Link className={link} href="/contact#booking" data-consultation="" data-track="cta_click" data-label="footer-book">{t("nav.book")}</Link></li>
              </ul>
            </nav>
            <div>
              <h2 className={head}>{mark}{t("footer.network")}</h2>
              <h3 className="text-sm font-semibold">{t("footer.global")}</h3>
              <p className="mt-1 text-slate-600">{network.hubs.map((h) => h.name[locale]).join(" · ")}</p>
              <h3 className="mt-4 text-sm font-semibold">{t("footer.nepal")}</h3>
              <p className="mt-1 text-slate-600">{network.regions.map((r) => (r.headquarters ? `${r.name[locale]} (${t("network.hq")})` : r.name[locale])).join(" · ")}</p>
            </div>
            <div>
              <h2 className={head}>{mark}{t("footer.contact")}</h2>
              <address className="not-italic">
                <p className="text-slate-600">{contact.streetAddress && <>{contact.streetAddress}<br /></>}{t("hero.place")}</p>
                {contact.email && <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a>}
                {contact.phone && <a className={`${link} block`} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}
              </address>
              <Link className={`${link} underline`} href="/contact#enquiry">{t("cta.contact")}</Link>
            </div>
          </div>
        </div>
        <SocialFeed title={t("footer.feed")} />
        <div className="mt-12 empty:hidden">
          <SocialIcons links={socialLinks()} label={t("footer.follow")} />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-6 text-sm">
          <p className="text-slate-600">© {num(new Date().getFullYear(), locale)} {siteConfig.name}. {t("footer.rights")}</p>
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
