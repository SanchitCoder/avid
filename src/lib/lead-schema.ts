import { z } from "zod";
import { budgetBands } from "@/content/company";
import { services } from "@/content/services";

export type ErrorCode = "required" | "email" | "phone" | "short" | "long" | "choose";

const text = (max: number) => z.string().trim().max(max, "long");
const required = (max: number) => text(max).min(1, "required");
const email = required(200).pipe(z.email("email"));
const phone = text(40).regex(/^[+()\d\s.-]*$/, "phone");
const serviceIds: string[] = [...services.map((s) => s.slug), "unsure"];
const bandIds: string[] = budgetBands.map((b) => b.id);

export const fullSchema = z.object({
  name: required(100),
  company: text(140),
  role: text(100),
  email,
  phone,
  country: required(80),
  service: z.enum(serviceIds, "choose"),
  budget: z.enum(bandIds, "choose"),
  message: required(4000).min(10, "short"),
});

export const shortSchema = z.object({
  name: required(100),
  email,
  phone,
  service: z.enum(["", ...serviceIds], "choose"),
  message: text(1500),
});

export const fieldNames = Object.keys(fullSchema.shape) as (keyof z.infer<typeof fullSchema>)[];
export type FieldName = (typeof fieldNames)[number];
