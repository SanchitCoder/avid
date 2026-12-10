import "server-only";
import { z } from "zod";
import { getServices } from "./content";
import { budgetBands } from "./options";

export type ErrorCode = "required" | "email" | "phone" | "short" | "long" | "choose";

const text = (max: number) => z.string().trim().max(max, "long");
const required = (max: number) => text(max).min(1, "required");
const email = required(200).pipe(z.email("email"));
const phone = text(40).regex(/^[+()\d\s.-]*$/, "phone");
const dialable = (v: string) => v.replace(/\D/g, "").length >= 6;

/** Book a consultation / book an appointment. */
const consultation = () =>
  z.object({
    name: required(100),
    email,
    mobile: required(40).regex(/^[+()\d\s.-]*$/, "phone").refine(dialable, "phone"),
    telephone: phone,
    country: required(80),
    message: required(4000),
  });

export function leadSchema(source: string) {
  const serviceIds: string[] = [...getServices().map((s) => s.slug), "unsure"];
  const bandIds: string[] = budgetBands.map((b) => b.id);
  if (source === "consultation") return consultation();
  if (source === "contact") {
    return z.object({
      name: required(100), company: text(140), role: text(100), email, phone, country: required(80),
      service: z.enum(serviceIds, "choose"), budget: z.enum(bandIds, "choose"), message: required(4000).min(10, "short"),
    });
  }
  return z.object({ name: required(100), email, phone, service: z.enum(["", ...serviceIds], "choose"), message: text(1500) });
}

export const fieldNames = ["name", "company", "role", "email", "phone", "mobile", "telephone", "country", "service", "budget", "message"] as const;
export type FieldName = (typeof fieldNames)[number];
