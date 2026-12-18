/**
 * Builds the metadata of a page (title, description, canonical URL and the
 * preview shown when the page is shared), so every page describes itself and
 * not the home page.
 *
 * @module
 */

import type { Metadata } from "next";
import { SITE, TITLE_IMAGE } from "./site-config";

/** What a page says about itself. */
export interface PageMetadataOptions {
  /** Title of the page without the site name. */
  title: string;
  /** One or two sentences for search results and previews. */
  description: string;
  /** Path of the page with trailing slash, e.g. "/kandidaten/". */
  path: string;
  /** Keep the page out of search engines (legal pages). */
  noIndex?: boolean;
}

/** Title of the home page, also the fallback for pages without their own. */
export const DEFAULT_TITLE = `${SITE.shortName} - ${SITE.claim}`;

/** Open Graph data shared by all pages. */
export const OPEN_GRAPH_BASE = {
  type: "website" as const,
  locale: "de_DE",
  siteName: SITE.shortName,
  images: [{ url: TITLE_IMAGE.src, width: TITLE_IMAGE.width, height: TITLE_IMAGE.height, alt: TITLE_IMAGE.alt }],
};

/** Twitter card data shared by all pages. */
export const TWITTER_BASE = {
  card: "summary_large_image" as const,
  images: [TITLE_IMAGE.src],
};

/**
 * Builds the metadata of a page below the home page.
 *
 * @param options - what the page says about itself
 * @param options.title - title of the page without the site name
 * @param options.description - one or two sentences for search results and previews
 * @param options.path - path of the page with trailing slash
 * @param options.noIndex - keep the page out of search engines
 * @returns the metadata for Next.js; URLs are resolved against the site URL
 */
export function buildPageMetadata({ title, description, path, noIndex = false }: PageMetadataOptions): Metadata {
  const socialTitle = `${title} - ${SITE.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...OPEN_GRAPH_BASE, title: socialTitle, description, url: path },
    twitter: { ...TWITTER_BASE, title: socialTitle, description },
    robots: { index: !noIndex, follow: true },
  };
}
