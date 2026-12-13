/**
 * SINGLE SOURCE OF TRUTH for the site, SEO metadata, JSON-LD and llms.txt.
 * Facts come from Dev's own résumé material (TheDevChopra/portfolio repo) and public GitHub.
 * Rule: no metric appears here unless it can be shown to a buyer. Unverified numbers are left out.
 */

export const SITE_URL = "https://dev-portfolio-nine-ashy.vercel.app"; // TODO: point devchopra.life here when ready

export const profile = {
  name: "Dev Chopra",
  role: "Growth Marketing Engineer & GTM Engineer",
  roleLong: "Growth Marketing Engineer · GTM Engineer · AI-Native Builder",
  oneLiner:
    "Dev Chopra is a growth marketing engineer and GTM engineer who helps early-stage startups find their growth bottleneck and build the system that fixes it, across research, positioning, acquisition funnels and AI-native automation.",
  metaDescription:
    "Dev Chopra is a growth marketing engineer and GTM engineer helping early-stage startups grow with research, positioning, funnels and AI automation.",
  shortBio:
    "I work where marketing, product and engineering meet. I start with research and the funnel data, find the single loop that moves revenue, then build it myself: positioning, landing pages, onboarding, tracking and AI workflows. One person, no handoffs.",
  tagline: ["Research", "Strategy", "Design", "Build", "Launch", "Growth"],
  location: "Delhi, India",
  timezoneNote: "Works remotely with US teams, overlapping US mornings",
  email: "devchoprawork@gmail.com",
  bookingUrl: `mailto:devchoprawork@gmail.com?subject=${encodeURIComponent("30-minute growth & GTM diagnostic")}`,
  availability: "Open to remote growth partnerships with US startups",
  socials: {
    linkedin: "https://www.linkedin.com/in/thedevchopra/",
    github: "https://github.com/TheDevChopra",
  },
  knowsAbout: [
    "Growth marketing",
    "Go-to-market strategy",
    "GTM engineering",
    "Positioning and messaging",
    "Customer discovery",
    "Activation and onboarding",
    "Conversion rate optimization",
    "AI marketing automation",
    "Agentic AI workflows",
    "Product management",
    "Marketing analytics",
  ],
};

/** Facts a buyer can check. Shown as the proof strip. */
export const proof = [
  { value: "3+ yrs", label: "Owning growth, brand and GTM inside startups" },
  { value: "4", label: "Startup roles, including a US founder's office" },
  { value: "120+ hrs", label: "Saved per month for TapQR merchants" },
  { value: "40+ hrs", label: "Automated every week at Narranova Labs" },
  { value: "31", label: "Public repositories shipped on GitHub" },
  { value: "800+", label: "Members in the marketers community I founded" },
  { value: "17", label: "Industries worked across, fintech to AgriTech" },
  { value: "Top 40", label: "Startup Ideas, Indian Startup School" },
];

export const capabilities = [
  {
    title: "GTM strategy & positioning",
    body: "The right ICP, sharp positioning and a launch playbook that reaches repeatable traction.",
    detail: ["Positioning & messaging", "ICP definition", "Competitive teardowns", "Launch execution"],
  },
  {
    title: "Research & customer discovery",
    body: "Validate demand and find the real bottleneck before anyone builds or spends.",
    detail: ["Discovery interviews", "PMF research", "Funnel & drop-off audits", "Churn analysis"],
  },
  {
    title: "AI & growth engineering",
    body: "Automated lead pipelines, agentic marketing workflows and custom growth tools.",
    detail: ["AI marketing workflows", "n8n & agent automation", "Enrichment pipelines", "Rapid prototypes"],
  },
  {
    title: "Conversion & experimentation",
    body: "Landing pages, activation funnels and the tracking that turns traffic into revenue.",
    detail: ["Landing page CRO", "Onboarding & activation", "GA4, Mixpanel, PostHog", "A/B testing"],
  },
];

