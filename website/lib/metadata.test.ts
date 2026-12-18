/**
 * Tests for the page metadata builder.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "./metadata";

describe("buildPageMetadata", () => {
  const metadata = buildPageMetadata({ title: "Kandidaten", description: "Alle Kandidaten.", path: "/kandidaten/" });

  it("uses the path of the page as canonical URL and as shared URL", () => {
    expect(metadata.alternates).toEqual({ canonical: "/kandidaten/" });
    expect(metadata.openGraph).toMatchObject({ url: "/kandidaten/" });
  });

  it("describes the page itself in the shared preview", () => {
    expect(metadata.openGraph).toMatchObject({ title: "Kandidaten - CDU Hochdorf", description: "Alle Kandidaten." });
    expect(metadata.twitter).toMatchObject({ title: "Kandidaten - CDU Hochdorf", description: "Alle Kandidaten." });
  });

  it("keeps the preview image of the site", () => {
    expect(metadata.openGraph).toMatchObject({ images: [{ url: "/img/title.jpg" }] });
  });

  it("lets search engines index a page by default", () => {
    expect(metadata.robots).toEqual({ index: true, follow: true });
  });

  it("keeps a page marked as noIndex out of search engines", () => {
    const legal = buildPageMetadata({
      title: "Impressum",
      description: "Anbieter.",
      path: "/impressum/",
      noIndex: true,
    });
    expect(legal.robots).toEqual({ index: false, follow: true });
  });
});
