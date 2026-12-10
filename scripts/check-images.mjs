// Every photo referenced by the content exists and has a description in both languages.
// With --online, the credited source links of the starter photos are also checked.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const problems = [];
let count = 0;

const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const described = (alt) => Boolean(alt?.en?.trim()) && Boolean(alt?.ne?.trim());

/** Pairs each image field with its description field: image/alt, image/imageAlt, heroImage/heroImageAlt. */
function visit(node, file) {
  if (Array.isArray(node)) return node.forEach((n) => visit(n, file));
  if (!node || typeof node !== "object") return;
  for (const [key, value] of Object.entries(node)) {
    if (typeof value === "string" && value.startsWith("/uploads/")) {
      count++;
      if (!existsSync(path.join(root, "public", value))) problems.push(`${file}: ${value} is missing`);
      // Logos and portraits are described by the name beside them.
      if (key !== "logo" && key !== "photo" && key !== "videoFile" && !described(node[`${key}Alt`] ?? node.alt)) problems.push(`${file}: ${key} has no description in both languages`);
    } else visit(value, file);
  }
}

for (const file of walk(path.join(root, "content"))) visit(json(file), path.relative(root, file));

if (process.argv.includes("--online")) {
  const credits = readFileSync(path.join(root, "IMAGE_CREDITS.md"), "utf8");
  for (const [, url] of credits.matchAll(/(https:\/\/unsplash\.com\/photos\/[\w-]+)/g)) {
    const res = await fetch(`${url}/download?force=true&w=64`);
    await res.arrayBuffer();
    console.log(res.status, url);
    if (res.status !== 200) problems.push(`${url} returned ${res.status}`);
  }
}

console.log(`${count} image references checked.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("All images present and described.");
