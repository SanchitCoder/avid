import type { Locale } from "@/i18n/routing";
import type { CapabilityGroup } from "@/content/sectors";
import { num } from "@/lib/localize";

/** Each capability group as a ledger row: title left, deliverables right. */
export function CapabilityGroups({ locale, groups }: { locale: Locale; groups: CapabilityGroup[] }) {
  return (
    <div className="border-b border-slate">
      {groups.map((g, i) => (
        <div key={g.title.en} className="grid gap-x-8 gap-y-5 border-t border-slate py-9 lg:grid-cols-12">
          <h3 className="display t-3 lg:col-span-4"><span aria-hidden="true" className="label mb-3 block font-sans">{num(String(i + 1).padStart(2, "0"), locale)}</span>{g.title[locale]}</h3>
          <ul className="tri-list grid content-start gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:col-span-8">
            {g.items.map((item) => <li key={item.en}>{item[locale]}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
