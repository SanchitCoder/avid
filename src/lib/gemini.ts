import "server-only";
import { GoogleGenAI } from "@google/genai";

/** Reads GEMINI_API_KEY (and GOOGLE_GEMINI_BASE_URL, if set) from the environment. */
export const gemini = () => new GoogleGenAI({});

/** One turn of history in the shape the Interactions API expects. */
export const turn = (role: "user" | "assistant", text: string) => ({
  type: role === "user" ? ("user_input" as const) : ("model_output" as const),
  content: [{ type: "text" as const, text }],
});

/**
 * Short answers need little reasoning. "minimal" answered in about a second in testing,
 * against 4 to 9 seconds for "low"; models without it (Gemini 4) get "low".
 */
export const generation = (model: string) => ({
  max_output_tokens: 4096,
  thinking_level: model.includes("flash-lite") ? ("minimal" as const) : ("low" as const),
});
