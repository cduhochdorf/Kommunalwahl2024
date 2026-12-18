/**
 * Legal notice (Impressum) page.
 *
 * @module
 */

import { buildPageMetadata } from "@/lib/metadata";
import { EXTERNAL_LINKS, SITE } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Page-specific metadata for the legal notice page (noindex). */
export const metadata = buildPageMetadata({
  title: "Impressum",
  description: "Anbieterkennzeichnung des CDU-Gemeindeverbands Hochdorf.",
  path: "/impressum/",
  noIndex: true,
});

/** Shared Tailwind class string for the inline links on this page. */
const linkClass = "link-text inline-block break-all py-1";
/** Tailwind class string for links to other websites: classic blue and underlined, so they read as clickable. */
const externalLinkClass =
  "inline-block py-1 text-blue-700 underline underline-offset-4 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300";
/** Shared Tailwind class string for section headings. */
const headingClass = "mt-10 text-2xl font-semibold text-neutral-900 dark:text-white";
/** Shared Tailwind class string for body paragraphs. */
const textClass = "mt-4 text-neutral-700 dark:text-neutral-300";

/** Renders the legal notice (Impressum) page. */
export default function ImpressumPage(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">Impressum</h1>

        <h2 className={headingClass}>Anbieter im Sinne des § 5 DDG</h2>
        <p className={textClass}>
          Herr {SITE.owner}
          <br />
          {SITE.address.street}
          <br />
          {SITE.address.postalCode} {SITE.address.city}
          <br />
          {SITE.address.countryName}
        </p>
        <p className={textClass}>
          <strong>Kontakt:</strong>
          <br />
          Telefon:{" "}
          <a href={SITE.phoneHref} className={linkClass}>
            {SITE.phone}
          </a>
          {EXTERNAL_LINKS.map(({ label, href }) => (
            <span key={href}>
              <br />
              <a href={href} target="_blank" rel="noopener noreferrer" className={externalLinkClass}>
                {label}
              </a>
            </span>
          ))}
        </p>
        <p className={textClass}>
          Bei dem Inhalt unserer Internetseiten handelt es sich um urheberrechtlich geschützte Werke. Der{" "}
          {SITE.legalName} gestattet die Übernahme von Texten in Datenbestände, die ausschließlich für den privaten
          Gebrauch eines Nutzers bestimmt sind. Die Übernahme und Nutzung der Daten zu anderen Zwecken bedarf der
          schriftlichen Zustimmung.
        </p>
        <p className={textClass}>
          Haftungshinweis: Im Rahmen unseres Dienstes werden auch Links zu Internetinhalten anderer Anbieter
          bereitgestellt. Auf den Inhalt dieser Seiten haben wir keinen Einfluss; für den Inhalt ist ausschließlich der
          Betreiber der anderen Website verantwortlich. Trotz der Überprüfung der Inhalte im gesetzlich gebotenen Rahmen
          müssen wir daher jede Verantwortung für den Inhalt dieser Links bzw. der verlinkten Seite ablehnen.
        </p>

        <h2 className={headingClass}>Datenschutz</h2>
        <p className={textClass}>
          Informationen zur Verarbeitung personenbezogener Daten finden Sie in der{" "}
          <Link href="/datenschutz" className={linkClass}>
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
