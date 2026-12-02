/* eslint-disable @next/next/no-img-element */
/** A client name set in the site's type, or the real logo file when one exists. */
export function Wordmark({ name, logo, className = "" }: { name: string; logo?: string; className?: string }) {
  if (logo) {
    return (
      <span className={`group/logo inline-flex h-12 items-center ${className}`}>
        <img src={logo} alt={name} loading="lazy" className="max-h-12 w-auto max-w-40 opacity-80 grayscale transition group-hover/logo:opacity-100 group-hover/logo:grayscale-0" />
      </span>
    );
  }
  return (
    <span lang="en" translate="no" className={`font-[family-name:var(--font-ysabeau)] uppercase leading-tight tracking-[0.08em] ${className}`}>
      {name}
    </span>
  );
}
