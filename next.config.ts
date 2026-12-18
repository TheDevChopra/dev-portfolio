import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Slugs of articles, which the previous site (TheDevChopra/portfolio) served under /blog/<slug>.
const articleSlugs = fs
  .readdirSync(path.join(process.cwd(), "content/library/articles"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => fs.readFileSync(path.join(process.cwd(), "content/library/articles", f), "utf8").match(/^slug:\s*["']?([^"'\n]+)/m)?.[1])
  .filter((s): s is string => Boolean(s));

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Tells agents where the plain-text summary lives.
  { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain"' },
];

// /bhavna is a separate private site (TheDevChopra/bhavna) on its own Vercel project.
// Set BHAVNA_ORIGIN to that project's URL, e.g. https://bhavna-xyz.vercel.app, to serve it here.
const bhavnaOrigin = process.env.BHAVNA_ORIGIN?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    if (!bhavnaOrigin) return [];
    return [
      { source: "/bhavna", destination: `${bhavnaOrigin}/bhavna` },
      { source: "/bhavna/:path*", destination: `${bhavnaOrigin}/bhavna/:path*` },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/writing/:slug", destination: "/blog/:slug", permanent: true },
      ...articleSlugs.map((s) => ({ source: `/blog/${s}`, destination: `/articles/${s}`, permanent: true })),
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/about#contact", permanent: true },
      { source: "/resume", destination: "/about#experience", permanent: true },
      { source: "/gallery", destination: "/#work", permanent: true },
      // The previous site's project pages, superseded by the case studies.
      { source: "/projects/tapqr", destination: "/case-studies/tapqr", permanent: true },
      { source: "/projects/buildwithdev", destination: "/case-studies/buildwithdev", permanent: true },
      { source: "/projects/smart-home", destination: "/case-studies/hublix", permanent: true },
      { source: "/projects/cafe-brand", destination: "/case-studies/cafe-ordering", permanent: true },
      { source: "/projects/daw-elements", destination: "/case-studies/veena-studio", permanent: true },
      { source: "/projects", destination: "/case-studies", permanent: true },
      { source: "/projects/:slug", destination: "/case-studies", permanent: true },
    ];
  },
};

export default nextConfig;
