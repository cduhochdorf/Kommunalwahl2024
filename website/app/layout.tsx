/**
 * Root layout defining global metadata, fonts and the theming providers.
 *
 * @module
 */

import SiteChrome from "@/components/layout/site-chrome";
import JsonLd from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { withBasePath } from "@/lib/base-path";
import { DEFAULT_TITLE, OPEN_GRAPH_BASE, TWITTER_BASE } from "@/lib/metadata";
import { SITE, SITE_URL } from "@/lib/site-config";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { type ReactElement } from "react";
import "./globals.css";

/** Inter web font loaded via next/font, applied to the document body. */
const inter = Inter({ subsets: ["latin"], display: "swap" });

/** Site-wide default metadata (title, description, SEO, Open Graph, icons). */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s - ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: [
    "CDU Hochdorf",
    "Kommunalwahl 2024",
    "Gemeinderatswahl Hochdorf",
    "Gemeinderat Hochdorf",
    "Wahlprogramm",
    "Kandidaten",
    "Landkreis Esslingen",
  ],
  authors: [{ name: SITE.legalName }],
  alternates: { canonical: "/" },
  openGraph: { ...OPEN_GRAPH_BASE, title: DEFAULT_TITLE, description: SITE.description, url: "/" },
  twitter: { ...TWITTER_BASE, title: DEFAULT_TITLE, description: SITE.description },
  robots: { index: true, follow: true },
  category: "politics",
  icons: {
    icon: [{ url: withBasePath("/img/favicon.png"), type: "image/png" }],
    apple: withBasePath("/img/favicon.png"),
  },
  other: {
    "geo.region": "DE-BW",
    "geo.placename": `${SITE.address.city}, Landkreis Esslingen`,
  },
};

/** Viewport configuration, including theme color per color scheme. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18232f" },
  ],
};

/**
 * Root layout wrapping every page: sets the html/body shell, provides the
 * theme context and site chrome, and injects the JSON-LD structured data.
 */
export default function RootLayout({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <html lang="de" className={inter.className} suppressHydrationWarning>
      <body className="bg-white text-neutral-900 dark:bg-brand-900 dark:text-neutral-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
        <JsonLd />
      </body>
    </html>
  );
}
