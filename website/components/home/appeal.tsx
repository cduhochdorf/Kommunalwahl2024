/**
 * Appeal section inviting visitors to meet the candidates and to vote.
 *
 * @module
 */

import Link from "next/link";
import { type ReactElement } from "react";

/** Shared Tailwind class string for the paragraphs of this section. */
const TEXT_CLASS = "text-lg leading-relaxed text-neutral-700 dark:text-neutral-300";

/** Renders the appeal to vote with links to the candidates and the program. */
export default function Appeal(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-3xl text-center">
        <p className={TEXT_CLASS}>
          Auf den folgenden Seiten können Sie sich über unsere Kandidaten für den Gemeinderat informieren.
        </p>
        <p className={`${TEXT_CLASS} mt-4`}>
          Wir bitten alle Bürgerinnen und Bürger, von ihrem Wahlrecht Gebrauch zu machen und uns ihre Stimmen zu geben.
          Die CDU wird auf verschiedenen Plattformen wie Facebook, Instagram und anderen Medien Informationen und
          Wahlaufrufe zur Verfügung stellen.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/kandidaten" className="btn-primary">
            Kandidatenvorstellung
          </Link>
          <Link href="/#programm" className="btn-secondary">
            Wahlprogramm
          </Link>
        </div>
      </div>
    </section>
  );
}
