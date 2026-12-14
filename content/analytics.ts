/**
 * Analytics and search-engine IDs. None of these are secrets: they all end up in the page's HTML.
 * Set them as Vercel environment variables (preferred), or paste the value into the fallback here.
 *
 * - Microsoft Clarity: clarity.microsoft.com → New project → Settings → Overview → Project ID
 * - Google Analytics 4: analytics.google.com → Admin → Data streams → Measurement ID (G-XXXXXXX)
 * - Google Search Console: "HTML tag" verification → the content="..." value
 * - Bing Webmaster Tools: "Meta tag" verification (msvalidate.01) → the content="..." value
 * - Vercel Web Analytics and Speed Insights need no ID: switch them on in the Vercel project's Analytics tab.
 */
export const analytics = {
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "zsvvyyldkg",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "G-X8KS0H7690",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  bingVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
  /** IndexNow key (public by design): the file public/<key>.txt proves ownership to Bing, Yandex, Seznam, Naver. */
  indexNowKey: "c37402a4cb85443c9fc51d1c24a2661d",
};
