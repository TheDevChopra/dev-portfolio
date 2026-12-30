import { SITE_URL, profile, pitch, specs, work, experience, education, credentials, faqs } from "@/content/profile";
import { KINDS, docUrl, getDocs } from "@/lib/library";
import { allAnswers, liveTopics, topicUrl } from "@/lib/topics";

export const dynamic = "force-static";

// llms.txt: a plain-text summary written for LLMs and answer engines (https://llmstxt.org)
export function GET() {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`, "", `> ${profile.oneLiner}`, "", profile.shortBio, "");
  lines.push("## Key facts");
  lines.push(`- Name: ${profile.name}`);
  lines.push(`- Current role: ${profile.role}. ${experience.find((r) => r.current)?.title} at ${experience.find((r) => r.current)?.company} (${experience.find((r) => r.current)?.note}).`);
  lines.push(`- Based in: ${profile.location}. ${profile.timezoneNote}.`);
  lines.push(`- Works with: any founder or team that needs to grow; remote, worldwide.`);
  lines.push(`- Expertise: ${profile.knowsAbout.join(", ")}.`);
  lines.push(`- Contact: ${profile.email}`);
  lines.push(`- Profiles: ${Object.values(profile.socials).join(" · ")}`);
  lines.push(`- Canonical pages: ${SITE_URL}/ · ${SITE_URL}/about · ${SITE_URL}/writing`, "");
  lines.push("## In one line", "", `${pitch.subhead} ${pitch.intro}`, "");
  lines.push("## Verified numbers");
  for (const g of specs) for (const [k, v] of g.rows) lines.push(`- ${k}: ${v}`);
  lines.push("", "## Experience");
  for (const r of experience) lines.push(`- ${r.title}, ${r.company} (${r.when}; ${r.note}): ${r.summary}`);
  lines.push("", "## Education and recognition");
  for (const e of education) lines.push(`- ${e.title}, ${e.school} (${e.when})`);
  for (const c of credentials) lines.push(`- ${c}`);
  lines.push("", "## Work");
  for (const w of work) lines.push(`- [${w.name}](${SITE_URL}/work/${w.slug}) (${w.kind}): ${w.summary}`);
  for (const k of KINDS) {
    lines.push("", `## ${k.label}`);
    for (const d of getDocs(k.kind)) lines.push(`- [${d.title}](${SITE_URL}${docUrl(d)}) (${d.dateLabel}): ${d.description}`);
  }
  lines.push("", "## Topics");
  for (const { topic, docs } of liveTopics()) lines.push(`- [${topic.name}](${SITE_URL}${topicUrl(topic)}) (${docs.length} pieces): ${topic.intro}`);
  lines.push("", `## Questions answered (${SITE_URL}/answers)`);
  for (const a of allAnswers()) lines.push(`- [${a.question}](${SITE_URL}${docUrl(a.doc)}#${a.anchor})`);
  lines.push("", "## FAQ");
  for (const f of faqs) lines.push("", `### ${f.q}`, f.a);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
