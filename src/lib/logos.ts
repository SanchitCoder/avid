import "server-only";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "clients");
let cache: Map<string, string> | null = null;

/** Real logo files dropped into public/clients/<slug>.svg|png|webp replace the wordmark. */
export function logoFor(slug: string): string | undefined {
  if (!cache || process.env.NODE_ENV !== "production") {
    cache = new Map();
    if (existsSync(dir)) {
      for (const file of readdirSync(dir)) {
        const m = file.match(/^(.+)\.(svg|png|webp)$/i);
        if (m) cache.set(m[1].toLowerCase(), `/clients/${file}`);
      }
    }
  }
  return cache.get(slug);
}
