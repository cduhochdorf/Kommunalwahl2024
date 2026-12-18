/**
 * Renders an image from the site data as a plain `<img>` with base path,
 * alt text and intrinsic size.
 *
 * @module
 */

import { withBasePath } from "@/lib/base-path";
import type { SiteImage } from "@/lib/content";
import { type ReactElement } from "react";

/** Props for {@link SiteImageView}. */
export interface SiteImageViewProps {
  /** The image to show. */
  image: SiteImage;
  /** Optional CSS classes for the image element. */
  className?: string;
  /** Load eagerly with high priority (for the first image of a page). */
  priority?: boolean;
}

/** Shows a site image; lazy loaded unless marked as priority. */
export default function SiteImageView({ image, className, priority = false }: SiteImageViewProps): ReactElement {
  return (
    <img
      src={withBasePath(image.src)}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
