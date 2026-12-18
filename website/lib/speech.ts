/**
 * Text preparation for the read-aloud feature: the passages of a page in
 * reading order and the words of a passage with their positions.
 *
 * @module
 */

import type { ContentBlock } from "./content";

/** A word of a passage with its position, used for highlighting and jumping. */
export interface SpokenWord {
  /** The word including attached punctuation. */
  text: string;
  /** Index of its first character within the passage. */
  start: number;
}

/** Number of passages spoken before the first block (the page title). */
const TITLE_PASSAGES = 1;

/**
 * Collects the spoken passages of a text page. Images are skipped; every
 * heading, paragraph and list entry becomes its own passage, so the speech
 * output pauses between them.
 *
 * @param title - headline of the page, spoken first
 * @param blocks - content of the page in reading order
 * @returns the passages to read aloud
 */
export function toSpeechTexts(title: string, blocks: ContentBlock[]): string[] {
  return [title, ...blocks.flatMap(blockTexts)];
}

/**
 * Tells where each block starts within the passages of {@link toSpeechTexts}.
 *
 * @param blocks - content of the page in reading order
 * @returns per block the index of its first passage (list entries follow one by one)
 */
export function getBlockSpeechIndexes(blocks: ContentBlock[]): number[] {
  let next = TITLE_PASSAGES;
  return blocks.map((block) => {
    const first = next;
    next += blockTexts(block).length;
    return first;
  });
}

/**
 * Splits a passage into its words.
 *
 * @param text - the passage
 * @returns the words in order with their start positions
 */
export function splitWords(text: string): SpokenWord[] {
  return Array.from(text.matchAll(/\S+/g), (match) => ({ text: match[0], start: match.index }));
}

/**
 * Finds the word a character position belongs to. A position in the gap
 * between two words counts for the word before it.
 *
 * @param words - words of the passage, see {@link splitWords}
 * @param charIndex - character position within the passage
 * @returns index of the word, -1 if the position is before the first word
 */
export function findWordIndex(words: SpokenWord[], charIndex: number): number {
  return words.findLastIndex((word) => word.start <= charIndex);
}

/**
 * Extracts the spoken passages of a single block.
 *
 * @param block - the block to read
 * @returns its passages, empty for blocks without text
 */
function blockTexts(block: ContentBlock): string[] {
  let texts: string[];
  switch (block.type) {
    case "heading":
    case "paragraph":
      texts = [block.text];
      break;
    case "list":
      texts = block.items;
      break;
    case "image":
      texts = [];
      break;
  }
  return texts;
}
