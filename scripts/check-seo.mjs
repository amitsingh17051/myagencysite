import assert from "node:assert/strict";
import http from "node:http";

const origin = process.env.SITE_URL || "https://metrotechseva.com";
const server = "http://127.0.0.1:" + (process.env.PORT || "3265");
async function read(path) {
  const response = await fetch(server + path, {redirect:"manual"});
  assert.equal(response.status, 200, path);
  return response.text();
}

const robots = await read("/robots.txt");
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
assert.ok(robots.includes("Allow: /admin/login"));
const sitemap = await read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.ok(urls.length >= 14);
assert.equal(new Set(urls).size, urls.length);
for (const url of urls) {
  const {pathname} = new URL(url);
  assert.equal(url, origin + pathname);
  assert.doesNotMatch(pathname, /^\/(admin|api|templates)(\/|$)/);
  const html = await read(pathname + "?utm_source=test");
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, pathname);
  // Next.js can serialize a bare origin without its trailing slash.
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  const og = html.match(/property="og:url" content="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, url);
  assert.equal(new URL(og).href, url);
  assert.match(html, /property="og:image" content="https?:/);
  assert.match(html, /name="twitter:image" content="https?:/);
  assert.match(html, /name="twitter:card"/);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  assert.ok(schemas.some(x => x["@type"] === "Organization" && x.name && x.url === origin));
  if (pathname === "/cyber-cafe") assert.ok(schemas.some(x => x["@type"] === "LocalBusiness" && x.openingHoursSpecification.opens));
  console.log("OK", pathname);
}
for (const path of ["/admin/login", "/templates/pharmacy", "/templates/wellora", "/templates/clearmed", "/templates/eduquest", "/templates/havenly"]) {
  const response = await fetch(server + path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("x-robots-tag") || "", /noindex/, path);
  await response.text();
}
const response = await new Promise((resolve, reject) => {
  http.get(server + "/services?ref=test", {headers:{Host:"www.metrotechseva.com"}}, resolve).on("error", reject);
});
response.resume();
assert.equal(response.statusCode, 308);
assert.equal(response.headers.location, "https://metrotechseva.com/services?ref=test");
console.log("Passed sitemap, metadata, JSON-LD, noindex and redirect checks.");
