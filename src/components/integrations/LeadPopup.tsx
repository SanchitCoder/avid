"use client";
import { useEffect, useId, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { LeadForm, type DirectContact, type Option } from "@/components/forms/LeadForm";
import { Arrow } from "@/components/ui/Arrow";

const KEY = "avid-popup";
const blocked = ["/contact", "/privacy", "/terms", "/cookies"];

/**
 * One exit-intent or 60 % scroll prompt per session. Without a lead webhook it
 * offers the contact page instead of a form that could not send anything.
 */
export function LeadPopup({ canSend, services, contact }: { canSend: boolean; services: Option[]; contact: DirectContact }) {
  const t = useTranslations("popup");
  const nav = useTranslations("nav");
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    if (blocked.includes(pathname)) {
      dialog.current?.close();
      return;
    }
    const seen = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return true; } };
    if (seen()) return;
    const started = Date.now();
    const open = () => {
      const busy = document.querySelector("dialog[open]") || document.activeElement?.closest("form");
      if (seen() || busy || !dialog.current) return;
      sessionStorage.setItem(KEY, "1");
      dialog.current.showModal();
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (Date.now() - started > 4000 && max > 600 && window.scrollY / max >= 0.6) open();
    };
    const onLeave = (e: MouseEvent) => {
      if (Date.now() - started > 8000 && !e.relatedTarget && e.clientY <= 0) open();
    };
    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return cleanup;
  }, [pathname]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      className="modal on-light bg-white"
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const items = [...e.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not([type="hidden"]):not([tabindex="-1"]), select, textarea')];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }}
    >
      <div className="flex items-center justify-between gap-4 bg-amber px-6 py-3">
        <Logo variant="mark" title="" className="h-7 w-auto [&_polygon]:fill-slate [&>g]:fill-slate" />
        <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={t("close")} className="textlink !decoration-slate text-sm">{nav("close")}</button>
      </div>
      <div className="p-6 sm:p-8">
        <h2 id={`${id}-title`} className="display t-3">{t("title")}</h2>
        <p className="mt-3 mb-6">{t(canSend ? "body" : "bodyLink")}</p>
        {canSend ? (
          <LeadForm source="popup" services={services} contact={contact} />
        ) : (
          <Link href="/contact#booking" onClick={() => dialog.current?.close()} data-consultation="" data-track="cta_click" data-label="popup-book" className="btn btn-amber">{nav("book")} <Arrow /></Link>
        )}
        <button type="button" onClick={() => dialog.current?.close()} className="textlink mt-4 block cursor-pointer text-sm">{t("dismiss")}</button>
      </div>
    </dialog>
  );
}
