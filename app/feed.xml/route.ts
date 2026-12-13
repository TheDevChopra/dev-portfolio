import { SITE_URL, profile } from "@/content/profile";
import { KINDS, docUrl, getLibrary } from "@/lib/library";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = getLibrary().map((d) => `
    <item>
      <title>${esc(d.title)}</title>
      <link>${SITE_URL}${docUrl(d)}</link>
      <guid isPermaLink="true">${SITE_URL}${docUrl(d)}</guid>
      <pubDate>${new Date(`${d.date}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${esc(KINDS.find((k) => k.kind === d.kind)?.singular ?? "")}</category>
      <description>${esc(d.description)}</description>
    </item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(profile.name)}: library</title>
    <link>${SITE_URL}/writing</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(`Research, articles, case studies and notes by ${profile.name}.`)}</description>
    <language>en</language>${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
