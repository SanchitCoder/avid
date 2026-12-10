"use client";
import { startTransition, useActionState, useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { Arrow } from "@/components/ui/Arrow";
import { track } from "@/lib/analytics";
import type { FieldName } from "@/lib/lead-schema";

export type Option = { value: string; label: string };
export type DirectContact = { email?: string; phone?: string };

type Props = {
  source: "consultation" | "contact" | "popup" | "cta-band";
  services?: Option[];
  budgets?: Option[];
  contact?: DirectContact;
  defaultService?: string;
  onSuccess?: () => void;
};

export function LeadForm({ source, services = [], budgets = [], contact, defaultService = "", onSuccess }: Props) {
  const t = useTranslations("form");
  const locale = useLocale();
  const pathname = usePathname();
  const id = useId();
  const full = source === "contact";
  const booking = source === "consultation";
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, { status: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      done.current?.focus();
      track("form_submit", { source });
      onSuccess?.();
    } else if (state.status === "invalid") {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state, source, onSuccess]);

  if (state.status === "success") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-t-4 border-current pt-6">
        <p className="display t-3">{t("successTitle")}</p>
        <p className="mt-3">{t("successBody")}</p>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values: Partial<Record<FieldName, string>> = state.status === "idle" ? { service: defaultService } : state.values;

  const field = (name: FieldName, opts: { type?: string; required?: boolean; autoComplete?: string; options?: Option[]; area?: boolean; wide?: boolean }) => {
    const inputId = `${id}-${name}`;
    const error = errors[name];
    const shared = {
      id: inputId,
      name,
      className: "input",
      required: opts.required,
      autoComplete: opts.autoComplete,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${inputId}-error` : undefined,
      defaultValue: values[name] ?? "",
    };
    return (
      <div className={`field ${opts.wide ? "sm:col-span-2" : ""}`}>
        <label htmlFor={inputId}>
          {t(name)} {!opts.required && <span className="font-normal">({t("optional")})</span>}
        </label>
        {opts.options ? (
          <select {...shared}>
            <option value="">{t("choose")}</option>
            {opts.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        ) : opts.area ? (
          <textarea {...shared} />
        ) : (
          <input {...shared} type={opts.type ?? "text"} />
        )}
        {error && <p id={`${inputId}-error`} className="error">{t(`errors.${error}`)}</p>}
      </div>
    );
  };

  const serviceOptions = [...services, { value: "unsure", label: t("unsure") }];

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="grid gap-x-5 gap-y-5 sm:grid-cols-2"
      onSubmit={(e) => {
        // Submitting by hand keeps what the visitor typed if validation fails.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="page" value={pathname} />
      <div aria-hidden="true" className="absolute -left-[999rem] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {field("name", { required: true, autoComplete: "name" })}
      {field("email", { required: true, type: "email", autoComplete: "email" })}
      {booking ? (
        <>
          {field("mobile", { required: true, type: "tel", autoComplete: "tel" })}
          {field("telephone", { type: "tel" })}
          {field("country", { required: true, autoComplete: "country-name", wide: true })}
          {field("message", { required: true, area: true, wide: true })}
        </>
      ) : (
        <>
          {full && field("company", { autoComplete: "organization" })}
          {full && field("role", { autoComplete: "organization-title" })}
          {field("phone", { type: "tel", autoComplete: "tel", wide: !full })}
          {full && field("country", { required: true, autoComplete: "country-name" })}
          {field("service", { required: full, options: serviceOptions, wide: !full })}
          {full && field("budget", { required: true, options: budgets })}
          {field("message", { required: full, area: true, wide: true })}
        </>
      )}
      <div className="sm:col-span-2">
        <div role="alert">
          {state.status === "invalid" && <p className="error mb-4">{t("errorSummary")}</p>}
          {(state.status === "failed" || state.status === "rate" || state.status === "unconfigured") && (
            <div className="mb-4">
              <p className="error">{t(state.status)}</p>
              {state.status !== "rate" && (contact?.email || contact?.phone) && (
                <p className="mt-1">
                  {t("alternative")} {contact.email && <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>} {contact.phone && <a className="underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}
                </p>
              )}
            </div>
          )}
        </div>
        <button type="submit" disabled={pending} className="btn btn-slate w-full sm:w-auto">
          {pending ? t("sending") : t("send")} <Arrow />
        </button>
        <p className="mt-3 text-sm">{t("consent")} <Link href="/privacy" className="underline">{t("privacy")}</Link>.</p>
      </div>
    </form>
  );
}
