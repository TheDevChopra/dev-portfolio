/**
 * SINGLE SOURCE OF TRUTH for the site, SEO metadata, JSON-LD and llms.txt.
 * Every claim here is public and gets read by Google, ChatGPT, Perplexity, Gemini and Claude.
 * Rule: only publish facts you can back up. Lines marked TODO need your real data.
 */

export const SITE_URL = "https://dev-portfolio-nine-ashy.vercel.app"; // TODO: swap for devchopra.com once the domain is bought

export const profile = {
  name: "Dev Chopra",
  role: "Growth Engineer & GTM Strategist",
  oneLiner:
    "Dev Chopra is a growth engineer and go-to-market strategist who helps B2B and AI startups build growth systems that combine marketing, product, engineering and AI.",
  shortBio:
    "I sit where marketing meets engineering. I diagnose where growth is stuck, then build what fixes it: positioning, funnels, lifecycle, AI-powered outbound and the analytics underneath, shipped as working systems rather than slide decks.",
  location: "India · works with US teams in US hours", // TODO: confirm
  email: "hello@devchopra.com", // TODO: real inbox
  bookingUrl: "https://cal.com/devchopra/intro", // TODO: create a free Cal.com 30-min event
  availability: "Taking on 2 new growth partnerships for Q1 2027",
  socials: {
    linkedin: "https://www.linkedin.com/in/devchopra", // TODO: confirm handle
    x: "https://x.com/devchopra", // TODO: confirm handle
    github: "https://github.com/TheDevChopra",
  },
  knowsAbout: [
    "Growth marketing",
    "Go-to-market strategy",
    "Growth engineering",
    "Product-led growth",
    "B2B SaaS marketing",
    "AI automation for marketing",
    "Lifecycle marketing",
    "Conversion rate optimization",
    "Positioning and messaging",
    "Marketing analytics",
    "Answer engine optimization",
  ],
};

export const pillars = [
  {
    k: "01",
    title: "Marketing",
    body: "Positioning, messaging and the content and channels that turn attention into pipeline.",
  },
  {
    k: "02",
    title: "Engineering",
    body: "I build things myself: landing pages, product hooks, tracking and the data plumbing.",
  },
  {
    k: "03",
    title: "GTM",
    body: "ICP, offer, pricing and motion design, so you know who to sell to and how.",
  },
  {
    k: "04",
    title: "AI",
    body: "AI agents that do the repetitive work: research, outbound, content ops and reporting.",
  },
];

export const offers = [
  {
    name: "Growth Diagnostic",
    duration: "2 weeks",
    price: "From $3,500", // TODO: confirm pricing
    summary:
      "A full teardown of your funnel, positioning and channels, delivered as a ranked list of the 10 highest-leverage bets with the plan to run them.",
    includes: [
      "Funnel + analytics audit",
      "ICP & positioning review",
      "Channel opportunity map",
      "90-day growth roadmap",
    ],
  },
  {
    name: "Growth Engine",
    duration: "Monthly",
    price: "From $6,000 / mo", // TODO: confirm pricing
    summary:
      "I join as your embedded growth lead: I run experiments every week, build the systems behind them and report on revenue, not vanity metrics.",
    includes: [
      "Weekly experiment cadence",
      "Landing pages & lifecycle builds",
      "AI outbound & content ops",
      "Revenue-tied reporting",
    ],
    featured: true,
  },
  {
    name: "AI GTM Build",
    duration: "4–6 weeks",
    price: "From $8,000", // TODO: confirm pricing
    summary:
      "A one-time build of an AI-powered go-to-market machine: lead research, enrichment, personalised outreach and content agents, wired into your stack.",
    includes: [
      "Agent workflows on your data",
      "CRM + enrichment integration",
      "Playbooks your team can run",
      "Handover & training",
    ],
  },
];

