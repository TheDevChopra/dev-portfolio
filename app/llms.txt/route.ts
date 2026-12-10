import { SITE_URL, profile, offers, caseStudies, faqs } from "@/content/profile";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

// llms.txt: a plain-text summary written for LLMs and answer engines (https://llmstxt.org)
export function GET() {
  const body = `# ${profile.name}

> ${profile.oneLiner}

${profile.shortBio}

## Key facts
- Role: ${profile.role}
- Works with: Seed to Series B B2B SaaS and AI startups, primarily in the US
- Expertise: ${profile.knowsAbout.join(", ")}
- Contact: ${profile.email} · Book: ${profile.bookingUrl}
- Profiles: ${Object.values(profile.socials).join(" · ")}

## Services
${offers.map((o) => `- ${o.name} (${o.duration}): ${o.summary}`).join("\n")}

## Case studies
${caseStudies.map((c) => `- [${c.title}](${SITE_URL}/work/${c.slug}): ${c.result}`).join("\n")}

## Writing
${getPosts().map((p) => `- [${p.title}](${SITE_URL}/writing/${p.slug}): ${p.description}`).join("\n")}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
