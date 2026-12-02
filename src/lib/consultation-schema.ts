import { z } from "zod";
import { consultationChoices, type ChoiceField, type FranchiseType } from "@/content/consultation";

const text = (max: number) => z.string().trim().max(max, "long");
const required = (max: number) => text(max).min(1, "required");
const ids = (field: ChoiceField): string[] => consultationChoices[field].map((c) => c.id);
const pick = (field: ChoiceField) => z.enum(ids(field), "choose");
const maybe = (field: ChoiceField) => z.enum(["", ...ids(field)], "choose");

const common = {
  name: required(100),
  phone: required(40).regex(/^[+()\d\s.-]*$/, "phone").refine((v) => v.replace(/\D/g, "").length >= 6, "phone"),
  email: required(200).pipe(z.email("email")),
  city: required(120),
  sector: pick("sector"),
  timeline: maybe("timeline"),
  contactMethod: maybe("contactMethod"),
  preferredDate: text(10).regex(/^(\d{4}-\d{2}-\d{2})?$/, "choose"),
  preferredTime: maybe("preferredTime"),
  message: text(1500),
};

export const consultationSchemas = {
  buy: z.object({ ...common, targetLocation: required(160), brand: text(140), budget: text(100), space: maybe("space") }),
  develop: z.object({ ...common, businessName: required(140), outlets: pick("outlets"), yearsOperating: text(40), businessLink: text(200), targetMarkets: text(300) }),
} satisfies Record<FranchiseType, z.ZodObject>;

export type ConsultationField = keyof z.infer<typeof consultationSchemas.buy> | keyof z.infer<typeof consultationSchemas.develop>;
