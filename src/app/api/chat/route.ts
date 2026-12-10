import { chatConfig } from "@/config/site";
import { systemPrompt } from "@/lib/chat-knowledge";
import { chatRequest } from "@/lib/chat-schema";
import { gemini, generation, turn } from "@/lib/gemini";
import { allow } from "@/lib/rate-limit";
import { visitorIp } from "@/lib/webhook";

export const maxDuration = 60;

const declined = { en: "I can't help with that one. Ask me about Avid Partners and our services.", ne: "यसमा म सहयोग गर्न सक्दिनँ। एभिड पार्टनर्स र हाम्रा सेवाबारे सोध्नुहोस्।" };

export async function POST(request: Request) {
  const { enabled, model, dailyLimit } = chatConfig();
  if (!enabled) return new Response("Not found", { status: 404 });

  const parsed = chatRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") return new Response("Bad request", { status: 400 });
  // Two limits keep the bill bounded: per visitor, and for the whole site per day.
  if (!allow(`chat:${await visitorIp()}`, 20) || !allow("chat:all", dailyLimit, 86_400_000)) return new Response("Too many requests", { status: 429 });

  // A bad key, an unknown model or an outage fails here, before any reply is started.
  const open = () =>
    gemini().interactions.create({
      model,
      system_instruction: systemPrompt(),
      input: parsed.data.messages.map((m) => turn(m.role, m.content)),
      generation_config: generation(model),
      // The conversation is not kept on Google's servers for later retrieval.
      store: false,
      stream: true,
    });
  let events: Awaited<ReturnType<typeof open>>;
  try {
    events = await open();
  } catch (error) {
    console.error("Chat request failed:", error instanceof Error ? error.message : error);
    return new Response("Upstream error", { status: 502 });
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      let said = false;
      try {
        for await (const event of events) {
          if (event.event_type === "step.delta" && event.delta.type === "text") {
            said = true;
            controller.enqueue(encoder.encode(event.delta.text));
          } else if (event.event_type === "error") {
            throw new Error(event.error?.message ?? "Gemini stream error");
          }
        }
        // A blocked or empty answer still deserves a reply.
        if (!said) controller.enqueue(encoder.encode(declined[parsed.data.locale]));
        controller.close();
      } catch (error) {
        console.error("Chat stream failed:", error instanceof Error ? error.message : error);
        controller.error(error);
      }
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
