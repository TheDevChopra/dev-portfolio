import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL, profile } from "@/content/profile";
import { JsonLd, personSchema } from "@/lib/schema";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { analytics } from "@/content/analytics";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

const title = `${profile.name}: ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.metaDescription,
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/feed.xml", title: "Dev Chopra: library" }] } },
  openGraph: { type: "website", url: SITE_URL, siteName: profile.name, title, description: profile.metaDescription },
  twitter: { card: "summary_large_image", title, description: profile.metaDescription, creator: "@Dev_Chopra_12", site: "@Dev_Chopra_12" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: {
    ...(analytics.googleVerification ? { google: analytics.googleVerification } : {}),
    ...(analytics.bingVerification ? { other: { "msvalidate.01": analytics.bingVerification } } : {}),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable} ${serif.variable} font-sans antialiased`}>
        <JsonLd data={personSchema()} />
        <SmoothScroll />
        <ScrollProgress />
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
