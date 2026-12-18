/**
 * Brand of the site as shown in the header: party logo with name and claim.
 *
 * @module
 */

import SiteImageView from "@/components/content/site-image-view";
import { LOGO, SITE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Renders the party logo with the local association and the election beside it. */
export default function BrandLogo(): ReactElement {
  return (
    <span className="flex items-center gap-3">
      {/* The logo file has a white background, so it keeps a white box in dark mode */}
      <SiteImageView image={LOGO} priority className="h-12 w-auto rounded-md bg-white" />
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
          {SITE.address.postalCode} {SITE.address.city}
        </span>
        <span className="hidden text-xs text-neutral-500 dark:text-neutral-400 sm:block">{SITE.claim}</span>
      </span>
    </span>
  );
}
