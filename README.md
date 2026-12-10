# devchopra.com: portfolio

Next.js 16 + Tailwind v4. Positioning: **Dev Chopra, Growth Engineer & GTM Strategist**.

## Edit content
- Everything (bio, offers, case studies, FAQ, links) lives in `content/profile.ts`. Search for `TODO`.
- Essays: drop a markdown file in `content/posts/` with `title`, `description`, `date`, `tags` front-matter.
  The private `dev-brand-os` repo's content engine opens PRs here with new essays.

## SEO / AEO built in
- `Person`, `ProfessionalService`, `WebSite`, `FAQPage` and `BlogPosting` JSON-LD
- `/about`: canonical "who is Dev Chopra" entity page
- `/llms.txt`: plain-text summary for LLMs / answer engines
- `sitemap.xml`, `robots.txt` (AI crawlers allowed), generated OG image

```bash
npm run dev
```
