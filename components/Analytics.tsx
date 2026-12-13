"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { analytics } from "@/content/analytics";
import { track } from "@/lib/track";

/**
 * Loads Microsoft Clarity, GA4 and Vercel Web Analytics + Speed Insights, and records the
 * events that matter for growth: contact clicks, outbound profile clicks, and reading depth.
 * Third-party scripts load after the page is interactive so they don't cost Core Web Vitals.
 */
export function Analytics() {
  const { clarityId, ga4Id } = analytics;
  const pathname = usePathname();

  // Conversion and outbound clicks, tracked by delegation so no component needs wiring.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const label = (a.textContent || "").trim().slice(0, 60);
      if (href.startsWith("mailto:")) track("contact_click", { label, page: location.pathname });
      else if (/^https?:\/\//.test(href) && !href.includes(location.host)) {
        const host = new URL(href).hostname.replace(/^www\./, "");
        track(/linkedin|github|x\.com|twitter/.test(host) ? "profile_click" : "outbound_click", { host, page: location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Reading depth on library pages: 50% and 90% scrolled.
  useEffect(() => {
    if (!/^\/(research|articles|case-studies|blog)\//.test(pathname)) return;
    const hit = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      const pct = (scrollY / max) * 100;
      for (const mark of [50, 90]) {
        if (pct >= mark && !hit.has(mark)) { hit.add(mark); track("read_depth", { depth: mark, page: pathname }); }
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <>
      <VercelAnalytics />
      <SpeedInsights />
      {clarityId && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`}
        </Script>
      )}
      {ga4Id && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)});`}
          </Script>
        </>
      )}
    </>
  );
}