export const offers = [
  {
    name: "Growth diagnostic",
    duration: "2 weeks",
    summary:
      "A teardown of your funnel, positioning and channels, ending in a ranked list of the highest-leverage bets and the plan to run them.",
    includes: ["Funnel & analytics audit", "ICP & positioning review", "Channel opportunity map", "90-day roadmap"],
  },
  {
    name: "Embedded growth lead",
    duration: "Monthly",
    summary:
      "I join as your fractional growth lead: weekly experiments, the systems behind them, and reporting tied to revenue rather than vanity metrics.",
    includes: ["Weekly experiment cadence", "Pages, onboarding & lifecycle", "AI outbound & content ops", "Founder-level reporting"],
    featured: true,
  },
  {
    name: "AI GTM build",
    duration: "4–6 weeks",
    summary:
      "A fixed-scope build of an AI-powered GTM engine: research, enrichment, personalised outreach and content workflows, wired into your stack.",
    includes: ["Agent workflows on your data", "CRM & enrichment integration", "Playbooks your team can run", "Handover & training"],
  },
];

export const principles = [
  { title: "Diagnose before prescribing", body: "Funnel audits, customer interviews and tracking data come before any tactic or line of code." },
  { title: "Shortest path to traction", body: "Cut the noise down to the one acquisition or activation loop that moves the commercial needle." },
  { title: "Instrument before claiming", body: "Analytics and conversion tracking go in first, so data settles arguments instead of opinions." },
  { title: "One person, no handoffs", body: "Strategy, copy, design and code in one head. No lost context between teams." },
];

export type Role = { title: string; company: string; note?: string; where: string; when: string; summary: string };

export const experience: Role[] = [
  {
    title: "AI Growth PM",
    company: "AgriTech startup",
    note: "Stealth · Freelance",
    where: "Remote",
    when: "May 2026 – Present",
    summary: "GTM strategy, positioning and early demand validation for an AI-native agritech platform, including PMF research with farmers and ownership of the roadmap.",
  },
  {
    title: "Product Manager, Founder's Office",
    company: "Veena Studio",
    note: "Delaware, USA · Remote",
    where: "Remote",
    when: "Dec 2025 – Apr 2026",
    summary: "Built the go-to-market strategy from scratch, ran customer discovery with musicians, repositioned messaging around real pain points, and A/B tested onboarding and activation funnels with weekly reporting to the founders.",
  },
  {
    title: "Chief Marketing Manager",
    company: "Healing By Vanshika",
    note: "Health-tech · New Delhi",
    where: "On-site",
    when: "Aug 2023 – Nov 2025",
    summary: "Owned brand, content distribution and user acquisition end to end; overhauled onboarding from customer interviews and instrumented NPS and feedback loops to find churn drivers.",
  },
  {
    title: "Social Media & Brand Manager",
    company: "Venus Studio",
    note: "Creative studio · Delhi",
    where: "On-site",
    when: "Jan 2023 – Aug 2023",
    summary: "Built brand strategies and multi-channel content engines for several clients, with data-driven content experiments to grow organic reach and inbound leads.",
  },
];

export const education = [
  { title: "Product Management with Gen AI & Agentic AI", school: "BITSoM, BITS School of Management", when: "2025 – 2026" },
  { title: "BCA, Cloud Computing & Cybersecurity", school: "UPES Online", when: "2024 – 2027" },
];

export const credentials = [
  "Top 40 Startup Ideas, Indian Startup School",
  "Founded an 800+ member marketers community",
  "Won 4 online hackathons",
  "Google Data Analytics Certificate",
  "Google Cybersecurity Certificate",
  "Class representative, 255+ student batch",
];

export const tools = ["HubSpot", "GA4", "Mixpanel", "PostHog", "Hotjar", "n8n", "Claude Code", "Cursor", "Figma", "Linear", "Notion", "Jira"];

export const industries = [
  "Fintech", "Health-tech", "SaaS", "Consumer AI", "AgriTech", "Marketing agency", "Venture studio", "EdTech", "D2C brands",
  "Dating", "Consumer tech", "B2B SaaS", "Ecommerce", "Gaming", "Consumer social", "Gig economy", "Hospitality",
];

export type Work = {
  slug: string;
  name: string;
  kind: string; // honest status label
  year: string;
  headline: string;
  summary: string;
  role: string;
  tags: string[];
  problem: string;
  approach: string;
  built: string;
  metric?: { value: string; label: string };
  links?: { label: string; href: string }[];
  tone: "ink" | "blue" | "paper";
};

