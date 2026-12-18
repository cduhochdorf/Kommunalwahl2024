/**
 * Hero section with the campaign photo, the greeting and the introduction.
 *
 * @module
 */

import SiteImageView from "@/components/content/site-image-view";
import { SITE, TITLE_IMAGE } from "@/lib/site-config";
import { CalendarDays, MapPin } from "lucide-react";
import { type ReactElement } from "react";

/** Hero section: the campaign photo just below the header, then badges, greeting and introduction. */
export default function Hero(): ReactElement {
  return (
    <section className="bg-gradient-to-b from-brand-50/80 to-white/30 dark:from-brand-800/80 dark:to-brand-900/40">
      <div className="container-page max-w-4xl pb-10 pt-3 md:pb-12">
        <SiteImageView
          image={TITLE_IMAGE}
          priority
          className="h-auto w-full rounded-3xl shadow-xl ring-1 ring-neutral-200 dark:ring-brand-700"
        />
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-turquoise-100 px-3 py-1 text-sm font-medium text-turquoise-800 dark:bg-turquoise-900/40 dark:text-turquoise-200">
            <CalendarDays size={14} aria-hidden="true" />
            Gemeinderatswahl am {SITE.electionDate}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            <MapPin size={14} aria-hidden="true" />
            {SITE.address.postalCode} {SITE.address.city}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl">
          Gemeinderatswahl 2024: Kandidaten und Wahlprogramm der {SITE.shortName}
        </h1>
        <p className="mt-8 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Liebe Bürgerinnen und Bürger von Hochdorf,
        </p>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          am {SITE.electionDate} stehen wichtige Wahlen an, bei denen Sie über die Aufstellung des Hochdorfer
          Gemeinderats für die nächsten 5 Jahre entscheiden.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          Auf unserem Wahlvorschlag finden Sie engagierte Personen, die mit Hochdorf eng verbunden sind und vielfältige
          Kenntnisse und Erfahrungen aus den unterschiedlichsten Bereichen mitbringen. Sie alle sind bereit, als
          Gemeinderäte Verantwortung zum Wohle unserer Gemeinde zu übernehmen und im Dialog mit den Bürgerinnen und
          Bürgern zu handeln.
        </p>
      </div>
    </section>
  );
}
