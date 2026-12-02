"use server";
import { consultationWebhook } from "@/config/site";
import { consultationChoices, franchiseTypes, isFranchiseType, type ChoiceField } from "@/content/consultation";
import { services } from "@/content/services";
import { consultationSchemas, type ConsultationField } from "@/lib/consultation-schema";
import type { ErrorCode } from "@/lib/lead-schema";
import { allow } from "@/lib/rate-limit";
import { deliver, visitorIp } from "@/lib/webhook";

export type ConsultationState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; errors: Partial<Record<ConsultationField, ErrorCode>> }
  | { status: "failed" | "rate" | "unconfigured" };

export async function submitConsultation(_: ConsultationState, form: FormData): Promise<ConsultationState> {
  // Honeypot: real visitors never see this field. Answer as if it worked.
  if (String(form.get("website") ?? "") !== "") return { status: "success" };

  const type = form.get("franchiseType");
  if (!isFranchiseType(type)) return { status: "failed" };

  const schema = consultationSchemas[type];
  const values = Object.fromEntries(Object.keys(schema.shape).map((n) => [n, String(form.get(n) ?? "").slice(0, 4000)]));
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<ConsultationField, ErrorCode>> = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as ConsultationField] ??= issue.message as ErrorCode;
    return { status: "invalid", errors };
  }

  if (!allow(`consultation:${await visitorIp()}`)) return { status: "rate" };

  const hook = consultationWebhook();
  // Never claim success when there is nowhere to send the request.
  if (!hook.url) return { status: "unconfigured" };

  // Send readable English labels, so the data makes sense in a sheet or CRM.
  const lead = Object.fromEntries(
    Object.entries(parsed.data as Record<string, string>).map(([key, value]) => {
      const options = consultationChoices[key as ChoiceField];
      return [key, options ? options.find((o) => o.id === value)?.label.en ?? "" : value];
    }),
  );

  const sent = await deliver(hook.url, hook.token, {
    source: "consultation",
    franchiseType: type,
    franchiseTypeLabel: franchiseTypes.find((f) => f.id === type)!.label.en,
    service: services.find((s) => s.slug === form.get("service"))?.name.en ?? "",
    locale: String(form.get("locale") ?? "en").slice(0, 5),
    page: String(form.get("page") ?? "").slice(0, 200),
    submittedAt: new Date().toISOString(),
    lead,
  });
  return { status: sent ? "success" : "failed" };
}
