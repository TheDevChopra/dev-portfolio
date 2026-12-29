import type { Compare } from "@/components/BeforeAfter";

/**
 * SINGLE SOURCE OF TRUTH for the site, SEO metadata, JSON-LD and llms.txt.
 * Facts come from Dev's LinkedIn profile (exported Dec 2026), his résumé repo (TheDevChopra/portfolio) and public GitHub.
 * Rules: no pricing, no service menus. No metric appears unless Dev can show it to a buyer.
 * The site pitches Dev Chopra as a product: one person, the whole growth function.
 */

/** Canonical origin. On Vercel this follows the project's production domain automatically. */
/** Last real change to the profile facts (About, work pages). Update it when they change. */
export const PROFILE_UPDATED = "2026-12-29";

/** One line that separates this Dev Chopra from others with the same name (film character, actors). */
export const DISAMBIGUATION = "Growth and GTM engineer from Delhi, India; Head of Growth at Veena. Not the Dev Chopra character in the 2000 film Dhadkan.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://devchopra.life")
).replace(/\/$/, "");

export const profile = {
  name: "Dev Chopra",
  role: "Head of Growth & GTM Engineer",
  roleLong: "Head of Growth · GTM Engineer · AI-native product builder",
  oneLiner:
    "Dev Chopra is a growth and go-to-market operator who works across product, marketing, design and AI. He is Head of Growth at Veena, a US AI music company, and has driven growth for US and Indian startups since 2022.",
  metaDescription:
    "Dev Chopra is Head of Growth at Veena and a GTM engineer: product, marketing, design and AI in one person, available to any team that needs to grow.",
  shortBio:
    "I don't wait for perfect ideas. I build. I take messy, unclear ideas and turn them into something people can actually use, then get it in front of the right people. Product, growth, design and AI, end to end.",
  tagline: ["Research", "Strategy", "Design", "Build", "Launch", "Growth"],
  location: "Delhi, India",
  timezoneNote: "Works remotely with US teams, overlapping US mornings",
  email: "devchoprawork@gmail.com",
  bookingUrl: `mailto:devchoprawork@gmail.com?subject=${encodeURIComponent("Getting Dev on the team")}`,
  availability: "Available now, remote, worldwide",
  socials: {
    linkedin: "https://www.linkedin.com/in/thedevchopra/",
    github: "https://github.com/TheDevChopra",
    x: "https://x.com/Dev_Chopra_12",
  },
  knowsAbout: [
    "Growth marketing",
    "Go-to-market strategy",
    "GTM engineering",
    "Product management",
    "Product-market fit research",
    "Positioning and messaging",
    "Social media marketing",
    "Brand strategy",
    "UX design",
    "AI marketing automation",
    "Agentic AI workflows",
  ],
};

/** The product pitch. Dev Chopra, presented like a product launch. */
export const pitch = {
  eyebrow: "Introducing",
  headline: "Dev Chopra.",
  subhead: "The whole growth team, in one person.",
  intro:
    "Most teams hire a marketer, a PM, a designer and a developer, then lose weeks in the handoffs between them. Dev Chopra ships as one unit: he researches the market, finds the position, designs the flow, builds it and takes it to users. Available to any founder or team that needs to grow.",
  statement:
    "Simple in theory. Hard in practice. Take a messy, unclear idea and turn it into something people actually use, then make sure they find it.",
};

/** What the product does. Written as abilities, not a service menu. */
export const features = [
  {
    name: "Finds the real problem",
    body: "Starts with users, not tactics. PMF research on Product Hunt and Reddit, customer interviews and funnel data, until the actual bottleneck is obvious.",
    proof: "125+ signups from PMF research for an AI dating product",
  },
  {
    name: "Tells a sharper story",
    body: "Positioning, ICP and messaging rebuilt around real pain points, then carried through brand, content and social.",
    proof: "Social strategy for 6 brands at once at Brandmeld",
  },
  {
    name: "Builds what it needs",
    body: "Designs the flow and ships it: websites, onboarding, product improvements, automations and AI workflows. No brief, no handoff, no waiting.",
    proof: "31 public repositories · 30+ AI product sprint",
  },
  {
    name: "Runs the growth engine",
    body: "Works directly with founders on day-to-day growth and operations, across product, tech, AI, sales and marketing teams.",
    proof: "Helped a US startup grow 10% month over month",
  },
];

