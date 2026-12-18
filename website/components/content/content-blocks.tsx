/**
 * Renders the content blocks of a text page (headings, paragraphs, lists,
 * images). The texts are passages of the surrounding read-aloud region.
 *
 * @module
 */

import SpokenText from "@/components/read-aloud/spoken-text";
import type { ContentBlock, ListBlock } from "@/lib/content";
import { getBlockSpeechIndexes } from "@/lib/speech";
import { Check } from "lucide-react";
import { type ReactElement } from "react";
import SiteImageView from "./site-image-view";

/** Shared Tailwind class string for images between the text. */
export const CONTENT_IMAGE_CLASS =
  "mx-auto mt-8 h-auto max-w-full rounded-2xl shadow-lg ring-1 ring-neutral-200 dark:ring-brand-700";

/** Shared Tailwind class string for body paragraphs. */
const TEXT_CLASS = "mt-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300";

/** Props for {@link ContentBlocks}. */
export interface ContentBlocksProps {
  /** Blocks to render in reading order. */
  blocks: ContentBlock[];
}

/**
 * Renders the blocks of a text page one after another. Must sit inside a
 * read-aloud provider whose texts come from `toSpeechTexts` for the same blocks.
 */
export default function ContentBlocks({ blocks }: ContentBlocksProps): ReactElement {
  const speechIndexes = getBlockSpeechIndexes(blocks);
  return <>{blocks.map((block, index) => renderBlock(block, index, speechIndexes[index]))}</>;
}

/**
 * Renders a single block by its type.
 *
 * @param block - the block to render
 * @param index - position in the page, used as React key (the content is static)
 * @param speechIndex - index of the block's first passage in the read-aloud texts
 * @returns the element for the block
 */
function renderBlock(block: ContentBlock, index: number, speechIndex: number): ReactElement {
  let element: ReactElement;
  switch (block.type) {
    case "heading":
      element = (
        <h2 key={index} className="mt-12 text-2xl font-semibold text-neutral-900 dark:text-white">
          <SpokenText index={speechIndex} />
        </h2>
      );
      break;
    case "paragraph":
      element = (
        <p key={index} className={TEXT_CLASS}>
          <SpokenText index={speechIndex} />
        </p>
      );
      break;
    case "list":
      element = <ContentList key={index} list={block} speechIndex={speechIndex} />;
      break;
    case "image":
      element = <SiteImageView key={index} image={block.image} className={CONTENT_IMAGE_CLASS} />;
      break;
  }
  return element;
}

/** Renders a list with bullets or check marks; its entries are consecutive passages. */
function ContentList({ list, speechIndex }: { list: ListBlock; speechIndex: number }): ReactElement {
  const isCheckList = list.style === "check";
  return (
    <ul className={`${TEXT_CLASS} space-y-2 ${isCheckList ? "" : "list-disc pl-6 marker:text-accent"}`}>
      {list.items.map((item, itemIndex) => (
        <li key={item} className={isCheckList ? "flex gap-3" : undefined}>
          {isCheckList && <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-accent" />}
          <span>
            <SpokenText index={speechIndex + itemIndex} />
          </span>
        </li>
      ))}
    </ul>
  );
}
