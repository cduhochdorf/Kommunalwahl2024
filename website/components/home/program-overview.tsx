/**
 * Table of contents of the site: candidates, all topics of the election
 * program and the downloads.
 *
 * @module
 */

import DownloadLinks from "@/components/content/download-links";
import { TOPICS } from "@/lib/program";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type ReactElement } from "react";

/** Entries of the overview: the candidates page followed by all topics. */
const ENTRIES = [
  { href: "/kandidaten", label: "Kandidatenvorstellung" },
  ...TOPICS.map(({ slug, label }) => ({ href: `/programm/${slug}`, label })),
];

/** Renders the overview as a grid of link cards with the downloads below. */
export default function ProgramOverview(): ReactElement {
  return (
    <section id="programm" className="scroll-mt-24 bg-neutral-50/70 py-16 dark:bg-brand-800/70">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          Inhalt
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {ENTRIES.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="card flex h-full items-center justify-between gap-4 p-5 font-semibold text-neutral-900 transition hover:border-accent hover:shadow-md dark:text-white dark:hover:border-accent"
              >
                {label}
                <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-accent" />
              </Link>
            </li>
          ))}
        </ul>
        <DownloadLinks className="mt-10 justify-center" />
      </div>
    </section>
  );
}
