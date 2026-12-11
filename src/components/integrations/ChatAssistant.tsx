"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { track } from "@/lib/analytics";

type Message = { role: "user" | "assistant"; content: string };
type Saved = { id: string; messages: Message[]; summarised: number };

const KEY = "avid-chat";
const IDLE_MS = 3 * 60_000;
const fresh = (): Saved => ({ id: crypto.randomUUID(), messages: [], summarised: 0 });

/**
 * The AI assistant. When a conversation goes quiet, or the visitor leaves the site,
 * it is summarised and sent to the team through the lead webhook.
 */
export function ChatAssistant({ greeting }: { greeting: string }) {
  const t = useTranslations("chat");
  const locale = useLocale();
  const pathname = usePathname();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"error" | "limit" | null>(null);
  const saved = useRef<Saved | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const store = useCallback(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(saved.current)); } catch {}
  }, []);

  // The conversation survives page changes and a switch of language.
  const load = useCallback(() => {
    if (saved.current) return saved.current;
    try { saved.current = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Saved | null; } catch {}
    saved.current ??= fresh();
    return saved.current;
  }, []);

  const sendSummary = useCallback(() => {
    const state = saved.current;
    if (!state) return;
    const asked = state.messages.filter((m) => m.role === "user").length;
    if (asked <= state.summarised) return;
    const body = JSON.stringify({ locale, page: pathname, conversationId: state.id, messages: state.messages.filter((m) => m.content).slice(-40) });
    if (navigator.sendBeacon("/api/chat/summary", new Blob([body], { type: "application/json" }))) {
      state.summarised = asked;
      store();
    }
  }, [locale, pathname, store]);

  useEffect(() => {
    window.addEventListener("pagehide", sendSummary);
    const timer = busy ? undefined : window.setTimeout(sendSummary, IDLE_MS);
    return () => {
      window.removeEventListener("pagehide", sendSummary);
      window.clearTimeout(timer);
    };
  }, [sendSummary, messages, busy]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, open]);

  const show = () => {
    setMessages(load().messages);
    setOpen(true);
    track("chat_open");
    window.setTimeout(() => input.current?.focus(), 0);
  };
  const hide = () => {
    setOpen(false);
    window.setTimeout(() => toggle.current?.focus(), 0);
  };

  const ask = async () => {
    const text = draft.trim();
    if (!text || busy) return;
    const state = load();
    const history: Message[] = [...state.messages, { role: "user", content: text }];
    const update = (next: Message[]) => {
      state.messages = next;
      store();
      setMessages(next);
    };
    update(history);
    setDraft("");
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, page: pathname, conversationId: state.id, messages: history.slice(-39).slice(history.length > 39 ? history.slice(-39).findIndex((m) => m.role === "user") : 0) }),
      });
      if (!response.ok || !response.body) throw new Error(response.status === 429 ? "limit" : "error");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        update([...history, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error("error");
    } catch (e) {
      // Drop the unanswered question back into the box so it is not lost.
      update(history.slice(0, -1));
      setDraft(text);
      setError(e instanceof Error && e.message === "limit" ? "limit" : "error");
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    // A round chat bubble, as chat assistants usually look.
    return (
      <button ref={toggle} type="button" onClick={show} aria-haspopup="dialog" aria-label={t("open")} title={t("open")} className="fixed bottom-4 right-4 z-30 grid size-14 cursor-pointer place-items-center rounded-full bg-amber text-slate shadow-lg ring-2 ring-white transition-transform hover:scale-105">
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path d="M4 3.5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5.5 4v-4H4a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" fill="currentColor" />
          <circle cx="7.5" cy="10.5" r="1.4" fill="#ffffff" />
          <circle cx="12" cy="10.5" r="1.4" fill="#ffffff" />
          <circle cx="16.5" cy="10.5" r="1.4" fill="#ffffff" />
        </svg>
      </button>
    );
  }

  const bubble = "max-w-[85%] whitespace-pre-wrap break-words px-3.5 py-2.5 text-[0.95rem] leading-relaxed";
  return (
    <section role="dialog" aria-labelledby={`${id}-title`} onKeyDown={(e) => e.key === "Escape" && hide()} className="on-light fixed inset-x-2 bottom-2 z-40 flex h-[min(36rem,calc(100dvh-1rem))] flex-col border-2 border-slate bg-white shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[25rem]">
      <div className="flex items-center justify-between gap-3 border-b-4 border-amber bg-white px-4 py-2">
        <span className="flex items-center gap-3">
          <Logo className="h-14 w-auto" title="" />
          <h2 id={`${id}-title`} className="font-semibold">{t("title")}</h2>
        </span>
        <button type="button" onClick={hide} aria-label={t("close")} className="grid size-11 cursor-pointer place-items-center text-2xl">×</button>
      </div>
      <div ref={log} role="log" aria-live="polite" aria-busy={busy} aria-label={t("title")} tabIndex={0} className="flex grow flex-col gap-3 overflow-y-auto p-4">
        <p className={`${bubble} self-start bg-paper`}>{greeting}</p>
        {messages.map((m, i) => (
          <p key={i} className={`${bubble} ${m.role === "user" ? "self-end bg-slate text-white" : "self-start bg-paper"}`}>
            <span className="sr-only">{t(m.role === "user" ? "you" : "assistant")}: </span>
            {m.content}
          </p>
        ))}
        {busy && messages.at(-1)?.role === "user" && <p className="text-sm text-slate-600">{t("typing")}</p>}
      </div>
      <form className="border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); void ask(); }}>
        {error && <p role="alert" className="error mb-2">{t(error)}</p>}
        <div className="flex items-end gap-2">
          <label htmlFor={`${id}-input`} className="sr-only">{t("input")}</label>
          <textarea
            id={`${id}-input`}
            ref={input}
            rows={2}
            maxLength={1000}
            value={draft}
            placeholder={t("placeholder")}
            className="input !min-h-0 grow resize-none"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                void ask();
              }
            }}
          />
          <button type="submit" disabled={busy || !draft.trim()} className="btn btn-amber !min-h-12 !px-4">{t("send")}</button>
        </div>
        <p className="mt-2 text-xs leading-snug text-slate-600">{t("notice")}</p>
      </form>
    </section>
  );
}
