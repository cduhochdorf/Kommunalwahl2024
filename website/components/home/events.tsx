/**
 * Section listing the dates for talking to the candidates, with the election appeal.
 *
 * @module
 */

import { CONTENT_IMAGE_CLASS } from "@/components/content/content-blocks";
import SiteImageView from "@/components/content/site-image-view";
import { ELECTION_APPEAL_IMAGE, EVENTS } from "@/lib/site-config";
import { CalendarDays } from "lucide-react";
import { type ReactElement } from "react";

/** Renders the event dates and the election appeal graphic. */
export default function Events(): ReactElement {
  return (
    <section id="termine" className="scroll-mt-24 py-16">
      <div className="container-page max-w-3xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          Hier können Sie mit uns Ihre Anliegen diskutieren:
        </h2>
        <ul className="mt-10 space-y-4">
          {EVENTS.map((event) => (
            <li key={event} className="card flex items-center gap-4 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                <CalendarDays size={20} aria-hidden="true" />
              </span>
              <span className="text-lg text-neutral-700 dark:text-neutral-300">{event}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-lg text-neutral-700 dark:text-neutral-300">
          Aktuelle Infos und Termine finden Sie auf unserer Website.
        </p>
        <SiteImageView image={ELECTION_APPEAL_IMAGE} className={CONTENT_IMAGE_CLASS} />
      </div>
    </section>
  );
}
