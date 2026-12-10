import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getPages, getSectors, getServices, getSettings } from "@/lib/content";
import { MARK_HEIGHT, MARK_WIDTH, markTriangles } from "@/lib/triangles";

/*
 * Branded Open Graph cards, built at deploy time. Text is English for both locales:
 * the image renderer cannot shape Devanagari correctly.
 */
const cards = (): Record<string, [kicker: string, title: string]> => ({
  home: ["Management, retail & real-estate consulting, Kathmandu", getSettings().tagline.en],
  about: ["About", "Kathmandu-born. Globally networked."],
  services: ["Services", "From first study to opening day."],
  work: ["Work", "Where the plans meet the pavement."],
  testimonials: ["Testimonials", "In our clients’ words."],
  contact: ["Contact", "Tell us what you are building."],
  privacy: ["Legal", "Privacy Policy"],
  terms: ["Legal", "Terms of Use"],
  cookies: ["Legal", "Cookie Policy"],
  ...Object.fromEntries(getServices().map((s) => [`services/${s.slug}`, ["Service", s.name.en]])),
  ...Object.fromEntries(getSectors().map((s) => [`sectors/${s.slug}`, ["Sector", s.name.en]])),
  ...Object.fromEntries(getPages().map((p) => [p.slug, ["Avid Partners", p.title.en]])),
});

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cards()).map((k) => ({ slug: k.split("/") }));

const font = (pkg: string, file: string) => readFile(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export async function GET(_: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const titles = cards();
  const [kicker, title] = titles[(await params).slug?.join("/") ?? "home"] ?? titles.home;
  const [display, body] = await Promise.all([font("ysabeau", "ysabeau-latin-400-normal.woff"), font("mukta", "mukta-latin-600-normal.woff")]);
  const mark = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_WIDTH} ${MARK_HEIGHT}" width="${MARK_WIDTH}" height="${MARK_HEIGHT}" fill="#ffab01">${markTriangles.map((p) => `<polygon points="${p}"/>`).join("")}</svg>`)}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", color: "#1e293b", borderTop: "16px solid #ffab01", padding: 72, position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} alt="" width={440} height={381} style={{ position: "absolute", right: 32, bottom: -1 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720 }}>
          <div style={{ display: "flex", fontFamily: "Mukta", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#1e293b" }}>Avid Partners</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Mukta", fontSize: 22, color: "#475569", marginBottom: 12 }}>{kicker}</div>
            <div style={{ display: "flex", fontFamily: "Ysabeau", fontSize: title.length > 30 ? 68 : 84, lineHeight: 1.05 }}>{title}</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Ysabeau", data: display, weight: 400 }, { name: "Mukta", data: body, weight: 600 }] },
  );
}
