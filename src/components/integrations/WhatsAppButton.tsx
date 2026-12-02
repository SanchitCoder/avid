/** Floating wa.me link. Moves to the left when a chat widget owns the right corner. */
export function WhatsAppButton({ number, message, label, side }: { number: string; message: string; label: string; side: "left" | "right" }) {
  return (
    <a
      href={`https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-label="floating"
      aria-label={label}
      className={`on-dark fixed bottom-4 z-30 grid size-14 place-items-center border-2 border-amber shadow-lg ${side === "left" ? "left-4" : "right-4"}`}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8.8 7.9c.5-.4 1.2-.4 1.5.2l.9 2c.1.4-.4.9-.7 1.3.7 1.4 1.7 2.4 3.1 3.1.4-.3.8-.9 1.2-.8l2 1c.4.2.3 1.1-.2 1.7-.9 1-2.6 1-4.6-.1a10 10 0 0 1-3.5-3.5c-1.1-2-1-3.9.3-4.9Z" fill="currentColor" />
      </svg>
    </a>
  );
}
