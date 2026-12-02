"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
    tidioChatApi?: { on: (event: string, cb: () => void) => void };
  }
}

/** Crisp or Tidio, loaded on first interaction or after the page has been idle. */
export function Chat({ provider, id }: { provider: "crisp" | "tidio"; id: string }) {
  useEffect(() => {
    let loaded = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const load = () => {
      if (loaded) return;
      loaded = true;
      stop();
      const s = document.createElement("script");
      s.async = true;
      if (provider === "crisp") {
        window.$crisp = [];
        window.CRISP_WEBSITE_ID = id;
        window.$crisp.push(["on", "chat:opened", () => track("chat_open")]);
        s.src = "https://client.crisp.chat/l.js";
      } else {
        document.addEventListener("tidioChat-ready", () => window.tidioChatApi?.on("open", () => track("chat_open")), { once: true });
        s.src = `https://code.tidio.co/${encodeURIComponent(id)}.js`;
      }
      document.body.appendChild(s);
    };
    const timer = window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(load) : load()), 8000);
    const stop = () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, load));
    };
    events.forEach((e) => window.addEventListener(e, load, { passive: true }));
    return stop;
  }, [provider, id]);
  return null;
}
