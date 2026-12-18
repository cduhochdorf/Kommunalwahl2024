/**
 * A passage of a read-aloud region, rendered word by word: the word being
 * spoken is highlighted, and while reading a click on a word continues there.
 *
 * @module
 */
"use client";

import { findWordIndex, splitWords } from "@/lib/speech";
import { Fragment, memo, useEffect, useRef, type ReactElement } from "react";
import { useReadAloud } from "./read-aloud-provider";

/** Character position meaning "no word of this passage is being spoken". */
const NO_WORD = -1;
/** Space at the top of the viewport covered by the sticky header, in pixels. */
const HEADER_HEIGHT = 96;
/** Tailwind class string of the word being spoken. */
const ACTIVE_WORD_CLASS = "rounded-sm bg-gold text-brand-900";
/** Tailwind class string of words that can be clicked to continue reading there. */
const CLICKABLE_WORD_CLASS = "cursor-pointer hover:underline hover:decoration-accent hover:decoration-2";

/** Props for {@link SpokenText}. */
export interface SpokenTextProps {
  /** Index of the passage within the texts of the surrounding provider. */
  index: number;
}

/** Props for {@link SpokenWords}. */
interface SpokenWordsProps {
  /** Index of the passage, passed back when a word is clicked. */
  index: number;
  /** Text of the passage. */
  text: string;
  /** Position of the word being spoken, {@link NO_WORD} if none in this passage. */
  activeChar: number;
  /** Whether clicking a word continues reading there. */
  clickable: boolean;
  /** Continues reading from a word of a passage. */
  onJump: (passage: number, charIndex: number) => void;
}

/** Renders a passage of the surrounding read-aloud region. */
export default function SpokenText({ index }: SpokenTextProps): ReactElement {
  const { texts, speaking, position, jumpTo } = useReadAloud();
  const activeChar = position?.passage === index ? position.charIndex : NO_WORD;
  return (
    <SpokenWords index={index} text={texts[index] ?? ""} activeChar={activeChar} clickable={speaking} onJump={jumpTo} />
  );
}

/**
 * The words of one passage. Memoized: while reading, only the passage that
 * holds the current word renders again.
 */
const SpokenWords = memo(function SpokenWords({
  index,
  text,
  activeChar,
  clickable,
  onJump,
}: SpokenWordsProps): ReactElement {
  const activeRef = useRef<HTMLSpanElement>(null);
  const words = splitWords(text);
  const activeIndex = findWordIndex(words, activeChar);

  // Keep the spoken word on screen
  useEffect(() => {
    const element = activeRef.current;
    if (element) {
      const { top, bottom } = element.getBoundingClientRect();
      if (top < HEADER_HEIGHT || bottom > window.innerHeight) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [activeIndex]);

  return (
    <>
      {words.map((word, wordIndex) => {
        const isActive = wordIndex === activeIndex;
        const previous = words[wordIndex - 1];
        return (
          <Fragment key={word.start}>
            {text.slice(previous ? previous.start + previous.text.length : 0, word.start)}
            <span
              ref={isActive ? activeRef : undefined}
              onClick={clickable ? () => onJump(index, word.start) : undefined}
              className={`${isActive ? ACTIVE_WORD_CLASS : ""} ${clickable ? CLICKABLE_WORD_CLASS : ""}`}
            >
              {word.text}
            </span>
          </Fragment>
        );
      })}
    </>
  );
});
