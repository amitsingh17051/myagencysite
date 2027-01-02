import assert from "node:assert/strict";
import {readdir} from "node:fs/promises";

const server = "http://127.0.0.1:" + (process.env.PORT || "3265");
const icon = await fetch(server + "/favicon.ico");
assert.equal(icon.status, 200);
const bytes = Buffer.from(await icon.arrayBuffer());
assert.equal(bytes.readUInt16LE(2), 1, "Expected an ICO file");
assert.ok(bytes.readUInt16LE(4) > 0, "Expected at least one icon size");

const routes = [
  "/", "/industries/real-estate", "/industries/restaurants",
  "/industries/pharmacy", "/industries/healthcare", "/industries/education",
  "/industries/b2b", "/industries/travel", "/industries/sweets", "/industries/furniture",
  "/industries/logistics", "/industries/e-commerce", "/templates/pharmacy",
  "/templates/wellora", "/templates/clearmed", "/templates/havenly", "/templates/eduquest",
];
for (const route of routes) {
  const response = await fetch(server + route);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.ok(!/data:image\/[^;]+;base64,[a-zA-Z0-9+/]{2048}/.test(html), route);
  if (route === "/") {
    assert.ok(html.includes("/_next/static/media/metro-tech-seva-640."));
    assert.ok(html.includes("mts-home-intro"));
    assert.ok(html.includes('id="start"'));
    assert.match(html, /rel="icon"[^>]*favicon[.]ico/);
    assert.ok(Buffer.byteLength(html) < 300000, "Homepage exceeds HTML budget");
  }
  if (route.startsWith("/industries/")) {
    assert.ok(/<iframe[^>]*loading="lazy"/.test(html), route);
  }
  if (route === "/templates/pharmacy") {
    assert.match(response.headers.get("content-security-policy"), /img-src 'self'/);
    assert.ok(html.includes("/_next/static/media/wellora-0."));
  }
  console.log(route, Buffer.byteLength(html), "HTML bytes");
}
const files = (await readdir(".next/static/media")).filter(f => f.endsWith(".webp"));
assert.ok(files.length >= 53, "Missing built template images");
for (const file of files) {
  const res = await fetch(server + "/_next/static/media/" + file, {method:"HEAD"});
  assert.equal(res.status, 200, file);
  assert.match(res.headers.get("content-type"), /image\/webp/);
  assert.match(res.headers.get("cache-control"), /max-age=31536000.*immutable/);
}
console.log(files.length, "WebP files served with one-year immutable caching");
