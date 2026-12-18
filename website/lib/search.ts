/**
 * Full-text search over the pages of the site. Runs entirely in the browser:
 * the pages are plain data, so no search service is needed.
 *
 * @module
 */

/** A page or section that can be found by the search. */
export interface SearchEntry {
  /** Headline shown in the result list. */
  title: string;
  /** Link to the page or section. */
  href: string;
  /** Searchable text of the page or section. */
  text: string;
}

/** Part of the text around a hit, split so the hit can be highlighted. */
interface SearchSnippet {
  /** Text before the hit. */
  before: string;
  /** The hit itself, empty if only the title matched. */
  match: string;
  /** Text after the hit. */
  after: string;
}

/** A search hit. */
export interface SearchResult {
  /** Headline of the page or section. */
  title: string;
  /** Link to the page or section. */
  href: string;
  /** Excerpt of the text around the first hit. */
  snippet: SearchSnippet;
}

/** Shortest query that starts a search. */
export const MIN_QUERY_LENGTH = 2;
/** How much more a hit in the title counts than a hit in the text. */
const TITLE_WEIGHT = 10;
/** Characters of context shown before a hit. */
const SNIPPET_BEFORE = 40;
/** Characters of context shown after a hit. */
const SNIPPET_AFTER = 80;
/** Marks a snippet that does not start or end at the text boundary. */
const ELLIPSIS = "…";

/**
 * Finds the entries that contain every word of the query (upper and lower
 * case do not matter), best matches first.
 *
 * @param query - what the visitor typed
 * @param entries - everything that can be found
 * @returns the hits, empty for a query shorter than {@link MIN_QUERY_LENGTH}
 */
export function searchSite(query: string, entries: SearchEntry[]): SearchResult[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const isSearchable = normalize(query).trim().length >= MIN_QUERY_LENGTH;
  return isSearchable
    ? entries
        .map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .map(({ entry }) => ({ title: entry.title, href: entry.href, snippet: buildSnippet(entry.text, terms) }))
    : [];
}

/**
 * Rates how well an entry matches.
 *
 * @param entry - the entry to rate
 * @param terms - normalized words of the query
 * @returns 0 if a word is missing, otherwise higher for more and better hits
 */
function scoreEntry(entry: SearchEntry, terms: string[]): number {
  const title = normalize(entry.title);
  const text = normalize(entry.text);
  const scores = terms.map((term) => countOccurrences(title, term) * TITLE_WEIGHT + countOccurrences(text, term));
  return scores.every((score) => score > 0) ? scores.reduce((sum, score) => sum + score, 0) : 0;
}

/**
 * Cuts the excerpt around the first word of the query that occurs in the text.
 *
 * @param text - text of the entry
 * @param terms - normalized words of the query
 * @returns the excerpt; the start of the text without a hit if only the title matched
 */
function buildSnippet(text: string, terms: string[]): SearchSnippet {
  const normalized = normalize(text);
  const term = terms.find((candidate) => normalized.includes(candidate));
  const start = term ? normalized.indexOf(term) : 0;
  const end = start + (term?.length ?? 0);
  const from = Math.max(0, start - SNIPPET_BEFORE);
  const to = Math.min(text.length, end + SNIPPET_AFTER);
  return {
    before: (from > 0 ? ELLIPSIS : "") + text.slice(from, start),
    match: text.slice(start, end),
    after: text.slice(end, to) + (to < text.length ? ELLIPSIS : ""),
  };
}

/**
 * Counts how often a word occurs in a text.
 *
 * @param text - normalized text
 * @param term - normalized word
 * @returns number of occurrences
 */
function countOccurrences(text: string, term: string): number {
  return text.split(term).length - 1;
}

/**
 * Makes texts comparable regardless of upper and lower case. Keeps the length,
 * so positions in the result match the original text.
 *
 * @param text - text as written
 * @returns the text in lower case
 */
function normalize(text: string): string {
  return text.toLowerCase();
}
