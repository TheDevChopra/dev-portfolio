import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Dev Chopra | Zero → One Product Builder",
  description: "Product Manager, Designer, and Marketer for early-stage startups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} bg-black font-sans text-white antialiased selection:bg-accent-blue selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
