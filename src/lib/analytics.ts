type Params = Record<string, string>;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    hj?: ((...args: unknown[]) => void) & { q?: unknown[] };
    _hjSettings?: { hjid: number; hjsv: number };
  }
}

export type EventName = "cta_click" | "consultation_open" | "form_submit" | "booking_open" | "booking_scheduled" | "whatsapp_click" | "chat_open" | "search_open";

/** No-ops until the visitor accepts cookies and the analytics scripts exist. */
export function track(event: EventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.hj?.("event", event);
}
