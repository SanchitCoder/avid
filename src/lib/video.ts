/** Privacy-friendly player address for a YouTube or Vimeo link; undefined for anything else. */
export function videoEmbed(raw?: string | null): string | undefined {
  if (!raw || !URL.canParse(raw)) return;
  const url = new URL(raw);
  const yt = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.hostname.endsWith("youtube.com") ? url.searchParams.get("v") ?? url.pathname.split("/").pop() : null;
  if (yt && /^[\w-]{6,20}$/.test(yt)) return `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
  const vimeo = url.hostname.endsWith("vimeo.com") ? url.pathname.match(/\d{6,}/)?.[0] : null;
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}?autoplay=1&dnt=1`;
}