/** Tech specs. Every line is checkable. */
export const specs: { group: string; rows: [string, string][] }[] = [
  {
    group: "Performance",
    rows: [
      ["Growth rate", "10% month over month, as GTM consultant to a San Francisco startup"],
      ["Demand validation", "125+ signups from PMF research for an AI dating product"],
      ["Automation output", "40+ hours a week automated at Narranova Labs"],
      ["Shipped product", "TapQR, a live NFC and QR payments product, built solo end to end"],
    ],
  },
  {
    group: "Experience",
    rows: [
      ["In market since", "June 2022 · 4+ years"],
      ["Companies", "6, three of them in the US"],
      ["US companies", "Veena (Delaware) · Stealth startup (San Francisco) · Jam Studio (Washington)"],
      ["Clients run at once", "6 brands at Brandmeld"],
      ["Industries", "17, from fintech and health-tech to AI audio, dating and AgriTech"],
    ],
  },
  {
    group: "Build",
    rows: [
      ["Public repositories", "31 on GitHub"],
      ["Current sprint", "30+ AI products, shipped fast to learn what works"],
      ["Stack", "Claude Code, Cursor, n8n, Figma, HubSpot, GA4, Mixpanel, PostHog, Hotjar, Linear, Notion, Jira"],
    ],
  },
  {
    group: "Training",
    rows: [
      ["BITSoM", "Product Management with Gen AI & Agentic AI · 2025–26"],
      ["UPES", "Bachelor's, Computer Programming · 2024–27"],
      ["Google", "UX Design · Data Analytics · Cybersecurity foundations"],
    ],
  },
  {
    group: "Recognition",
    rows: [
      ["Indian Startup School", "Top 40 startup ideas"],
      ["Community", "Founded an 800+ member marketers community"],
      ["Hackathons", "4 won online"],
    ],
  },
  {
    group: "Compatibility",
    rows: [
      ["Works with", "Pre-seed to growth-stage startups, founders, product and marketing teams"],
      ["Time zones", "Based in Delhi, overlapping US mornings"],
      ["Mode", "Remote, worldwide"],
    ],
  },
];

/** Headline numbers for the proof band. */
export const proof = [
  { value: "10%", label: "Month-over-month growth, US startup" },
  { value: "125+", label: "Signups from PMF research" },
  { value: "4+ yrs", label: "In growth, since 2022" },
  { value: "6", label: "Companies, 3 of them in the US" },
  { value: "6", label: "Brands run at once at Brandmeld" },
  { value: "31", label: "Public repositories shipped" },
  { value: "800+", label: "Marketers in his community" },
  { value: "Top 40", label: "Indian Startup School" },
];

/** Who it is for. "Available for everyone." */
export const audiences = [
  { who: "Founders", why: "who need growth before they can afford a growth team." },
  { who: "Startups", why: "with a product people use but no repeatable way to get more of them." },
  { who: "Product teams", why: "that ship features but can't make them land." },
  { who: "Marketing teams", why: "that have ideas but no one to build them." },
];

export type Role = { title: string; company: string; note?: string; where: string; when: string; summary: string; current?: boolean };

/** Release notes: career, newest first. From LinkedIn. */
export const experience: Role[] = [
  {
    title: "Head of Growth",
    company: "Veena",
    note: "AI music · United States",
    where: "Remote",
    when: "Nov 2026 – Present",
    summary: "Leads growth for Veena, \"your personal music producer\", an AI music company in the US.",
    current: true,
  },
  {
    title: "GTM Consultant",
    company: "Stealth startup",
    note: "San Francisco Bay Area",
    where: "Remote",
    when: "May 2026 – Nov 2026",
    summary: "Worked directly with the founder on day-to-day operations, growth and strategy, managing teams across product, tech, AI, sales and marketing, and helped the company grow 10% month over month. Earlier, on an AI dating product built against swipe culture, ran PMF research on Product Hunt and Reddit that brought 125+ signups.",
  },
  {
    title: "Founder's Office, Product Management",
    company: "Veena",
    note: "Delaware, United States",
    where: "Remote",
    when: "Dec 2025 – Apr 2026",
    summary: "Built the complete social media marketing strategy, helped design the product's UI and UX, made significant product improvements, started a new product from scratch, and led PMF research and ICP creation.",
  },
  {
    title: "Social Media Marketing Manager",
    company: "Brandmeld",
    note: "Kolkata, India",
    where: "Remote",
    when: "Jan 2024 – Feb 2026",
    summary: "Ran social media strategy and execution for 6 clients across industries: content calendars, reels, performance reports and creative briefs, and the link between design, copy and client teams. Drove follower growth, engagement and campaign results for each brand.",
  },
  {
    title: "Chief Marketing Manager",
    company: "Healing By Vanshika",
    note: "Health · New Delhi",
    where: "On-site",
    when: "Oct 2022 – Nov 2025",
    summary: "Built the entire online presence from scratch, including website, brand identity and tone of voice, then ran client acquisition campaigns, nutrition content, community, conversion tracking, eBooks and influencer collaborations.",
  },
  {
    title: "Social Media & Brand Manager",
    company: "Venus Studio",
    note: "Creative studio · Delhi",
    where: "On-site",
    when: "Jul 2023 – Feb 2024",
    summary: "Built and ran the studio's website, set brand strategy and visual direction, led the editorial and creative team on mood boards and shot plans, and worked on large-scale event shoots and influencer campaigns.",
  },
  {
    title: "Content Intern",
    company: "Jam Studio",
    note: "Washington, United States",
    where: "Remote",
    when: "Jun 2022 – Jun 2023",
    summary: "Digital storytelling and content repurposing for a US music and content studio.",
  },
];

