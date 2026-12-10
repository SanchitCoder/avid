const paths: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.3" />
    </>
  ),
  Facebook: <path d="M14 8.5h3V4.8h-3c-2.4 0-4 1.7-4 4.2v2H7v3.8h3V22h3.8v-7.2h3l.6-3.8h-3.6V9.4c0-.6.4-.9 1.2-.9Z" />,
  LinkedIn: <path d="M4 9h3.6v11H4zM5.8 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.1 2.4 4.1 5.4V20h-3.6v-5.2c0-1.3 0-2.8-1.8-2.8s-2 1.3-2 2.7V20H10z" />,
  YouTube: <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3Z" />,
};

export function SocialIcons({ links, label }: { links: { label: string; url: string }[]; label: string }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-4">
      <h2 className="label">{label}</h2>
      <ul className="flex gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="grid size-11 place-items-center border-[1.5px] border-slate hover:bg-amber">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{paths[link.label]}</svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
