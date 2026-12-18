/**
 * Generates the XML sitemap served at /sitemap.xml.
 *
 * @module
 */

import { CANDIDATES } from "@/lib/candidates";
import type { SiteImage } from "@/lib/content";
import { TOPICS, type Topic } from "@/lib/program";
import { CANDIDATES_IMAGE, ELECTION_APPEAL_IMAGE, SITE_URL, TITLE_IMAGE, VOTING_GUIDE_IMAGE } from "@/lib/site-config";
import type { MetadataRoute } from "next";

/** Force static generation - required for the static export (`output: "export"`). */
export const dynamic = "force-static";

/** Sitemap priority of the pages of the election program. */
const TOPIC_PRIORITY = 0.8;

/** Builds the XML sitemap entries for all indexable pages served at /sitemap.xml (legal pages are noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 1.0,
      images: toImageUrls([TITLE_IMAGE, VOTING_GUIDE_IMAGE, ELECTION_APPEAL_IMAGE]),
    },
    {
      url: `${SITE_URL}/kandidaten/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.9,
      images: toImageUrls([CANDIDATES_IMAGE, ...CANDIDATES.map((candidate) => candidate.image)]),
    },
    ...TOPICS.map((topic) => ({
      url: `${SITE_URL}/programm/${topic.slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: TOPIC_PRIORITY,
      images: toImageUrls(topicImages(topic)),
    })),
  ];
}

/**
 * Collects the images shown on a topic page.
 *
 * @param topic - the topic to scan
 * @returns the images in reading order
 */
function topicImages(topic: Topic): SiteImage[] {
  return topic.blocks.flatMap((block) => (block.type === "image" ? [block.image] : []));
}

/**
 * Turns site images into absolute URLs.
 *
 * @param images - images with root-relative paths
 * @returns the absolute image URLs
 */
function toImageUrls(images: SiteImage[]): string[] {
  return images.map((image) => `${SITE_URL}${image.src}`);
}
