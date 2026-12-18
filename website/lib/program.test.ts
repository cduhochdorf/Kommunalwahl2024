/**
 * Tests for the election program lookups.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { findTopic, getTopicNeighbors, TOPICS } from "./program";

describe("TOPICS", () => {
  it("holds the review and the eight topics, each with a unique slug", () => {
    expect(TOPICS).toHaveLength(9);
    expect(new Set(TOPICS.map((topic) => topic.slug)).size).toBe(TOPICS.length);
  });

  it("has content for every topic", () => {
    expect(TOPICS.every((topic) => topic.blocks.length > 0)).toBe(true);
  });
});

describe("findTopic", () => {
  it("finds a topic by its slug", () => {
    expect(findTopic("digitalisierung")?.title).toBe("TOP 6: Digitalisierung");
  });

  it("returns undefined for an unknown slug", () => {
    expect(findTopic("unknown")).toBeUndefined();
  });
});

describe("getTopicNeighbors", () => {
  it("returns the topics before and after a topic in the middle", () => {
    const { previous, next } = getTopicNeighbors("digitalisierung");
    expect(previous?.slug).toBe("schule-und-schulentwicklung");
    expect(next?.slug).toBe("finanzen");
  });

  it("has no previous topic for the first one", () => {
    const { previous, next } = getTopicNeighbors("rueckblick");
    expect(previous).toBeUndefined();
    expect(next?.slug).toBe("oeffentlichkeit-und-transparenz");
  });

  it("has no next topic for the last one", () => {
    const { previous, next } = getTopicNeighbors("vereinsleben");
    expect(previous?.slug).toBe("finanzen");
    expect(next).toBeUndefined();
  });

  it("has no neighbors for an unknown slug", () => {
    expect(getTopicNeighbors("unknown")).toEqual({ previous: undefined, next: undefined });
  });
});
