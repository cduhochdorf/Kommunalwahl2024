/**
 * Injects Schema.org JSON-LD structured data for the site.
 *
 * @module
 */

import { EXTERNAL_LINKS, LOGO, SITE, SITE_URL, TITLE_IMAGE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Schema.org description of the site and the local association publishing it. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE.legalName,
      alternateName: SITE.shortName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${LOGO.src}`,
      image: `${SITE_URL}${TITLE_IMAGE.src}`,
      slogan: SITE.slogan,
      sameAs: EXTERNAL_LINKS.map((link) => link.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: `${SITE.shortName} - ${SITE.claim}`,
      description: SITE.description,
      url: `${SITE_URL}/`,
      inLanguage: "de-DE",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

/** Injects the Schema.org JSON-LD structured data (organization and website) for SEO. */
export default function JsonLd(): ReactElement {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />;
}