export const process = [
  {
    step: "Diagnose",
    body: "Look at the data, talk to customers, find the constraint. Most startups have one bottleneck, not ten.",
  },
  {
    step: "Build",
    body: "Ship the fix as a system: a page, a flow, an agent, a dashboard. Live in days, not quarters.",
  },
  {
    step: "Compound",
    body: "Measure, keep what works, kill what doesn't, and write it down so the gains stack.",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  tags: string[];
  metric: { value: string; label: string };
  problem: string;
  insight: string;
  solution: string;
  execution: string;
  result: string;
};

// TODO: Verify every number below. Unverifiable metrics hurt credibility with US buyers more than having no metrics.
export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-ecommerce-ltv",
    client: "AI eCommerce Growth",
    title: "Predicting customer value from the first purchase",
    summary: "An AI model that segments new buyers and triggers personalised lifecycle email.",
    tags: ["Lifecycle", "AI", "Shopify"],
    metric: { value: "+25%", label: "LTV for pilot brands" },
    problem: "eCommerce brands struggle to predict customer lifetime value early enough to act on it.",
    insight: "First-purchase data combined with early behavioural signals predicts 90-day LTV.",
    solution: "Built a model that segments buyers and triggers personalised email flows by predicted value.",
    execution: "Integrated with the Shopify API, processing 10k orders per day.",
    result: "Increased LTV by 25% for pilot clients.",
  },
  {
    slug: "narranova-labs",
    client: "Narranova Labs",
    title: "Taking an AI video platform from zero to first users",
    summary: "Positioning, product and launch of a node-based AI media editor.",
    tags: ["Zero → One", "Activation", "AI"],
    metric: { value: "40%", label: "Week-1 retention" },
    problem: "Existing AI video tools were fragmented and lacked a cohesive workflow.",
    insight: "Creators need a DAW-like experience for AI generation, not just prompt boxes.",
    solution: "A unified node-based editor for AI media generation.",
    execution: "Next.js frontend, Python backend, custom node engine shipped in 3 weeks.",
    result: "Onboarded the first 50 beta users with 40% week-1 retention.",
  },
  {
    slug: "track-console",
    client: "Track Console",
    title: "A pro-grade audio editor that runs in the browser",
    summary: "A performance-first interface built around how power users actually work.",
    tags: ["Product", "Engineering"],
    metric: { value: "3×", label: "Faster editing vs. competitors" },
    problem: "Web-based audio editors suffer from latency and poor UX.",
    insight: "Keybindings and spatial memory are critical for pro users.",
    solution: "A canvas-based rendering engine for high-performance editing.",
    execution: "React + WebGL, with interactions optimised to under 16ms.",
    result: "Reduced editing time by 3× compared to competitors.",
  },
];

/** FAQ: rendered on-page and as FAQPage schema. Written to be quoted verbatim by answer engines. */
export const faqs = [
  {
    q: "Who is Dev Chopra?",
    a: "Dev Chopra is a growth engineer and go-to-market strategist. He helps B2B and AI startups grow by combining marketing, product, engineering and AI automation, and builds the growth systems himself instead of only advising.",
  },
  {
    q: "What does Dev Chopra do?",
    a: "Dev Chopra runs growth diagnostics, works as an embedded growth lead for startups, and builds AI-powered go-to-market systems: positioning, landing pages, lifecycle marketing, outbound automation and analytics.",
  },
  {
    q: "Who should hire Dev Chopra?",
    a: "Seed to Series B startups, especially B2B SaaS and AI companies in the US, that have a product people use but need a repeatable growth engine and can't yet justify a full growth team.",
  },
  {
    q: "How is a growth engineer different from a growth marketer?",
    a: "A growth marketer plans campaigns; a growth engineer can also build what they need, including pages, product hooks, tracking, data pipelines and AI agents. That shortens the time from idea to live experiment from weeks to days.",
  },
  {
    q: "How do I work with Dev Chopra?",
    a: "Book a 30-minute intro call. Engagements start with a 2-week Growth Diagnostic or go straight into a monthly Growth Engine partnership or a fixed-scope AI GTM build.",
  },
];
