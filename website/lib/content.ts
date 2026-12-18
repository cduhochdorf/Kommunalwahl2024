/**
 * Building blocks of the text pages (election program): headings, paragraphs,
 * lists and images as plain data, rendered by the content-blocks component.
 *
 * @module
 */

/** An image file in public/img with its alt text and pixel size. */
export interface SiteImage {
  /** Public path, e.g. "/img/title.jpg". */
  src: string;
  /** Description for screen readers and search engines. */
  alt: string;
  /** Intrinsic width in pixels (avoids layout shift). */
  width: number;
  /** Intrinsic height in pixels (avoids layout shift). */
  height: number;
}

/** A section heading inside a page. */
interface HeadingBlock {
  /** Discriminator of the block type. */
  type: "heading";
  /** Text of the heading. */
  text: string;
}

/** A paragraph of running text. */
interface ParagraphBlock {
  /** Discriminator of the block type. */
  type: "paragraph";
  /** Text of the paragraph. */
  text: string;
}

/** A list of short entries. */
export interface ListBlock {
  /** Discriminator of the block type. */
  type: "list";
  /** Plain bullets, or check marks for finished projects. */
  style: "bullet" | "check";
  /** Entries of the list. */
  items: string[];
}

/** An image between the text. */
interface ImageBlock {
  /** Discriminator of the block type. */
  type: "image";
  /** The image to show. */
  image: SiteImage;
}

/** Any block a text page is made of. */
export type ContentBlock = HeadingBlock | ParagraphBlock | ListBlock | ImageBlock;
