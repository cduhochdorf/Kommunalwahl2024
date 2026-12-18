/**
 * Read-aloud state for a region of a page: speaks its passages with the speech
 * output built into the browser (Web Speech API, no audio files, no external
 * service) and tracks the word currently spoken.
 *
 * @module
 */
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

/** Language of the texts, used to pick a matching voice. */
const SPEECH_LANGUAGE = "de-DE";
/** Language prefix a voice must have to read German texts. */
const VOICE_LANGUAGE_PREFIX = "de";
/** Name of the boundary events that do not mark a single word. */
const SENTENCE_BOUNDARY = "sentence";

/** Place the speech output has reached. */
interface SpeechPosition {
  /** Index of the passage being spoken. */
  passage: number;
  /** Character position of the current word within that passage. */
  charIndex: number;
}

/** What the read-aloud button and the spoken texts get from the provider. */
export interface ReadAloudState {
  /** Passages of the region in reading order. */
  texts: string[];
  /** Whether this region is being read aloud right now. */
  speaking: boolean;
  /** Word being spoken, null while silent. */
  position: SpeechPosition | null;
  /** Starts reading from the beginning, or stops while reading. */
  toggle: () => void;
  /** Continues reading from the given word (forward or backward). */
  jumpTo: (passage: number, charIndex: number) => void;
}

/** Props for {@link ReadAloudProvider}. */
export interface ReadAloudProviderProps {
  /** Passages of the region in reading order; the speech output pauses between them. */
  texts: string[];
  /** The region: its read-aloud button and spoken texts. */
  children: ReactNode;
}

/** Context carrying the read-aloud state of the surrounding region. */
const ReadAloudContext = createContext<ReadAloudState | null>(null);

/**
 * Provides read-aloud for the texts of a region. Starting to read in one
 * region stops any other region that is reading.
 */
export function ReadAloudProvider({ texts, children }: ReadAloudProviderProps): ReactElement {
  const [speaking, setSpeaking] = useState(false);
  const [position, setPosition] = useState<SpeechPosition | null>(null);
  // Counts the reading runs, so events of a cancelled run are ignored
  const runRef = useRef(0);

  // Stop reading when the visitor leaves the page
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const jumpTo = useCallback(
    (passage: number, charIndex: number): void => {
      const synthesis = window.speechSynthesis;
      runRef.current += 1;
      const run = runRef.current;
      // Also ends another region's reading; its utterances report that via onerror
      synthesis.cancel();
      const voice = findLocalVoice(synthesis);
      /**
       * Applies a state change unless this run has been replaced by a newer one.
       *
       * @param change - the state change to apply
       */
      const ifCurrent = (change: () => void): void => {
        if (runRef.current === run) change();
      };
      /** Resets the state after the last word or when the reading was cancelled. */
      const finish = (): void =>
        ifCurrent(() => {
          setSpeaking(false);
          setPosition(null);
        });

      texts.slice(passage).forEach((text, offset) => {
        const index = passage + offset;
        const firstChar = offset === 0 ? charIndex : 0;
        const utterance = new SpeechSynthesisUtterance(text.slice(firstChar));
        utterance.lang = SPEECH_LANGUAGE;
        if (voice) utterance.voice = voice;
        utterance.onstart = () => ifCurrent(() => setPosition({ passage: index, charIndex: firstChar }));
        utterance.onboundary = (event) => {
          if (event.name !== SENTENCE_BOUNDARY) {
            ifCurrent(() => setPosition({ passage: index, charIndex: firstChar + event.charIndex }));
          }
        };
        if (index === texts.length - 1) utterance.onend = finish;
        utterance.onerror = finish;
        synthesis.speak(utterance);
      });
      setSpeaking(true);
      setPosition({ passage, charIndex });
    },
    [texts],
  );

  const toggle = useCallback((): void => {
    if (speaking) {
      runRef.current += 1;
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setPosition(null);
    } else {
      jumpTo(0, 0);
    }
  }, [speaking, jumpTo]);

  const state = useMemo(
    () => ({ texts, speaking, position, toggle, jumpTo }),
    [texts, speaking, position, toggle, jumpTo],
  );
  return <ReadAloudContext.Provider value={state}>{children}</ReadAloudContext.Provider>;
}

/**
 * Gives access to the read-aloud state of the surrounding region.
 *
 * @returns the state and actions of the region
 * @throws if used outside a {@link ReadAloudProvider}
 */
export function useReadAloud(): ReadAloudState {
  const state = useContext(ReadAloudContext);
  if (!state) throw new Error("useReadAloud must be used inside a ReadAloudProvider");
  return state;
}

/**
 * Picks a German voice that runs on the device, so the text is not sent to a
 * speech service on the network.
 *
 * @param synthesis - speech output of the browser
 * @returns a local German voice, undefined to use the browser's default
 */
function findLocalVoice(synthesis: SpeechSynthesis): SpeechSynthesisVoice | undefined {
  return synthesis.getVoices().find((voice) => voice.localService && voice.lang.startsWith(VOICE_LANGUAGE_PREFIX));
}
