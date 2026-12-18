/**
 * Tests for the candidate data.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { CANDIDATES } from "./candidates";

describe("CANDIDATES", () => {
  it("lists all eleven candidates with unique anchor ids", () => {
    expect(CANDIDATES).toHaveLength(11);
    expect(new Set(CANDIDATES.map((candidate) => candidate.id)).size).toBe(CANDIDATES.length);
  });

  it("has key facts, a portrait and an introduction for every candidate", () => {
    for (const candidate of CANDIDATES) {
      expect(candidate.facts.length).toBeGreaterThan(0);
      expect(candidate.paragraphs.length).toBeGreaterThan(0);
      expect(candidate.image.src).toMatch(/^\/img\/profile\/[a-z-]+\.jpg$/);
    }
  });
});
