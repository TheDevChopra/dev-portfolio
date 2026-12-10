import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";

// AI crawlers are explicitly welcome: being cited by answer engines is the point of AEO.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
