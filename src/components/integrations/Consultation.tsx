"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { LeadForm, type DirectContact } from "@/components/forms/LeadForm";
import { track } from "@/lib/analytics";

/**
 * The "Book a consultation" window. Any link with data-consultation opens it.
 * Without JavaScript the link still goes to its href.
 */
export function Consultation({ contact }: { contact: DirectContact }) {
  const t = useTranslations("consult");
  const nav = useTranslations("nav");
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const sent = useRef(false);
  const id = useId();
  const [round, setRound] = useState(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>("[data-consultation]");
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      // A finished request is cleared; a half-filled one is kept.
      if (sent.current) {
        sent.current = false;
        setRound((n) => n + 1);
      }
      try { sessionStorage.setItem("avid-popup", "1"); } catch {}
      track("consultation_open", { label: link.dataset.label ?? "" });
      // Let a menu or pop-up that held the link close first.
      window.setTimeout(() => {
        const el = dialog.current;
        if (!el || el.open) return;
        el.showModal();
        el.scrollTop = 0;
        el.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
      }, 0);
    };
    // Capture phase, so the click is claimed before the router follows the link.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => dialog.current?.close(), [pathname]);

  const onSuccess = useCallback(() => { sent.current = true; }, []);
  const close = () => dialog.current?.close();

  return (
    <dialog ref={dialog} aria-labelledby={`${id}-title`} className="modal on-light bg-white">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-4 border-amber bg-white px-5 py-3 sm:px-8">
        <Logo className="h-16 w-auto" />
        <button type="button" onClick={close} aria-label={t("close")} className="textlink cursor-pointer text-sm">{nav("close")}</button>
      </div>
      <div className="p-5 sm:p-8">
        <h2 id={`${id}-title`} className="display t-2">{t("title")}</h2>
        <p className="mt-2 mb-6">{t("intro")}</p>
        <LeadForm key={round} source="consultation" contact={contact} onSuccess={onSuccess} />
      </div>
    </dialog>
  );
}
