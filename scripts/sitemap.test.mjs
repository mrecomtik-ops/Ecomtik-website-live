import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("static sitemap has unique HTTPS canonical URLs and excludes private pages", () => {
  const xml = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.ok(urls.length >= 30);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    assert.ok(url.startsWith("https://ecomtik.com/"));
    assert.ok(!/\/admin(?:\/|$)|\/privacy(?:\/|$)|\/terms(?:\/|$)/.test(url));
  }
});

test("robots advertises static and dynamic blog sitemaps", () => {
  const robots = readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /Sitemap: https:\/\/ecomtik\.com\/sitemap\.xml/);
  assert.match(robots, /Sitemap: https:\/\/ecomtik\.com\/blog-sitemap\.xml/);
});

test("all published content and resource pages are indexed exactly once",()=>{
  const records=JSON.parse(readFileSync(new URL("../src/content/records.json",import.meta.url),"utf8"));
  const resources=JSON.parse(readFileSync(new URL("../src/content/resource-slugs.json",import.meta.url),"utf8"));
  const xml=readFileSync(new URL("../public/sitemap.xml",import.meta.url),"utf8");
  const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const expected=[...records.map(r=>r.metadata.path),...resources.map(s=>"/resources/"+s)].map(p=>"https://ecomtik.com"+p);
  assert.equal(new Set(expected).size,expected.length);
  assert.deepEqual([...urls].sort(),expected.sort());
});
