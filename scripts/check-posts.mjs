// Gate for blog posts. Runs before every build (npm run build), so a post that fails never deploys.
// Every post gets the basic checks. Posts dated on or after STRICT_FROM (the daily automated posts)
// also get the quality rules from scripts/daily-posts/PLAYBOOK.md.
// Usage: node scripts/check-posts.mjs            (all posts)
//        node scripts/check-posts.mjs file.md ... (only these, strict)
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = "content/library/blog";
const STRICT_FROM = "2026-12-30";
const CATEGORIES = ["Growth and GTM", "SEO and AI search", "AI", "AI agents", "Pricing", "Hiring", "Product and design", "Design"];
const BANNED = [/\[STORY/i, /\bTODO\b/, /\bTK\b/, /lorem ipsum/i, /as an ai (language )?model/i, /\bin today's fast-paced\b/i, /\bdelve\b/i, /\bgame-?changer\b/i, /\bunlock\b/i, /\bsupercharge\b/i];

const only = process.argv.slice(2);
const files = (only.length ? only : fs.readdirSync(DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => path.join(DIR, f)));
const errors = [];
const titles = new Map();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".md"))) {
  const t = String(matter(fs.readFileSync(path.join(DIR, f), "utf8")).data.title ?? "").toLowerCase().trim();
  titles.set(t, [...(titles.get(t) ?? []), f]);
}

for (const file of files) {
  const name = path.basename(file);
  const err = (m) => errors.push(`${name}: ${m}`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const date = data.date instanceof Date ? data.date.toISOString() : String(data.date ?? "");
  const strict = only.length > 0 || date.slice(0, 10) >= STRICT_FROM;

  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(name)) err("file name must be lowercase-kebab-case.md");
  if (!data.title) err("missing title");
  if (!data.description) err("missing description");
  if (!/^\d{4}-\d{2}-\d{2}/.test(date)) err("date must start YYYY-MM-DD");
  if ((titles.get(String(data.title ?? "").toLowerCase().trim()) ?? []).length > 1) err("another post has the same title");
  if (!strict) continue;

  const d = String(data.description ?? "");
  if (d.length < 110 || d.length > 160) err(`description is ${d.length} chars, needs 110–160`);
  if (String(data.title).length > 100) err("title over 100 chars");
  if (data.seo_title && String(data.seo_title).length > 60) err("seo_title over 60 chars");
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?[+-]\d{2}:\d{2}$/.test(date)) err('date must be a full time with offset, e.g. "2026-12-30T09:15:00+05:30"');
  else if (new Date(date).getTime() > Date.now() + 36e5) err("date is in the future");
  if (!CATEGORIES.includes(String(data.category))) err(`category must be one of: ${CATEGORIES.join(", ")}`);
  if (!Array.isArray(data.tags) || data.tags.length < 2 || data.tags.length > 6) err("tags: 2 to 6 lowercase tags");
  else if (data.tags.some((t) => !/^[a-z0-9-]+$/.test(String(t)))) err("tags must be lowercase-kebab");

  const words = content.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
  if (words < 450) err(`only ${words} words, needs 450+`);
  if (words > 1800) err(`${words} words, keep under 1,800`);
  const h2 = [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
  if (h2.filter((h) => h.endsWith("?")).length < 2) err("needs at least 2 question-shaped ## headings (answer-first)");
  if (!h2.includes("Sources")) err('needs a final "## Sources" section');
  const sources = (content.split(/^##\s+Sources\s*$/m)[1] ?? "").match(/\]\(https?:\/\/[^)]+\)/g) ?? [];
  const hosts = new Set(sources.map((s) => new URL(s.slice(2, -1)).hostname.replace(/^www\./, "")));
  if (sources.length < 3) err(`only ${sources.length} sources, needs 3+`);
  if (hosts.size < 2) err("sources must come from at least 2 different sites");
  if (hosts.has("devchopra.life")) err("Sources must be outside sources, not this site");
  for (const re of BANNED) if (re.test(content) || re.test(String(data.title))) err(`banned phrase or placeholder: ${re}`);
}

if (errors.length) {
  console.error(`check-posts: ${errors.length} problem(s)\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log(`check-posts: ${files.length} post(s) OK`);
