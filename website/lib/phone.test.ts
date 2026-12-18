/**
 * Tests for the phone number helpers.
 *
 * @module
 */
import { describe, expect, it } from "vitest";
import { toTelHref } from "./phone";

describe("toTelHref", () => {
  it("converts a German landline with area code to an international tel link", () => {
    expect(toTelHref("07153 123456")).toBe("tel:+497153123456");
  });

  it("converts a German mobile number to an international tel link", () => {
    expect(toTelHref("0172 7306838")).toBe("tel:+491727306838");
  });

  it("ignores slashes, dashes and brackets used for readability", () => {
    expect(toTelHref("07153/123-4(56)")).toBe("tel:+497153123456");
  });

  it("keeps numbers that are already international", () => {
    expect(toTelHref("+49 172 7306838")).toBe("tel:+491727306838");
  });
});
