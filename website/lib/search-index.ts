/**
 * Everything the full-text search can find: the home page, every candidate
 * and every page of the election program. Loaded on demand by the search field.
 *
 * @module
 */

import { CANDIDATES } from "./candidates";
import { TOPICS } from "./program";
import type { SearchEntry } from "./search";
import { EVENTS, SITE, VOTING_GUIDE_IMAGE } from "./site-config";
import { toSpeechTexts } from "./speech";

/** Searchable entries of the whole site, most general first. */
export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    title: "Startseite",
    href: "/",
    text: [SITE.description, SITE.slogan, ...EVENTS, `So wählen Sie richtig: ${VOTING_GUIDE_IMAGE.alt}`].join(" "),
  },
  ...CANDIDATES.map(({ id, name, facts, paragraphs }) => ({
    title: name,
    href: `/kandidaten#${id}`,
    text: [...facts, ...paragraphs].join(" "),
  })),
  ...TOPICS.map(({ slug, label, title, blocks }) => ({
    title: label,
    href: `/programm/${slug}`,
    text: toSpeechTexts(title, blocks).join(" "),
  })),
];
