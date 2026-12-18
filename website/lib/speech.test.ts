/**
 * Tests for the read-aloud text preparation.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import type { ContentBlock } from "./content";
import { findWordIndex, getBlockSpeechIndexes, splitWords, toSpeechTexts } from "./speech";

describe("toSpeechTexts", () => {
  it("starts with the title and keeps the reading order", () => {
    const blocks: ContentBlock[] = [
      { type: "heading", text: "Abschnitt" },
      { type: "paragraph", text: "Erster Absatz." },
    ];
    expect(toSpeechTexts("Titel", blocks)).toEqual(["Titel", "Abschnitt", "Erster Absatz."]);
  });

  it("reads every list entry as its own passage", () => {
    const blocks: ContentBlock[] = [{ type: "list", style: "check", items: ["Eins", "Zwei"] }];
    expect(toSpeechTexts("Titel", blocks)).toEqual(["Titel", "Eins", "Zwei"]);
  });

  it("skips images", () => {
    const blocks: ContentBlock[] = [
      { type: "image", image: { src: "/img/a.jpg", alt: "Bild", width: 10, height: 10 } },
      { type: "paragraph", text: "Text." },
    ];
    expect(toSpeechTexts("Titel", blocks)).toEqual(["Titel", "Text."]);
  });

  it("returns only the title for a page without content", () => {
    expect(toSpeechTexts("Titel", [])).toEqual(["Titel"]);
  });
});

describe("getBlockSpeechIndexes", () => {
  it("counts the title, skips images and gives every list entry its own passage", () => {
    const blocks: ContentBlock[] = [
      { type: "heading", text: "Abschnitt" },
      { type: "list", style: "bullet", items: ["Eins", "Zwei"] },
      { type: "image", image: { src: "/img/a.jpg", alt: "Bild", width: 10, height: 10 } },
      { type: "paragraph", text: "Text." },
    ];
    const indexes = getBlockSpeechIndexes(blocks);
    expect(indexes).toEqual([1, 2, 4, 4]);
    expect(toSpeechTexts("Titel", blocks)[indexes[3]]).toBe("Text.");
  });
});

describe("splitWords", () => {
  it("splits at whitespace and keeps the start positions", () => {
    expect(splitWords("Liebe Bürger, hallo")).toEqual([
      { text: "Liebe", start: 0 },
      { text: "Bürger,", start: 6 },
      { text: "hallo", start: 14 },
    ]);
  });

  it("returns no words for an empty passage", () => {
    expect(splitWords("")).toEqual([]);
  });
});

describe("findWordIndex", () => {
  const words = splitWords("Liebe Bürger, hallo");

  it("finds the word that starts at the position", () => {
    expect(findWordIndex(words, 6)).toBe(1);
  });

  it("finds the word a position inside it belongs to", () => {
    expect(findWordIndex(words, 16)).toBe(2);
  });

  it("counts the gap between two words for the word before", () => {
    expect(findWordIndex(words, 5)).toBe(0);
  });

  it("returns -1 for a negative position", () => {
    expect(findWordIndex(words, -1)).toBe(-1);
  });
});
