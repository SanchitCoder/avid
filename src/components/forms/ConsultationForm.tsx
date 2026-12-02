"use client";
import { startTransition, useActionState, useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { submitConsultation, type ConsultationState } from "@/app/actions/consultation";
import { Arrow } from "@/components/ui/Arrow";
import { consultationChoices, franchiseTypes, type ChoiceField, type FranchiseType } from "@/content/consultation";
import { track } from "@/lib/analytics";
import type { ConsultationField } from "@/lib/consultation-schema";
import type { Locale } from "@/i18n/routing";
import type { DirectContact } from "./LeadForm";

type Props = {
  type: FranchiseType | null;
  onType: (type: FranchiseType) => void;
  service: string;
  contact: DirectContact;
  onSuccess: () => void;
  onDone: () => void;
};

type FieldOptions = { type?: string; required?: boolean; autoComplete?: string; area?: boolean; wide?: boolean; min?: string };

/** One form, two routes: buy a franchise, or develop your own. */
export function ConsultationForm({ type, onType, service, contact, onSuccess, onDone }: Props) {
  const t = useTranslations("consult");
  const f = useTranslations("form");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const id = useId();
  const [state, action, pending] = useActionState<ConsultationState, FormData>(submitConsultation, { status: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const sentType = useRef<FranchiseType | null>(null);

  useEffect(() => {
    if (state.status === "success") {
      done.current?.focus();
      track("form_submit", { source: "consultation", label: sentType.current ?? "" });
      onSuccess();
    } else if (state.status === "invalid") {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state, onSuccess]);

  if (state.status === "success") {
    return (
      <div ref={done} tabIndex={-1} role="status">
        <p className="display t-3">{t("successTitle")}</p>
        <p className="mt-3">{t("successBody")}</p>
        <button type="button" onClick={onDone} className="btn btn-slate mt-6">{t("done")}</button>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};

  const field = (name: ConsultationField, o: FieldOptions = {}) => {
    const inputId = `${id}-${name}`;
    const error = errors[name];
    const choices = consultationChoices[name as ChoiceField];
    const shared = {
      id: inputId,
      name,
      className: "input",
      required: o.required,
      autoComplete: o.autoComplete,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${inputId}-error` : undefined,
    };
    return (
      <div className={`field ${o.wide ? "sm:col-span-2" : ""}`}>
        <label htmlFor={inputId}>
          {t(name)} {!o.required && <span className="font-normal">({f("optional")})</span>}
        </label>
        {choices ? (
          <select {...shared} defaultValue="">
            <option value="">{f("choose")}</option>
            {choices.map((c) => <option key={c.id} value={c.id}>{c.label[locale]}</option>)}
          </select>
        ) : o.area ? (
          <textarea {...shared} />
        ) : (
          <input {...shared} type={o.type ?? "text"} min={o.min} />
        )}
        {error && <p id={`${inputId}-error`} className="error">{f(`errors.${error}`)}</p>}
      </div>
    );
  };

  const group = (title: string, children: React.ReactNode) => (
    <fieldset className="min-w-0 border-t border-slate pt-4">
      <legend className="label float-left mb-4 w-full">{title}</legend>
      <div className="clear-both grid gap-x-4 gap-y-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        // Submitting by hand keeps what the visitor typed if validation fails.
        e.preventDefault();
        sentType.current = type;
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="page" value={pathname} />
      <input type="hidden" name="service" value={service} />
      <div aria-hidden="true" className="absolute -left-[999rem] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className="mb-3 font-semibold">{t("question")}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {franchiseTypes.map((option) => (
            <label key={option.id} className="flex cursor-pointer gap-3 border-[1.5px] border-slate-500 p-4 has-checked:border-slate has-checked:bg-amber has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-slate">
              <input type="radio" name="franchiseType" value={option.id} checked={type === option.id} onChange={() => onType(option.id)} className="peer sr-only" />
              <span aria-hidden="true" className="mt-1.5 h-3.5 w-4 shrink-0 bg-line [clip-path:polygon(50%_0,100%_100%,0_100%)] peer-checked:bg-slate" />
              <span>
                <span className="display t-4 block">{option.label[locale]}</span>
                <span className="mt-1 block text-sm leading-snug">{option.body[locale]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {!type ? (
        <p className="text-slate-600">{t("pickFirst")}</p>
      ) : (
        <>
          {group(t("you"), <>
            {field("name", { required: true, autoComplete: "name" })}
            {field("phone", { required: true, type: "tel", autoComplete: "tel" })}
            {field("email", { required: true, type: "email", autoComplete: "email" })}
            {field("city", { required: true, autoComplete: "address-level2" })}
          </>)}
          {type === "buy" ? group(t("buyDetails"), <>
            {field("sector", { required: true })}
            {field("brand")}
            {field("targetLocation", { required: true, wide: true })}
            {field("budget")}
            {field("space")}
          </>) : group(t("developDetails"), <>
            {field("businessName", { required: true, autoComplete: "organization" })}
            {field("sector", { required: true })}
            {field("outlets", { required: true })}
            {field("yearsOperating")}
            {field("businessLink", { wide: true })}
            {field("targetMarkets", { wide: true })}
          </>)}
          {group(t("meeting"), <>
            {field("timeline")}
            {field("contactMethod")}
            {field("preferredDate", { type: "date", min: new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" }) })}
            {field("preferredTime")}
            {field("message", { area: true, wide: true })}
          </>)}
          <div>
            <div role="alert">
              {state.status === "invalid" && <p className="error mb-4">{f("errorSummary")}</p>}
              {(state.status === "failed" || state.status === "rate" || state.status === "unconfigured") && (
                <div className="mb-4">
                  <p className="error">{f(state.status)}</p>
                  {state.status !== "rate" && (contact.email || contact.phone) && (
                    <p className="mt-1">{f("alternative")} {contact.email && <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>} {contact.phone && <a className="underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}</p>
                  )}
                </div>
              )}
            </div>
            <button type="submit" disabled={pending} className="btn btn-amber w-full">{pending ? f("sending") : t("send")} <Arrow /></button>
            <p className="mt-3 text-sm">{f("consent")} <Link href="/privacy" className="underline">{f("privacy")}</Link>.</p>
          </div>
        </>
      )}
    </form>
  );
}
