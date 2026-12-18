/**
 * Helpers for turning human-readable phone numbers into dialable links.
 *
 * @module
 */

/** International dialing prefix for Germany. */
const GERMANY_PREFIX = "+49";

/**
 * Converts a phone number as written for humans (e.g. "07153 123456") into a
 * `tel:` link in international format, so it works from any phone.
 *
 * @param display - the phone number as shown on the page
 * @returns the `tel:` link, e.g. "tel:+497153123456"
 */
export function toTelHref(display: string): string {
  return `tel:${toInternational(display)}`;
}

/**
 * Normalizes a German phone number to international format.
 *
 * @param display - the phone number as shown on the page
 * @returns the number with country code, e.g. "+497153123456"
 */
function toInternational(display: string): string {
  const digits = display.replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? digits : `${GERMANY_PREFIX}${digits.replace(/^0/, "")}`;
}
