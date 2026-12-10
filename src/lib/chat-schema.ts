import { z } from "zod";

export const chatRequest = z.object({
  locale: z.enum(["en", "ne"]),
  page: z.string().max(200).default("/"),
  conversationId: z.string().max(60).default(""),
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(1000) }),
        z.object({ role: z.literal("assistant"), content: z.string().min(1).max(6000) }),
      ]),
    )
    .min(1)
    .max(40)
    .refine((m) => m[0].role === "user", "The conversation starts with the visitor."),
});
