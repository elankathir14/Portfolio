// Check the generated static site or the public production URL without writing any data.
import { readFile } from "node:fs/promises";
import { strict as assert } from "node:assert";
const origin = "https://elankathir-portfolio.vercel.app";
const live = process.argv.includes("--live");
async function read(path) {
  if (!live) return readFile("dist" + path);
  const response = await fetch(origin + path, {
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200, path);
  return Buffer.from(await response.arrayBuffer());
}
const html = (await read(live ? "/" : "/index.html")).toString();
assert(html.includes(origin + "/portfolio.jpg"));
assert(html.includes("ProfilePage"));
const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
  (m) => m[1],
);
assert(assets.some((name) => name.endsWith(".js")));
assert(assets.some((name) => name.endsWith(".css")));
const files = [
  ...assets,
  "/favicon.svg",
  "/portfolio.jpg",
  "/sitemap.xml",
  "/robots.txt",
  "/audio/welcome.mp3",
  "/audio/ambient.mp3",
  ...Array.from({ length: 13 }, (_, i) => "/certificates/" + (i + 1) + ".webp"),
];
for (const path of files) {
  const bytes = await read(path);
  assert(bytes.length > 50, path);
  assert(
    !bytes.subarray(0, 100).toString().toLowerCase().includes("<!doctype html"),
    path,
  );
  if (path.endsWith(".webp"))
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
  if (path.endsWith(".jpg")) assert.equal(bytes.readUInt16BE(0), 0xffd8, path);
  if (path.endsWith(".mp3")) assert(bytes.length > 30000, path);
  if (path.endsWith(".xml") || path.endsWith(".txt"))
    assert(bytes.toString().includes(origin + "/"), path);
}
console.log(
  "Release checks passed for HTML and",
  files.length,
  "linked files.",
);
