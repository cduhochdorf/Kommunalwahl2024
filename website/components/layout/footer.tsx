/**
 * Site footer with brand info, contact details, links and copyright.
 *
 * @module
 */

import { EXTERNAL_LINKS, SITE } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Shared Tailwind class string for the footer column headings. */
const headingClass = "font-semibold text-neutral-900 dark:text-white";
/** Shared Tailwind class string for the footer links. */
const linkClass = "link-text inline-block py-1";

/** Legal pages linked in the footer. */
const pageLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

/** Site footer with name and slogan, contact details, legal links and the copyright line. */
export default function Footer(): ReactElement {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-brand-700 dark:bg-brand-800">
      <div className="container-page py-10 text-sm text-neutral-600 dark:text-neutral-400">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className={headingClass}>{SITE.legalName}</p>
            <p className="mt-2">{SITE.slogan}</p>
            <ul className="mt-2 space-y-1">
              {EXTERNAL_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headingClass}>Kontakt</p>
            <p className="mt-2">{SITE.owner}</p>
            <p>{SITE.address.street}</p>
            <p>
              {SITE.address.postalCode} {SITE.address.city}
            </p>
            <p className="mt-2">
              Tel.{" "}
              <a href={SITE.phoneHref} className={linkClass}>
                {SITE.phone}
              </a>
            </p>
          </div>
          <div>
            <p className={headingClass}>Rechtliches</p>
            <ul className="mt-2 space-y-1">
              {pageLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t-2 border-accent">
        <div className="container-page py-6 text-xs text-neutral-500">
          © {new Date().getFullYear()} {SITE.legalName}
        </div>
      </div>
    </footer>
  );
}
