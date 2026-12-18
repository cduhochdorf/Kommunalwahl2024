/**
 * Tests for the base path helper.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { withBasePath } from "./base-path";

describe("withBasePath", () => {
  it("prefixes a root-relative path with the base path of a project page", () => {
    expect(withBasePath("/img/title.jpg", "/Kommunalwahl2024")).toBe("/Kommunalwahl2024/img/title.jpg");
  });

  it("leaves the path unchanged when the site is served from the domain root", () => {
    expect(withBasePath("/img/title.jpg", "")).toBe("/img/title.jpg");
  });
});
