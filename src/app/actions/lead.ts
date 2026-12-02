"use server";
import { leadWebhook } from "@/config/site";
import { allow } from "@/lib/rate-limit";
import { deliver, visitorIp } from "@/lib/webhook";
import { fieldNames, fullSchema, shortSchema, type ErrorCode, type FieldName } from "@/lib/lead-schema";

export type LeadState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; errors: Partial<Record<FieldName, ErrorCode>>; values: Partial<Record<FieldName, string>> }
  | { status: "failed" | "rate" | "unconfigured"; values: Partial<Record<FieldName, string>> };

export async function submitLead(_: LeadState, form: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see this field. Answer as if it worked.
  if (String(form.get("website") ?? "") !== "") return { status: "success" };

  const source = ["contact", "popup", "cta-band"].includes(String(form.get("source"))) ? String(form.get("source")) : "contact";
  const values = Object.fromEntries(fieldNames.map((n) => [n, String(form.get(n) ?? "").slice(0, 4000)])) as Record<FieldName, string>;

  const parsed = (source === "contact" ? fullSchema : shortSchema).safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<FieldName, ErrorCode>> = {};
    for (const issue of parsed.error.issues) {
      const name = issue.path[0] as FieldName;
      errors[name] ??= issue.message as ErrorCode;
    }
    return { status: "invalid", errors, values };
  }

  if (!allow(await visitorIp())) return { status: "rate", values };

  const hook = leadWebhook();
  // Never claim success when there is nowhere to send the lead.
  if (!hook.url) return { status: "unconfigured", values };

  const sent = await deliver(hook.url, hook.token, { source, locale: String(form.get("locale") ?? "en").slice(0, 5), page: String(form.get("page") ?? "").slice(0, 200), submittedAt: new Date().toISOString(), lead: parsed.data });
  if (!sent) return { status: "failed", values };
  return { status: "success" };
}
