/**
 * Landing page composing the home sections.
 *
 * @module
 */

import Appeal from "@/components/home/appeal";
import Events from "@/components/home/events";
import Hero from "@/components/home/hero";
import ProgramOverview from "@/components/home/program-overview";
import VotingGuide from "@/components/home/voting-guide";
import HashScroll from "@/components/util/hash-scroll";
import { type ReactElement } from "react";

/** Landing page: welcome, appeal, voting guide, event dates and the table of contents. */
export default function HomePage(): ReactElement {
  return (
    <>
      <HashScroll />
      <Hero />
      <Appeal />
      <VotingGuide />
      <Events />
      <ProgramOverview />
    </>
  );
}
