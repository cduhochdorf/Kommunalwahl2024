/**
 * Privacy policy (Datenschutzerklärung) page.
 *
 * @module
 */

import { buildPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { type ReactElement } from "react";

/** Page-specific metadata for the privacy policy page (noindex). */
export const metadata = buildPageMetadata({
  title: "Datenschutzerklärung",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf dieser Webseite.",
  path: "/datenschutz/",
  noIndex: true,
});

/** Shared Tailwind class string for the inline links on this page. */
const linkClass = "link-text inline-block break-all py-1";
/** Shared Tailwind class string for body paragraphs. */
const textClass = "mt-4 text-neutral-700 dark:text-neutral-300";

/** Renders the privacy policy (Datenschutzerklärung) page. */
export default function DatenschutzPage(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          Datenschutzerklärung
        </h1>
        <p className={textClass}>
          Diese Webseite wird bei &quot;GitHub Pages&quot; gehostet.
          <br />
          Dienstanbieter ist das amerikanische Unternehmen GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA
          94107, USA.
        </p>
        <p className={textClass}>
          Mehr über die Daten, die durch die Verwendung von GitHub verarbeitet werden, erfahren Sie in der Privacy
          Policy auf{" "}
          <a
            href="https://docs.github.com/de/site-policy/privacy-policies"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            https://docs.github.com/de/site-policy/privacy-policies
          </a>
          .
        </p>
        <p className={textClass}>
          Die gewählte Darstellung (hell oder dunkel) wird nur lokal in Ihrem Browser (localStorage) gespeichert und
          nicht übertragen. Die Vorlesefunktion nutzt die Sprachausgabe Ihres Browsers und bevorzugt eine auf Ihrem
          Gerät installierte Stimme. Diese Webseite setzt keine Cookies und verwendet keine Reichweitenmessung.
        </p>
        <p className={textClass}>
          Das Impressum finden Sie{" "}
          <Link href="/impressum" className={linkClass}>
            hier
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
