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
