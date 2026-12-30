---
title: "The Search Console API now returns AI Overviews and AI Mode clicks. How to use it"
seo_title: "Search Console API: AI Overviews and AI Mode data"
description: "Google added a generativeAi scope to the Search Console API on 9 December 2026. What it returns, what it leaves out, and a weekly report to build with it."
date: "2026-12-30T17:30:00+05:30"
category: "SEO and AI search"
tags: [seo, search-console, ai-search, analytics]
---

On 1 December Google added clicks and click-through rates for AI Overviews and AI Mode to Search Console. On **9 December** it made the same data available through the **Search Console API**. For anyone who reports on organic search in a spreadsheet or dashboard, the API is the part that matters: AI answers can finally sit in the same weekly report as classic search.

## What does the Search Console generativeAi scope return?

The Search Analytics API has a new optional `scope` parameter. Setting it to `generativeAi` returns clicks, impressions and CTR for Google's generative AI features: AI Overviews, AI Mode, and generative features in Discover ([AI Visibility Journal](https://aivisibilityjournal.com/news/2026/12/google-search-console-api-generative-ai-performance-data-platform-properties/)). The numbers match the generative AI performance report in the Search Console interface.

Early write-ups say the data goes back to **18 May 2026**, so you can build a trend line of about seven months straight away ([Nazmul Nikhil](https://nazmulnikhil.com/blog/search-console-api-generative-ai-data/)).

## What does the AI Overviews data leave out?

Quite a lot, and it is worth knowing before you promise anyone a report:

- **AI Overviews and AI Mode are combined.** There is no dimension that separates the two.
- **Query detail is limited.** Early write-ups disagree on exactly which dimensions are available, but none show you the full question that triggered an AI citation.
- **No positions.** There is no ranking position for AI placements.

So the API tells you *how much* traffic AI answers send to which pages, not *why*. That is still more than most teams had a month ago.

## How do you report AI Overviews clicks weekly?

Start with one simple view, and only add detail once it shows something:

1. **Pull two series per page:** classic search clicks and `generativeAi` clicks, by week.
2. **Calculate the AI share** for each page: AI clicks divided by total clicks.
3. **Sort by AI impressions, not clicks.** Pages with high AI impressions and low AI clicks are being used in answers without sending visits. Those are the pages to improve first.
4. **Annotate core updates.** The [December core update](/blog/december-2026-core-update-complete) ran from 2 to 18 December, so keep those weeks out of before-and-after comparisons.

There is a working Node.js example of the `generativeAi` scope on [DEV Community](https://dev.to/edgrows_citelity/ai-overview-clicks-in-the-search-console-api-the-generativeai-scope-in-nodejs-1d7j) if you want to skip the setup.

## Why should growth teams track AI answers separately?

Because AI answers now have to be reported as their own channel. When AI Overviews and AI Mode keep the reader on Google, impressions can rise while clicks fall, and a single organic traffic number hides that. I made the case for separate AI reporting in [visibility without visits](/blog/visibility-without-visits-ai-referrals). The API makes that possible without manual exports.

## Sources

- [Search Console API adds AI Overviews, AI Mode data](https://aivisibilityjournal.com/news/2026/12/google-search-console-api-generative-ai-performance-data-platform-properties/), AI Visibility Journal
- [Search Console API now returns AI Overviews and AI Mode data](https://www.thekeyword.co/news/search-console-api-ai-overviews-data), The Keyword
- [Search Console API generative AI data](https://nazmulnikhil.com/blog/search-console-api-generative-ai-data/), Nazmul Nikhil
- [AI Overview clicks in the Search Console API: the generativeAi scope in Node.js](https://dev.to/edgrows_citelity/ai-overview-clicks-in-the-search-console-api-the-generativeai-scope-in-nodejs-1d7j), DEV Community
