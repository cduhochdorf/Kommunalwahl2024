/**
 * A page of the election program (review or one of the topics).
 *
 * @module
 */

import ContentBlocks from "@/components/content/content-blocks";
import ReadAloudButton from "@/components/read-aloud/read-aloud-button";
import { ReadAloudProvider } from "@/components/read-aloud/read-aloud-provider";
import SpokenText from "@/components/read-aloud/spoken-text";
import { buildPageMetadata } from "@/lib/metadata";
import { findTopic, getTopicNeighbors, TOPICS, type Topic } from "@/lib/program";
import { toSpeechTexts } from "@/lib/speech";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ReactElement } from "react";

/** Route parameters of this page as passed by Next.js. */
interface TopicPageProps {
  /** The dynamic route segment. */
  params: Promise<{ slug: string }>;
}

/** Only the topics listed in the program exist; everything else is a 404. */
export const dynamicParams = false;

/**
 * Lists the topic pages to generate for the static export.
 *
 * @returns one entry per topic
 */
export function generateStaticParams(): { slug: string }[] {
  return TOPICS.map(({ slug }) => ({ slug }));
}

/**
 * Builds the page-specific metadata of a topic.
 *
 * @param props - props passed by Next.js
 * @param props.params - route parameters with the slug of the topic
 * @returns title, description and canonical URL of the topic
 */
export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = findTopic(slug);
  return topic
    ? buildPageMetadata({ title: topic.label, description: topic.description, path: `/programm/${topic.slug}/` })
    : {};
}

/** Renders a topic with its content and links to the neighboring topics. */
export default async function TopicPage({ params }: TopicPageProps): Promise<ReactElement> {
  const { slug } = await params;
  const topic = findTopic(slug) ?? notFound();
  const { previous, next } = getTopicNeighbors(slug);

  return (
    <article className="py-16">
      <div className="container-page max-w-3xl">
        <Link href="/#programm" className="link-text inline-block py-1 text-sm text-neutral-600 dark:text-neutral-400">
          Wahlprogramm
        </Link>
        <ReadAloudProvider texts={toSpeechTexts(topic.title, topic.blocks)}>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            <SpokenText index={0} />
          </h1>
          <ReadAloudButton className="mt-6" />
          <ContentBlocks blocks={topic.blocks} />
        </ReadAloudProvider>

        <nav aria-label="Weitere Themen" className="mt-16 grid gap-4 sm:grid-cols-2">
          {previous ? <NeighborLink topic={previous} direction="previous" /> : <span />}
          {next && <NeighborLink topic={next} direction="next" />}
        </nav>
      </div>
    </article>
  );
}

/** Renders the link card to the previous or next topic. */
function NeighborLink({ topic, direction }: { topic: Topic; direction: "previous" | "next" }): ReactElement {
  const isNext = direction === "next";
  return (
    <Link
      href={`/programm/${topic.slug}`}
      className={`card flex items-center gap-3 p-5 transition hover:border-accent hover:shadow-md dark:hover:border-accent ${isNext ? "justify-end text-right" : ""}`}
    >
      {!isNext && <ArrowLeft size={20} aria-hidden="true" className="shrink-0 text-accent" />}
      <span>
        <span className="block text-xs text-neutral-500 dark:text-neutral-400">{isNext ? "Weiter" : "Zurück"}</span>
        <span className="font-semibold text-neutral-900 dark:text-white">{topic.label}</span>
      </span>
      {isNext && <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-accent" />}
    </Link>
  );
}
