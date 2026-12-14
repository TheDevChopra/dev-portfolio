#!/usr/bin/env node
/**
 * Tell Bing (and so Copilot and ChatGPT search), Yandex, Seznam and Naver that pages changed, via IndexNow.
 * Usage: node scripts/indexnow.mjs [https://devchopra.life]   (submits every URL in the live sitemap)
 */
import fs from "node:fs";

const site = (process.argv[2] || process.env.SITE_URL || "https://devchopra.life").replace(/\/$/, "");
const key = fs.readFileSync(new URL("../content/analytics.ts", import.meta.url), "utf8").match(/indexNowKey:\s*"([a-f0-9]+)"/)?.[1];
if (!key) throw new Error("No indexNowKey in content/analytics.ts");

const keyRes = await fetch(`${site}/${key}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== key) {
  // Not deployed yet (or still the old site): skip quietly; the next content push will submit.
  console.warn(`Key file ${site}/${key}.txt is not live yet; skipping IndexNow this time.`);
  process.exit(0);
}
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(site));
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs → HTTP ${res.status}`);
if (res.status >= 400) process.exit(1);
