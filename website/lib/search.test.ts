/**
 * Tests for the full-text search.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { searchSite, type SearchEntry } from "./search";
import { SEARCH_ENTRIES } from "./search-index";

const ENTRIES: SearchEntry[] = [
  { title: "Finanzen", href: "/finanzen", text: "Solide Finanzen sind wichtig. Die Schule kostet Geld." },
  { title: "Schule", href: "/schule", text: "Die Schule wird erweitert. Die Schule bekommt neue Räume." },
  { title: "Vereine", href: "/vereine", text: "Wir fördern das Ehrenamt." },
];

describe("searchSite", () => {
  it("finds entries regardless of upper and lower case", () => {
    expect(searchSite("EHRENAMT", ENTRIES).map((result) => result.href)).toEqual(["/vereine"]);
  });

  it("ranks a hit in the title above hits in the text only", () => {
    expect(searchSite("schule", ENTRIES).map((result) => result.href)).toEqual(["/schule", "/finanzen"]);
  });

  it("requires every word of the query", () => {
    expect(searchSite("schule geld", ENTRIES).map((result) => result.href)).toEqual(["/finanzen"]);
  });

  it("finds parts of words", () => {
    expect(searchSite("erweiter", ENTRIES).map((result) => result.href)).toEqual(["/schule"]);
  });

  it("returns the text around the hit with the hit as written", () => {
    const [result] = searchSite("ehrenamt", ENTRIES);
    expect(result.snippet).toEqual({ before: "Wir fördern das ", match: "Ehrenamt", after: "." });
  });

  it("marks a snippet that is cut out of a longer text", () => {
    const long: SearchEntry[] = [{ title: "Lang", href: "/lang", text: `${"a ".repeat(50)}Wort${" b".repeat(50)}` }];
    const { snippet } = searchSite("wort", long)[0];
    expect(snippet.before.startsWith("…")).toBe(true);
    expect(snippet.match).toBe("Wort");
    expect(snippet.after.endsWith("…")).toBe(true);
  });

  it("shows the start of the text when only the title matches", () => {
    const [result] = searchSite("vereine", ENTRIES);
    expect(result.snippet).toEqual({ before: "", match: "", after: "Wir fördern das Ehrenamt." });
  });

  it("returns nothing for a query that is too short or empty", () => {
    expect(searchSite("s", ENTRIES)).toEqual([]);
    expect(searchSite("   ", ENTRIES)).toEqual([]);
  });

  it("returns nothing when no entry matches", () => {
    expect(searchSite("xyz", ENTRIES)).toEqual([]);
  });
});

describe("SEARCH_ENTRIES", () => {
  it("covers the home page, all candidates and all pages of the program", () => {
    expect(SEARCH_ENTRIES).toHaveLength(1 + 11 + 9);
  });

  it("finds a candidate by a word of the introduction", () => {
    expect(searchSite("Softwareingenieur", SEARCH_ENTRIES)[0].href).toBe("/kandidaten#timo-unger");
  });

  it("finds a topic of the program by a word of its text", () => {
    expect(searchSite("Glasfaser", SEARCH_ENTRIES)[0].href).toBe("/programm/rueckblick");
  });
});
