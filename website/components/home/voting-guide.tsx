/**
 * Section explaining how to fill in the ballot paper correctly.
 *
 * @module
 */

import SiteImageView from "@/components/content/site-image-view";
import { VOTING_GUIDE_IMAGE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Renders the voting guide as heading with the info graphic. */
export default function VotingGuide(): ReactElement {
  return (
    <section id="richtig-waehlen" className="scroll-mt-24 bg-neutral-50/70 py-16 dark:bg-brand-800/70">
      <div className="container-page max-w-3xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          So wählen Sie richtig:
        </h2>
        {/* The graphic has a white background, so it sits on a white card in both themes */}
        <div className="card mt-10 bg-white p-4 dark:bg-white sm:p-8">
          <SiteImageView image={VOTING_GUIDE_IMAGE} className="mx-auto h-auto max-w-full" />
        </div>
      </div>
    </section>
  );
}
