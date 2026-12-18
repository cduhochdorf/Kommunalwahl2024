/**
 * Candidates page: every candidate with portrait, key facts and introduction.
 *
 * @module
 */

import { CONTENT_IMAGE_CLASS } from "@/components/content/content-blocks";
import ReadAloudButton from "@/components/read-aloud/read-aloud-button";
import { ReadAloudProvider } from "@/components/read-aloud/read-aloud-provider";
import SpokenText from "@/components/read-aloud/spoken-text";
import SiteImageView from "@/components/content/site-image-view";
import HashScroll from "@/components/util/hash-scroll";
import { CANDIDATES, type Candidate } from "@/lib/candidates";
import { buildPageMetadata } from "@/lib/metadata";
import { CANDIDATES_IMAGE } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Page-specific metadata for the candidates page. */
export const metadata = buildPageMetadata({
  title: "Kandidaten",
  description:
    "Die Kandidatinnen und Kandidaten der CDU Hochdorf für den Gemeinderat stellen sich vor: Kommunalwahl am 09. Juni 2024.",
  path: "/kandidaten/",
});

/** Renders the candidates page with a jump list and one card per candidate. */
export default function KandidatenPage(): ReactElement {
  return (
    <section className="py-16">
      <HashScroll />
      <div className="container-page max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">Kandidaten</h1>
        <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          Auf dieser Seite stellen sich unsere Kandidatinnen und Kandidaten für den Gemeinderat vor.
        </p>
        <SiteImageView image={CANDIDATES_IMAGE} priority className={CONTENT_IMAGE_CLASS} />

        <nav aria-label="Kandidatinnen und Kandidaten" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {CANDIDATES.map(({ id, name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-block rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:border-accent hover:text-neutral-900 dark:border-brand-600 dark:text-neutral-300 dark:hover:border-accent dark:hover:text-white"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-8">
          {CANDIDATES.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Renders one candidate: portrait and key facts on top, the introduction below. */
function CandidateCard({ candidate }: { candidate: Candidate }): ReactElement {
  const { id, name, facts, image, paragraphs } = candidate;
  // Read-aloud passages: the name first, then the facts, then the introduction
  const firstFact = 1;
  const firstParagraph = firstFact + facts.length;
  return (
    <article id={id} className="card scroll-mt-24 p-6 sm:p-8">
      <ReadAloudProvider texts={[name, ...facts, ...paragraphs]}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <SiteImageView
            image={image}
            className="h-auto w-40 shrink-0 rounded-2xl shadow ring-1 ring-neutral-200 dark:ring-brand-700"
          />
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
              <SpokenText index={0} />
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-700 marker:text-accent dark:text-neutral-300">
              {facts.map((fact, factIndex) => (
                <li key={fact}>
                  <SpokenText index={firstFact + factIndex} />
                </li>
              ))}
            </ul>
            <ReadAloudButton className="mt-4" />
          </div>
        </div>
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraph} className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
            <SpokenText index={firstParagraph + paragraphIndex} />
          </p>
        ))}
      </ReadAloudProvider>
    </article>
  );
}