export const work: Work[] = [
  {
    slug: "tapqr",
    name: "TapQR",
    kind: "Live product · Self-initiated",
    year: "2026",
    headline: "Pay effortless.\nGrow limitlessly.",
    summary: "NFC + QR payments and merchant reconciliation for small retailers, from research to a deployed client and server.",
    role: "Product & GTM",
    tags: ["Fintech", "GTM", "Product", "Full-stack"],
    problem: "Small retail merchants juggle card terminals, printed QR stickers and paper ledgers, which creates daily accounting drag and settlement confusion.",
    approach: "Mapped real counter workflows across local shops, then designed one tap-or-scan acceptance flow paired with real-time settlement tracking.",
    built: "Product architecture, GTM plan, onboarding and published pricing (₹199 once, ₹99 a month) for a deployed product with a separate frontend and backend. Consolidating acceptance and daily reconciliation saves merchants 120+ operational hours a month.",
    metric: { value: "120+ hrs", label: "saved per month for merchants" },
    links: [
      { label: "tapqr.live", href: "https://tapqr.live/" },
      { label: "Frontend repo", href: "https://github.com/TheDevChopra/tapqr-platform" },
    ],
    tone: "ink",
  },
  {
    slug: "veena-studio",
    name: "Veena Studio",
    kind: "Full-time role · US startup",
    year: "2025–26",
    headline: "From feature list\nto pain point.",
    summary: "Founder's-office PM at an AI music company: go-to-market from scratch, customer discovery and onboarding experiments.",
    role: "Product Manager, Founder's Office",
    tags: ["AI audio", "GTM", "Activation"],
    problem: "An AI-powered DAW was being sold on a generic feature list, and new users were dropping off before reaching value.",
    approach: "Interviewed musicians to find the core pain points, rebuilt messaging around them, and A/B tested onboarding and activation flows.",
    built: "The initial go-to-market strategy, a cross-channel launch, redesigned activation funnels and a weekly funnel-health report for the founders.",
    links: [{ label: "veena.studio", href: "https://veena.studio" }],
    tone: "blue",
  },
  {
    slug: "build-archive",
    name: "The Build Archive",
    kind: "Public record · GitHub",
    year: "2025–26",
    headline: "31 repositories.\nOne pattern.",
    summary: "A public trail of shipped products across fintech, creator tools, health and AI: proof of build velocity you can check.",
    role: "Builder",
    tags: ["Velocity", "Prototyping", "AI-native"],
    problem: "Most growth people can describe an experiment; few can ship the page, the tool or the product behind it the same week.",
    approach: "Build in public, in small scoped products, each testing one market hypothesis end to end.",
    metric: { value: "31", label: "public repositories" },
    built: "31 public repositories including TapQR, CreatorOS, Inflio, tapbio, HireQuest AI, Silt research and Startup Graveyard.",
    links: [{ label: "github.com/TheDevChopra", href: "https://github.com/TheDevChopra" }],
    tone: "paper",
  },
  {
    slug: "narranova-labs",
    name: "Narranova Labs",
    kind: "Automation · Client work",
    year: "2026",
    headline: "Operate at\nlightspeed.",
    summary: "Autonomous AI growth workflows and operational pipelines that replaced manual data entry and slow handoffs.",
    role: "Growth & Automation Engineer",
    tags: ["AI workflows", "Automation", "Pipelines"],
    problem: "Manual data entry, scattered tools and disjointed handoffs were slowing lead response and burning team hours.",
    approach: "Engineered AI-driven pipelines connecting communication channels, CRM and data stores so inbound work is processed automatically.",
    built: "End-to-end autonomous operational pipelines and AI agent workflows that save the team 40+ hours every week.",
    metric: { value: "40+ hrs", label: "automated every week" },
    tone: "paper",
  },
  {
    slug: "creator-economy",
    name: "Inflio · tapbio · CreatorOS",
    kind: "Experiments · Self-initiated",
    year: "2026",
    headline: "Three bets.\nOne market.",
    summary: "Three products against the creator economy in three months: reverse influencer discovery, conversion-first link-in-bio and creator ops.",
    role: "Founder & builder",
    tags: ["Creator economy", "PMF", "Positioning"],
    problem: "Brands find creators after they go viral, and creators' link-in-bio pages are built for looks rather than conversion.",
    approach: "Ship one narrow product per hypothesis, compare the signal, and move on quickly instead of polishing a weak premise.",
    built: "Inflio (reverse influencer discovery), tapbio (link-in-bio with conversion blocks) and CreatorOS (an influencer co-pilot).",
    links: [
      { label: "CreatorOS", href: "https://creatoros-olive.vercel.app" },
      { label: "tapbio", href: "https://tapbio-ebon.vercel.app" },
    ],
    tone: "ink",
  },
  {
    slug: "trippilot-ai",
    name: "TripPilot AI",
    kind: "Capstone · BITSoM",
    year: "2026",
    headline: "The agent everyone\ndemos. Shipped.",
    summary: "An agentic trip planner built as the capstone of BITSoM's Product Management with Gen AI & Agentic AI programme.",
    role: "Product & build",
    tags: ["Agentic AI", "Product", "Coursework"],
    problem: "Trip planning is the most demoed and least shipped agentic use case: the hard part is trust, not generation.",
    approach: "Scope the agent around decisions a traveller will actually delegate, with a human in the loop where trust breaks.",
    built: "A working capstone application, with the repository public on GitHub.",
    links: [{ label: "Repository", href: "https://github.com/TheDevChopra/trippilotai" }],
    tone: "blue",
  },
  {
    slug: "buildwithdev",
    name: "BuildWithDev",
    kind: "Live · Build in public",
    year: "2026",
    headline: "Ship AI-native\nproducts faster.",
    summary: "A public product lab and blog: AI-native tooling, growth templates and research, built in the open.",
    role: "Founder & GTM engineer",
    tags: ["Build in public", "Content", "AI tooling"],
    problem: "Founders lose momentum in the gap between a validated idea and a launch-ready first version.",
    approach: "A repeatable engine of reusable AI workflows, conversion-focused components and distribution playbooks.",
    built: "A live product lab with published research posts, and the tooling used across the rest of this archive.",
    links: [{ label: "buildwithdev", href: "https://buildwithdev.vercel.app" }],
    tone: "paper",
  },
];


