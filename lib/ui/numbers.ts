import type { Locale } from "@/config/cities/schema";
import { LANGUAGE_TAG } from "@/lib/i18n/locales";

/**
 * A count the way YouTube shows it: 212, 12.3K (12,3 тыс., 1.23万 in Chinese).
 * Three significant figures, always rounded down, so a number is never overstated.
 */
export const compactCount = (n: number, locale: Locale) =>
  new Intl.NumberFormat(LANGUAGE_TAG[locale], { notation: "compact", maximumSignificantDigits: 3, roundingMode: "trunc" }).format(n);
