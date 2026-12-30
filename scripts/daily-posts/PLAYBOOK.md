# Daily posts playbook

The scheduled Claude runs follow this file to publish trending-topic posts on devchopra.life/blog.
Dev chose auto-publish: a run merges its own pull request once the checks pass. So the rules below are
the only review a post gets. When a rule and speed conflict, the rule wins. Publishing nothing is always allowed.

## Cadence

- Two runs a day. Each run publishes **at most 3** posts.
- **At most 5 posts per calendar day (IST)**, counting posts already dated today in `content/library/blog/`.
- Fewer is fine. On a slow news day publish one post or none. A thin post costs the whole site more than a missing one: Google's scaled-content policy demotes sites, not pages.

## 1. Find the stories

Search the last 48 hours across these beats:

| Beat | Category to use |
|---|---|
| Google search, core updates, AI Overviews, AI Mode, ChatGPT/Perplexity/Gemini search, getting cited | `SEO and AI search` |
| New models and agents and what they change for growth, sales or marketing work | `AI agents` |
| Growth and go-to-market data, benchmarks, funding and channel shifts for startups | `Growth and GTM` |
| Pricing and monetization of software and AI | `Pricing` |
| Hiring growth marketers, GTM engineers, heads of growth | `Hiring` |
| Product and design tools that change how teams ship (Figma, prototyping, AI design) | `Product and design` |

A story qualifies only if **all** of these are true:

1. It happened or was published in the last 48 hours (a report, launch, update, dataset or policy change).
2. It has a primary source (company post, official docs, the report itself) or at least two independent reports.
3. It isn't already covered. Check titles and slugs in `content/library/blog/` and skip anything a post from the last 30 days already answers. A real follow-up (an update finished, new data) is fine; link the earlier post.
4. There is a concrete answer for a founder or early growth team: what changed, why it matters, what to do.

## 2. Write each post

- **File:** `content/library/blog/<slug>.md`, slug in lowercase kebab case, 3 to 8 words, describing the topic.
- **Frontmatter**, exactly these fields:

```yaml
---
title: "<specific claim or question, under 100 chars>"
seo_title: "<the search query people type, 60 chars max>"
description: "<110–160 chars: the news plus what the reader gets>"
date: "<now, ISO with +05:30 offset, e.g. 2026-12-31T09:20:00+05:30>"
category: "<one category from the table>"
tags: [<2–6 lowercase-kebab tags>]
---
```

- **Length:** 550 to 1,000 words.
- **Shape:** two or three opening sentences that state the news, then `##` sections. At least two section headings are real questions a person would search, and the first sentence after each question answers it directly. Every question names its subject so it makes sense on its own in the questions directory: "What changed for exact match ads in AI Mode?", not "What changed?". End with `## Sources`.
- **Sources:** 3 or more links from 2 or more different sites, outside devchopra.life. Every number in the post must appear in a linked source. When sources disagree, say so.
- **Internal links:** link 1 or 2 related posts already on the site, with relative URLs (`/blog/<slug>`).
- **Voice** (from brand/voice.md): operator, not influencer. Short sentences, specifics over adjectives, US spelling. No emojis, no "game-changer", "unlock", "delve", "supercharge", "in today's fast-paced world". Opinions are labelled as Dev's read ("My read is…"), never presented as findings.
- **About Dev:** only the publishable facts below. Never say Dev used a product, worked with a company or got a result unless it's in this list. Never invent clients, numbers or stories. No pricing or service menus. To invite contact, link `/about`.

Publishable facts (source of truth: `brand/facts.md` in TheDevChopra/dev-brand-os):
Head of Growth at Veena (US, AI music), Nov 2026 to now · GTM consultant for a San Francisco Bay Area stealth startup, May to Nov 2026, which grew 10% month over month · PMF research on an AI dating product that brought 125+ signups · Ran social media for 6 brands at once at Brandmeld · 31 public GitHub repositories · Founded an 800+ member marketers community · 4+ years in growth, since 2022 · 6 companies, 3 in the US · Top 40, Indian Startup School · 40+ hours a week automated at Narranova Labs · Based in Delhi, works remotely with US startups.

## 3. Check

1. `node scripts/check-posts.mjs content/library/blog/<new files>` must print OK.
2. Read each post once more against its sources: every number, date and name.
3. `npm run build` must pass.

If a post can't pass, delete it. Don't weaken the checker, and don't edit any other file.

## 4. Publish

1. Branch from the latest `main`, commit only the new posts, push.
2. Open a pull request into `main` titled `Daily posts: <date> (<n>)`, listing each post with its main source.
3. Wait for the Vercel status on the head commit to be `success` (check every minute, up to 15 minutes).
4. Squash-merge it. If Vercel fails or times out, don't merge: comment on the PR with the reason and stop.
5. After the production deploy finishes, open each new URL and confirm it returns 200.

## Never

- Change code, config, other posts or anything outside `content/library/blog/`.
- Publish a post about a story with only one secondhand source.
- Publish more than the daily cap, or two posts on the same story.
