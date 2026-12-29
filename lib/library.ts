import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import readingTime from "reading-time";

/**
 * The library: research papers, articles, case studies and blog posts, all Markdown with frontmatter.
 * Research, articles and case studies come from Dev's content archive (TheDevChopra/portfolio /content).
 */
export type Kind = "research" | "articles" | "case-studies" | "blog";

export const KINDS: { kind: Kind; label: string; singular: string; blurb: string }[] = [
  { kind: "research", label: "Research", singular: "Research paper", blurb: "Long-form papers with a question, method, evidence, findings and limitations." },
  { kind: "articles", label: "Articles", singular: "Article", blurb: "Arguments about product, growth, design and AI, sourced and cited." },
  { kind: "case-studies", label: "Case studies", singular: "Case study", blurb: "What was built, why, and what is still unknown. Labelled honestly." },
  { kind: "blog", label: "Blog", singular: "Blog post", blurb: "Shorter notes from the work." },
];

export type Doc = {
  kind: Kind;
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  /** Full publish time, ISO 8601 with offset (falls back to midnight UTC on `date`). */
  published: string;
  dateLabel: string;
  /** Set when `updated` is in the frontmatter. */
  updated?: string;
  updatedLabel?: string;
  category: string;
  status: string;
  tags: string[];
  minutes: number;
  words: number;
  html: string;
  toc: { id: string; text: string }[];
  related: string[]; // ids
  abstract?: string;
  seoTitle: string;
};

const ROOT = path.join(process.cwd(), "content/library");
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** A frontmatter date with a time ("2026-12-12T09:40:00+05:30") → exact ISO instant, else null. */
function toInstant(v: unknown): string | null {
  if (v instanceof Date) return v.getUTCHours() || v.getUTCMinutes() ? v.toISOString() : null;
  const s = String(v ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : s;
}

function toISO(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.toLowerCase().match(/([a-z]+)\s+(\d{4})/);
  if (m && MONTHS.includes(m[1])) return `${m[2]}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, "0")}-01`;
  return "2026-01-01";
}
const label = (iso: string, exact: boolean) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { ...(exact ? { day: "numeric" } : {}), month: "long", year: "numeric", timeZone: "UTC" });
const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Raw = { kind: Kind; file: string; data: Record<string, unknown>; body: string };

let cache: Doc[] | null = null;

export function getLibrary(): Doc[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const raws: Raw[] = [];
  for (const { kind } of KINDS) {
    const dir = path.join(ROOT, kind);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      raws.push({ kind, file, data, body: content });
    }
  }
  // file name (art-08-activation-before-growth.md) and id (art-08) → public URL
  const urlOf = new Map<string, string>();
  for (const r of raws) {
    const slug = String(r.data.slug ?? r.file.replace(/\.md$/, ""));
    const url = `/${r.kind}/${slug}`;
    urlOf.set(r.file, url);
    urlOf.set(r.file.replace(/\.md$/, ""), url);
    if (r.data.id) urlOf.set(String(r.data.id), url);
  }

  cache = raws.map((r) => {
    const slug = String(r.data.slug ?? r.file.replace(/\.md$/, ""));
    // drop the leading H1 (the page renders its own title)
    let body = r.body.replace(/^\s*#\s+.+\n/, "");
    // rewrite links between archive files to site URLs
    body = body.replace(/\]\(([a-z]{2,4}-\d{2}[a-z0-9-]*)(?:\.md)?(#[^)]*)?\)/g, (m, f, hash = "") => (urlOf.has(f) ? `](${urlOf.get(f)}${hash})` : m));

    const toc: Doc["toc"] = [];
    const md = new Marked();
    md.use({
      renderer: {
        heading({ tokens, depth }) {
          const text = this.parser.parseInline(tokens);
          const id = slugify(text);
          if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
          return `<h${depth} id="${id}"><a href="#${id}" class="anchor" aria-label="Link to this section"></a>${text}</h${depth}>`;
        },
        link({ href, title, tokens }) {
          const text = this.parser.parseInline(tokens);
          const ext = /^https?:\/\//.test(href);
          return `<a href="${href}"${title ? ` title="${title}"` : ""}${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
        },
        table(token) {
          const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
          const rows = token.rows.map((row) => `<tr>${row.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`).join("");
          return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
        },
      },
    });
    const html = md.parse(body, { async: false }) as string;
    const abstract = body.match(/##\s+Abstract\s*\n+([\s\S]*?)(?=\n##\s)/)?.[1]?.trim().replace(/\s+/g, " ");
    const rawDate = r.data.publication_date ?? r.data.date;
    const instant = toInstant(rawDate);
    const date = toISO(rawDate);
    const exactDay = instant !== null || /^\d{4}-\d{2}-\d{2}/.test(String(rawDate ?? "")) || rawDate instanceof Date;
    const updated = r.data.updated ? toISO(r.data.updated) : undefined;
    const rt = readingTime(body.replace(/<[^>]+>/g, " "));
    const tags = Array.isArray(r.data.tags) ? (r.data.tags as string[]) : [];
    const related = [
      ...(Array.isArray(r.data.related_articles) ? (r.data.related_articles as string[]) : []),
    ].map((x) => String(x));

    return {
      kind: r.kind,
      id: String(r.data.id ?? slug),
      slug,
      title: String(r.data.title ?? slug),
      description: String(r.data.seo_description ?? r.data.description ?? ""),
      date,
      published: instant ?? `${date}T00:00:00Z`,
      dateLabel: label(date, exactDay && r.kind === "blog"),
      updated,
      updatedLabel: updated && label(updated, true),
      category: String(r.data.category ?? (r.kind === "blog" ? "Growth and GTM" : "")),
      status: String(r.data.status ?? ""),
      tags,
      minutes: Math.max(1, Math.round(rt.minutes)),
      words: rt.words,
      html,
      toc,
      related: related.map((x) => urlOf.get(x) ?? "").filter(Boolean),
      abstract,
      seoTitle: String(r.data.seo_title ?? r.data.title ?? slug),
    };
  }).sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime() || a.id.localeCompare(b.id));
  return cache;
}

export const getDocs = (kind: Kind) => getLibrary().filter((d) => d.kind === kind);
export const getDoc = (kind: Kind, slug: string) => getLibrary().find((d) => d.kind === kind && d.slug === slug);
export const docUrl = (d: Pick<Doc, "kind" | "slug">) => `/${d.kind}/${d.slug}`;
export const docByUrl = (url: string) => getLibrary().find((d) => docUrl(d) === url);

export const STATUS_LABEL: Record<string, string> = {
  RESEARCH: "Research paper",
  OPINION: "Argument",
  VERIFIED: "Verified role",
  SELF_INITIATED: "Self-initiated product",
  CONCEPT: "Concept, not built",
  COURSEWORK: "Coursework",
  EXPERIMENT: "Experiment",
};
