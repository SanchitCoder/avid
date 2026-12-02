// Verifies the image set: every file exists, is credited, has alt text in both
// languages, and (with --online) its source download link still answers 200.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const manifest = read("src/content/image-manifest.ts");
const alts = read("src/content/images.ts");
const credits = read("public/images/CREDITS.md");
const online = process.argv.includes("--online");
const problems = [];

const files = readdirSync(new URL("public/images/", root)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
for (const file of files) {
  const key = file.replace(/\.\w+$/, "");
  if (statSync(new URL(`public/images/${file}`, root)).size < 5000) problems.push(`${file}: suspiciously small`);
  if (!manifest.includes(`/images/${file}`)) problems.push(`${file}: missing from image-manifest.ts`);
  if (!new RegExp(`(^|\\s)"?${key}"?:\\s*l\\(\\s*"[^"]{20,}",\\s*"[^"]{10,}"`, "m").test(alts)) problems.push(`${file}: missing alt text`);
  if (!credits.includes(`\`${file}\``)) problems.push(`${file}: missing from CREDITS.md`);
}
for (const [, src] of manifest.matchAll(/"src": "([^"]+)"/g)) {
  if (!existsSync(new URL(`public${src}`, root))) problems.push(`${src}: listed but not on disk`);
}

const sources = [...credits.matchAll(/\| `([^`]+)` \|.*?(https:\/\/unsplash\.com\/photos\/[\w-]+)/g)];
if (sources.length !== files.length) problems.push(`CREDITS.md lists ${sources.length} sources for ${files.length} files`);
if (online) {
  for (const [, file, url] of sources) {
    const res = await fetch(`${url}/download?force=true&w=64`);
    await res.arrayBuffer();
    const ok = res.status === 200 && res.headers.get("content-type")?.startsWith("image/");
    console.log(`${ok ? "200" : res.status}  ${file}  ${url}`);
    if (!ok) problems.push(`${file}: source returned ${res.status}`);
  }
}

console.log(`${files.length} images checked${online ? " (including source links)" : ""}.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("All images present, credited and described.");