export const education = [
  { title: "Product Management with Gen AI & Agentic AI", school: "BITSoM, BITS School of Management", when: "2025 – 2026" },
  { title: "Bachelor's, Computer Programming", school: "UPES", when: "2024 – 2027" },
];

export const credentials = [
  "Top 40 Startup Ideas, Indian Startup School",
  "Founded an 800+ member marketers community",
  "Won 4 online hackathons",
  "Google Foundations of UX Design",
  "Google Data Analytics: Foundations",
  "Google Foundations of Cybersecurity",
];

export const tools = ["Claude Code", "Cursor", "n8n", "Figma", "HubSpot", "GA4", "Mixpanel", "PostHog", "Hotjar", "Linear", "Notion", "Jira"];

export const industries = [
  "AI audio", "Dating", "Fintech", "Health-tech", "SaaS", "Consumer AI", "AgriTech", "Marketing agency", "Venture studio",
  "EdTech", "D2C brands", "Consumer tech", "B2B SaaS", "Ecommerce", "Gaming", "Consumer social", "Hospitality",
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
  compare?: Compare[];
  film?: { src: string; poster: string; title: string; note: string };
  system?: { title: string; intro: string; parts: { name: string; what: string }[] };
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
    built: "Product architecture, GTM plan and onboarding for a deployed product with a separate frontend and backend. One flow for accepting payments and reconciling the day, designed to remove manual bookkeeping.",
    metric: { value: "Live", label: "deployed web product, solo build" },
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
    year: "2025 – now",
    headline: "New brand.\nNew growth engine.",
    summary: "Head of Growth at Veena, an AI music studio in the browser: a rebrand, a team of AI agents that runs search and content, and tests that show whether marketing works.",
    role: "Head of Growth (Nov 2026 – now) · Product Manager, Founder's Office (Dec 2025 – Apr 2026)",
    tags: ["AI audio", "Rebrand", "AI agents", "SEO and AI search", "Lifecycle"],
    problem: "Veena looked like every other dark audio tool and was sold on a list of features. New users dropped off before they finished anything, and a small team had more search, content and email work than people to do it.",
    approach: "Interviewed musicians and rebuilt the message around what they struggle with. Then gave the brand its own look, and turned repeat growth work into AI agents with written rules, checks and a person approving the calls that matter.",
    built: "A new homepage and product look, a new logo animation, search and content agents, a weekly newsletter format that hasn't launched yet, email tests with a comparison group, and small ad tests with written stop rules.",
    metric: { value: "98%", label: "of search pages indexed by Google" },
    compare: [
      {
        title: "Homepage",
        note: "The same promise, \"Meet your personal music producer\", moved from a black product page to an illustrated world with a musician at the centre.",
        before: "/work/veena-studio/homepage-before.webp", after: "/work/veena-studio/homepage-after.webp",
        beforeLabel: "late September 2026", afterLabel: "29 December 2026",
      },
      {
        title: "Studio",
        note: "Stronger track colours, an icon for each instrument, and CoProducer in its own panel so it no longer covers the music.",
        before: "/work/veena-studio/arrangement-before.webp", after: "/work/veena-studio/arrangement-after.webp",
        beforeLabel: "1 October 2026", afterLabel: "29 December 2026",
      },
      {
        title: "Beat maker",
        note: "The editor lines up with the timeline, and Beat Maker and FX Chain now sit together at the top.",
        before: "/work/veena-studio/beat-maker-before.webp", after: "/work/veena-studio/beat-maker-after.webp",
        beforeLabel: "1 October 2026", afterLabel: "29 December 2026",
      },
      {
        title: "Instruments and effects",
        note: "One photo of a drum kit became a chain you can read from left to right: notes, instrument, output.",
        before: "/work/veena-studio/fx-chain-before.webp", after: "/work/veena-studio/fx-chain-after.webp",
        beforeLabel: "1 October 2026", afterLabel: "29 December 2026",
      },
      {
        title: "Mix and master",
        note: "The first step used to ask people to name every part. Now the parts arrive already named.",
        before: "/work/veena-studio/mix-master-before.webp", after: "/work/veena-studio/mix-master-after.webp",
        beforeLabel: "1 October 2026", afterLabel: "29 December 2026",
      },
    ],
    film: {
      src: "/work/veena-studio/end-screen.mp4", poster: "/work/veena-studio/end-screen.webp",
      title: "The new logo animation", note: "Coloured strings bend into a ring, and the Veena mark is drawn inside it. Seven seconds, with sound.",
    },
    system: {
      title: "The growth engine",
      intro: "Each agent has a written charter, instructions, a schedule and a handoff note, so the next run knows what the last one did.",
      parts: [
        { name: "Head of SEO", what: "Checks indexing and signups every day, watches trends and rivals, writes one brief per page and decides what is worth doing." },
        { name: "Articles", what: "Writes and builds the pages. Each needs a direct answer, FAQs and real facts, and must pass automated checks before it is merged." },
        { name: "Listings", what: "Gets Veena onto the directories and lists that search engines and AI assistants read." },
        { name: "AI answer checks", what: "Asks ChatGPT, Claude, Gemini and Perplexity the same questions every month, then works out why any answer leaves Veena out." },
        { name: "Emails", what: "Bring new users back to a song they started. Some people get no email, so the team can see whether the emails help." },
        { name: "People", what: "Approve homepage changes, pricing, new spend and trend posts. Agents can't invent facts, prices or quotes." },
      ],
    },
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
    a: "Dev Chopra is a growth and go-to-market operator based in Delhi, India, who works across product, marketing, design and AI. He is Head of Growth at Veena, a US AI music company, and before that was a GTM consultant to a San Francisco startup, where he helped the company grow 10% month over month. He has worked in growth since 2022.",
  },
  {
    q: "What does Dev Chopra do?",
    a: "He takes unclear ideas and turns them into products people use, then gets them in front of the right people: PMF research, positioning, social and content, UX, onboarding, product improvements, automation and AI workflows. He works end to end, so there are no handoffs between strategy and execution.",
  },
  {
    q: "What results has Dev Chopra delivered?",
    a: "10% month-over-month growth as GTM consultant to a San Francisco startup; 125+ signups from PMF research for an AI dating product; social media for 6 brands at once at Brandmeld; and 40+ hours a week of work automated at Narranova Labs. He built and shipped TapQR, a live payments product, on his own, and has 31 public repositories.",
  },
  {
    q: "Who is Dev Chopra for?",
    a: "Anyone who needs to grow: founders without a growth team, startups with a product but no repeatable acquisition, product teams whose launches don't land, and marketing teams that need someone who can build. He works remotely, worldwide, overlapping US mornings.",
  },
  {
    q: "Is Dev Chopra a growth marketer in Delhi?",
    a: "Yes. Dev Chopra is a growth marketer and GTM engineer based in Delhi, India. He has worked with six companies since 2022, three of them in the US, and works remotely with teams in India, the US and elsewhere, overlapping US mornings.",
  },
  {
    q: "Does Dev Chopra work with US startups?",
    a: "Yes. He is Head of Growth at Veena, a US AI music company, and was previously GTM consultant to a San Francisco startup, where the company grew 10% month over month. Three of the six companies he has worked with are in the US.",
  },
  {
    q: "What is a growth and GTM engineer?",
    a: "A growth and GTM engineer finds what limits a company's growth and then builds the fix: research and positioning, landing pages and onboarding, tracking, outbound systems, automation and AI agents. It combines the work of a growth marketer, a GTM (go-to-market) engineer and a product builder in one person.",
  },
  {
    q: "Is Dev Chopra available for hire?",
    a: "He is open to growth, GTM and AI projects with founders and teams. The best way to start is an email to devchoprawork@gmail.com with your product, your current numbers and the one metric you want to move.",
  },
  {
    q: "How do I contact Dev Chopra?",
    a: "Email devchoprawork@gmail.com or message him on LinkedIn at linkedin.com/in/thedevchopra.",
  },
  {
    q: "Which Dev Chopra is this?",
    a: "This is Dev Chopra the growth and go-to-market engineer from Delhi, India: Head of Growth at Veena, a US AI music company, and the author of devchopra.life. He is not the fictional character Dev Chopra played by Suniel Shetty in the 2000 Hindi film Dhadkan, not the actors of the same name listed on IMDb, and not a wellness author or speaker. His profiles are linkedin.com/in/thedevchopra, github.com/TheDevChopra and x.com/Dev_Chopra_12.",
  },
];
