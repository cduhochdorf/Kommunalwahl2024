/**
 * Base path of the deployed site: "/Kommunalwahl2024" while it runs as a
 * GitHub project page, empty when served from a domain root (e.g. locally).
 * Next.js prefixes its own links and assets; plain `<img>` tags and metadata
 * icons need the prefix added by hand.
 *
 * @module
 */

/** Base path set at build time by the CI (configure-pages output). */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a root-relative public path with the base path.
 *
 * @param path - Root-relative path, e.g. "/img/title.jpg".
 * @param basePath - Base path to prepend; defaults to the build's base path.
 * @returns The path as served by the deployed site.
 */
export function withBasePath(path: string, basePath: string = BASE_PATH): string {
  return `${basePath}${path}`;
}
