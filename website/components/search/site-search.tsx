/**
 * Full-text search field with a result list below it. The search runs in the
 * browser; the search index is loaded the first time the field is used.
 *
 * @module
 */
"use client";

import { MIN_QUERY_LENGTH, searchSite, type SearchEntry } from "@/lib/search";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FocusEvent, type KeyboardEvent, type ReactElement } from "react";

/** Most results shown in the list. */
const MAX_RESULTS = 8;

/** Props for {@link SiteSearch}. */
export interface SiteSearchProps {
  /** Optional CSS classes for the wrapper (e.g. width). */
  className?: string;
  /** Called when the visitor opens a result (e.g. to close the mobile menu). */
  onNavigate?: () => void;
}

/** Search field for the whole site with the hits in a panel below. */
export default function SiteSearch({ className = "", onNavigate }: SiteSearchProps): ReactElement {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);

  const results = useMemo(() => (entries ? searchSite(query, entries).slice(0, MAX_RESULTS) : []), [query, entries]);
  const showPanel = open && entries !== null && query.trim().length >= MIN_QUERY_LENGTH;

  /** Opens the panel and loads the search index on first use. */
  const activate = (): void => {
    setOpen(true);
    if (!entries) void import("@/lib/search-index").then((index) => setEntries(index.SEARCH_ENTRIES));
  };

  /** Resets the search after the visitor picked a result. */
  const finish = (): void => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
  };

  /**
   * Closes the panel when the focus leaves the search (field and results).
   *
   * @param event - the blur event of the wrapper
   */
  const handleBlur = (event: FocusEvent<HTMLDivElement>): void => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  /**
   * Enter opens the best hit, Escape closes the panel.
   *
   * @param event - the key event of the field
   */
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    switch (event.key) {
      case "Enter":
        if (results.length > 0) {
          router.push(results[0].href);
          finish();
        }
        break;
      case "Escape":
        setOpen(false);
        break;
    }
  };

  return (
    <div className={`relative ${className}`} onBlur={handleBlur}>
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          activate();
        }}
        onFocus={activate}
        onKeyDown={handleKeyDown}
        placeholder="Suche"
        aria-label="Website durchsuchen"
        className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 dark:border-brand-600 dark:bg-brand-800 dark:text-white dark:placeholder:text-neutral-400"
      />

      {showPanel && (
        <div className="card absolute left-0 top-full z-50 mt-2 max-h-[70vh] w-full min-w-72 overflow-y-auto p-2 shadow-lg md:w-96">
          {results.length === 0 ? (
            <p className="p-3 text-sm text-neutral-600 dark:text-neutral-300">Keine Treffer</p>
          ) : (
            <ul>
              {results.map(({ title, href, snippet }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={finish}
                    className="block rounded-lg p-3 hover:bg-neutral-100 focus:bg-neutral-100 focus:outline-none dark:hover:bg-brand-700 dark:focus:bg-brand-700"
                  >
                    <span className="block text-sm font-semibold text-neutral-900 dark:text-white">{title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {snippet.before}
                      {snippet.match && <mark className="rounded-sm bg-gold text-brand-900">{snippet.match}</mark>}
                      {snippet.after}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
