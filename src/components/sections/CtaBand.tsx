import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { publicContact } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { Arrow } from "@/components/ui/Arrow";
import { serviceOptions } from "@/lib/options";

export async function CtaBand({ locale, defaultService }: { locale: Locale; defaultService?: string }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const { email, phone } = publicContact();
  return (
    <section aria-labelledby="cta-title" className="on-amber section">
      <div className="wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label border-t border-slate pt-3">{t("kicker")}</p>
          <h2 id="cta-title" className="display t-1 mt-5 max-w-[14ch]">{t("title")}</h2>
          <p className="lede mt-6 max-w-[40ch]">{t("body")}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/contact#booking" data-consultation="" data-track="cta_click" data-label="band-book" className="btn btn-slate">{t("book")} <Arrow /></Link>
            <Link href="/contact#enquiry" className="textlink !decoration-slate">{t("contact")}</Link>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <LeadForm source="cta-band" services={serviceOptions(locale)} contact={{ email, phone }} defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
