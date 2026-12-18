/**
 * Master data of the site (publisher, contact, election, downloads, events) -
 * the one place to change it; every page and the structured data read from here.
 *
 * @module
 */

import type { SiteImage } from "./content";
import { toTelHref } from "./phone";

/** Canonical production URL of the site (no trailing slash). */
export const SITE_URL = "https://cduhochdorf.github.io/Kommunalwahl2024";

/** A file offered for download. */
export interface Download {
  /** Link text. */
  label: string;
  /** Absolute URL of the file. */
  href: string;
}

/** A link to another website of the publisher. */
export interface ExternalLink {
  /** Name of the linked site. */
  label: string;
  /** Absolute URL of the linked site. */
  href: string;
}

/** Postal address of the publisher. */
const ADDRESS = {
  /** Street and house number. */
  street: "Kümmelstraße 6",
  /** German postal code. */
  postalCode: "73269",
  /** Town. */
  city: "Hochdorf",
  /** Country as written in the legal notice. */
  countryName: "Deutschland",
};

/** Phone number as written on the page. */
const PHONE = "+49 172 7306838";

/** Release folder holding the election program files. */
const RELEASE_URL = "https://github.com/cduhochdorf/Kommunalwahl2024/releases/download/Wahlprogramm2024";

/** Master data used across the site. */
export const SITE = {
  /** Short brand name. */
  shortName: "CDU Hochdorf",
  /** Full name of the publishing local association. */
  legalName: "CDU-Gemeindeverband Hochdorf",
  /** Person responsible for the content (legal notice). */
  owner: "Andreas Bruntner",
  /** Short claim shown under the brand name. */
  claim: "Kommunalwahl 2024",
  /** Slogan of the campaign. */
  slogan: "Unsere Heimat, unsere Werte, unsere Zukunft",
  /** Election day as written on the page. */
  electionDate: "09. Juni 2024",
  /** One-sentence description for search engines and previews. */
  description:
    "Wahlprogramm und Kandidaten der CDU Hochdorf für die Wahl des Hochdorfer Gemeinderats am 09. Juni 2024.",
  /** Postal address of the publisher. */
  address: ADDRESS,
  /** Phone number as shown on the page. */
  phone: PHONE,
  /** Dialable link for the phone number. */
  phoneHref: toTelHref(PHONE),
};

/** Other websites of the CDU Hochdorf. */
export const EXTERNAL_LINKS: ExternalLink[] = [
  {
    label: "CDU Kreisverband Esslingen",
    href: "https://www.cdu-kv-esslingen.de/vor-ort/cdu-gemeindeverband-hochdorf/",
  },
  { label: "Aktiv in Hochdorf", href: "https://www.aktiv-in.de/cdu" },
];

/** Election program as files. */
export const DOWNLOADS: Download[] = [
  { label: "Download als PDF", href: `${RELEASE_URL}/CDU-Hochdorf-Wahlprogramm2024.pdf` },
];

/** Dates on which citizens could discuss their concerns with the candidates. */
export const EVENTS: string[] = [
  "Bauernmarkt, am 04.05. und 01.06. ab 09:00 Uhr",
  "Kandidatenvorstellung in der Gaststätte Hasenheim, am 16.05. ab 18:00 Uhr",
];

/** Party logo shown in the header. */
export const LOGO: SiteImage = {
  src: "/img/logo.png",
  alt: "CDU",
  width: 195,
  height: 103,
};

/** Campaign photo of the candidates, also used for social previews. */
export const TITLE_IMAGE: SiteImage = {
  src: "/img/title.jpg",
  alt: "Die Kandidatinnen und Kandidaten der CDU Hochdorf im Ortskern vor dem Kirchturm, dazu der Slogan: Unsere Heimat, unsere Werte, unsere Zukunft. Am 09.06.2024 Gemeinderatswahl.",
  width: 1313,
  height: 909,
};

/** Info graphic explaining how to fill in the ballot paper. */
export const VOTING_GUIDE_IMAGE: SiteImage = {
  src: "/img/richtig-waehlen.jpg",
  alt: "1. Wichtig! Setzen Sie das Listenkreuz bei der CDU, damit keine Stimmen verloren gehen. 2. Generell können Sie so viele Stimmen verteilen, wie Sitze zu vergeben sind. In Hochdorf sind das aktuell 14. 3. Sie können pro Kandidat bis zu drei Stimmen vergeben.",
  width: 753,
  height: 551,
};

/** Election appeal with the portraits of all candidates. */
export const ELECTION_APPEAL_IMAGE: SiteImage = {
  src: "/img/wahlaufruf.jpg",
  alt: "Wahlaufruf der CDU Hochdorf mit den Porträts der elf Kandidatinnen und Kandidaten und einem Muster-Stimmzettel: Geben Sie uns Ihre Stimmen.",
  width: 984,
  height: 696,
};

/** Group photo of all candidates. */
export const CANDIDATES_IMAGE: SiteImage = {
  src: "/img/alle-kandidaten.jpg",
  alt: "Gruppenfoto der Kandidatinnen und Kandidaten der CDU Hochdorf",
  width: 988,
  height: 371,
};
