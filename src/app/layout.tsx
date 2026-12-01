import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/siteUrl";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NeuralField } from "@/components/NeuralField";
import { ScrollProgress } from "@/components/ScrollProgress";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const title = `${site.name} | AI/ML, Computer Vision and Data`;
const description = site.hero.intro;
const ogExists = existsSync(join(process.cwd(), "public", "og.png"));
const ogImage = `${SITE_URL}/og.png`;
const shareImage = SITE_URL !== "" && ogExists;

export const metadata: Metadata = {
  title,
  description,
  icons: {
    icon: "/favicon.svg",
  },
  ...(SITE_URL
    ? {
        metadataBase: new URL(SITE_URL),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    ...(shareImage
      ? {
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: `Portfolio of ${site.name}`,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(shareImage ? { images: [ogImage] } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <NeuralField />
        <ScrollProgress />
        <SmoothScroll />
        <a className="skipLink" href="#content">
          Skip to content
        </a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