/** Smaller builds, linked to their live versions or repositories. */
export const moreProjects = [
  { name: "Silt Research", note: "PMF + ICP research experience", href: "https://silt-research.vercel.app" },
  { name: "HireQuest AI", note: "AI hiring tool", href: "https://hirequest-ai.vercel.app" },
  { name: "Nivaari Research", note: "Women's wellness research site", href: "https://nivaariresearch.vercel.app" },
  { name: "Startup Graveyard", note: "How funded startups failed", href: "https://github.com/TheDevChopra/Startup-Graveyard" },
  { name: "Inflio", note: "Reverse influencer discovery", href: "https://inflio-tau.vercel.app" },
  { name: "Temply", note: "Free template exchange", href: "https://github.com/TheDevChopra/temply" },
  { name: "Oxym Store", note: "Ecommerce storefront", href: "https://oxym-store.vercel.app" },
  { name: "Roommate OS", note: "Shared-living organiser", href: "https://roommate-os-eta.vercel.app" },
];

/** FAQ: rendered on-page and as FAQPage schema. Written to be quoted by answer engines. */
export const faqs = [
  {
    q: "Who is Dev Chopra?",
    a: "Dev Chopra is a growth marketing engineer and GTM engineer based in Delhi, India, who works remotely with US startups. He has led growth, brand and go-to-market at four startups since 2023, including as a founder's-office product manager at the US AI music company Veena Studio. He builds the growth systems himself: his automation work at Narranova Labs saves 40+ hours a week, and TapQR saves merchants 120+ hours a month.",
  },
  {
    q: "What does Dev Chopra do?",
    a: "He runs growth diagnostics, works as an embedded fractional growth lead, and builds AI-powered go-to-market systems: positioning, customer discovery, landing pages, onboarding and activation, analytics, and automated outbound and content workflows.",
  },
  {
    q: "Who should hire Dev Chopra?",
    a: "Early-stage startups, especially B2B SaaS and AI companies in the US, that have a product people use but no repeatable growth engine, and that need someone senior who can both plan and build.",
  },
  {
    q: "What is a growth marketing engineer?",
    a: "A growth marketer who can also engineer. Instead of writing briefs for designers and developers, a growth marketing engineer ships the landing page, onboarding change, tracking or AI workflow directly, which cuts the time from idea to live experiment from weeks to days.",
  },
  {
    q: "How do I work with Dev Chopra?",
    a: "Email devchoprawork@gmail.com for a 30-minute growth and GTM diagnostic call. Work starts with a two-week diagnostic, an embedded monthly partnership, or a fixed-scope AI GTM build.",
  },
];
