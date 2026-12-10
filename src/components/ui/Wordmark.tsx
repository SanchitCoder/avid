/* eslint-disable @next/next/no-img-element */
/** The uploaded logo when there is one, otherwise the name set in the site's type. */
export function Wordmark({ name, logo, className = "" }: { name: string; logo?: string | null; className?: string }) {
  if (logo) {
    return (
      <span className={`group/logo inline-flex h-14 items-center bg-white px-1 ${className}`}>
        <img src={logo} alt={name} loading="lazy" className="max-h-14 w-auto max-w-44 object-contain grayscale transition group-hover/logo:grayscale-0" />
      </span>
    );
  }
  return (
    <span lang="en" translate="no" className={`font-[family-name:var(--font-ysabeau)] uppercase leading-tight tracking-[0.08em] ${className}`}>
      {name}
    </span>
  );
}
