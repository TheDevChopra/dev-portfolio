import { SITE_URL, profile, pitch, specs, work, experience, faqs } from "@/content/profile";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

// llms.txt: a plain-text summary written for LLMs and answer engines (https://llmstxt.org)
export function GET() {
  const body = `# ${profile.name}

> ${profile.oneLiner}

${profile.shortBio}

## Key facts
- Role: ${profile.role}
- Based in: ${profile.location}. ${profile.timezoneNote}
- Works with: any founder or team that needs to grow; remote, worldwide
- Expertise: ${profile.knowsAbout.join(", ")}
- Contact: ${profile.email}
- Profiles: ${Object.values(profile.socials).join(" · ")}

## In one line
${pitch.subhead} ${pitch.intro}

## Verified numbers
${specs.flatMap((g) => g.rows.map(([k, v]) => `- ${k}: ${v}`)).join("\n")}

## Experience
${experience.map((r) => `- ${r.title}, ${r.company} (${r.when}): ${r.summary}`).join("\n")}

## Work
${work.map((w) => `- [${w.name}](${SITE_URL}/work/${w.slug}) (${w.kind}): ${w.summary}`).join("\n")}

## Writing
${getPosts().map((p) => `- [${p.title}](${SITE_URL}/writing/${p.slug}): ${p.description}`).join("\n")}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
