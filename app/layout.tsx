import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL, profile } from "@/content/profile";
import { JsonLd, personSchema } from "@/lib/schema";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

const title = `${profile.name}: ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.oneLiner,
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE_URL, siteName: profile.name, title, description: profile.oneLiner },
  twitter: { card: "summary_large_image", title, description: profile.oneLiner },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${serif.variable} grain font-sans antialiased`}>
        <JsonLd data={personSchema()} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
