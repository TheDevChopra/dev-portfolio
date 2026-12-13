import { SITE_URL, profile } from "@/content/profile";
import { KINDS, docUrl, getLibrary } from "@/lib/library";

export const dynamic = "force-static";

const text = (html: string) =>
  html.replace(/<a [^>]*class="anchor"[^>]*><\/a>/g, "").replace(/<h([23])[^>]*>/g, (_, n) => `\n${"#".repeat(Number(n))} `).replace(/<\/h[23]>/g, "\n")
    .replace(/<li>/g, "\n- ").replace(/<\/(p|ul|ol|table|tr)>/g, "\n").replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\n{3,}/g, "\n\n").trim();

// Full text of every research paper, article, case study and post, for LLMs that read whole sites.
export function GET() {
  const parts = [`# ${profile.name}: full library`, "", `> ${profile.oneLiner}`, "", `Summary: ${SITE_URL}/llms.txt`, ""];
  for (const d of getLibrary()) {
    parts.push("---", "", `# ${d.title}`, "", `${KINDS.find((k) => k.kind === d.kind)?.singular} by ${profile.name} · ${d.dateLabel} · ${SITE_URL}${docUrl(d)}`, "", `> ${d.description}`, "", text(d.html), "");
  }
  return new Response(parts.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
