import type { Locale } from "@/config/cities/schema";
import { CITY_FACTS } from "./astana/about";
import { GUIDES_EN } from "./astana/guides-text";
import { ASTANA_NEIGHBOURHOODS } from "./astana/neighbourhoods";
import { CONTENT as RU } from "./astana/ru";
import { GUIDES as GUIDES_RU } from "./astana/ru/guides";
import { CONTENT as ZH } from "./astana/zh";
import { GUIDES as GUIDES_ZH } from "./astana/zh/guides";
import type { CityFacts, ContentTranslation, GuidesText, NeighbourhoodSeed } from "./types";

/** Astana's editorial content in languages other than English. English is the source. */
const TRANSLATIONS: Partial<Record<Locale, ContentTranslation>> = { ru: RU, zh: ZH };
const tr = (citySlug: string, locale?: Locale) => (citySlug === "astana" && locale ? TRANSLATIONS[locale] : undefined);

/** The curated neighbourhood list for a city, with text in the given language (English by default). */
export function neighbourhoodList(citySlug: string, locale?: Locale): NeighbourhoodSeed[] {
  if (citySlug !== "astana") return [];
  const t = tr(citySlug, locale)?.neighbourhoods;
  return t ? ASTANA_NEIGHBOURHOODS.map((n) => ({ ...n, ...t[n.slug] })) : ASTANA_NEIGHBOURHOODS;
}

/** The homepage "About Astana" facts in a language. */
export function cityFacts(locale?: Locale): CityFacts {
  return tr("astana", locale)?.facts ?? CITY_FACTS;
}

/** All guide-page text (things to do, day trips, first time, where to stay, getting around) in a language. */
export function guidesText(locale?: Locale): GuidesText {
  return (locale === "ru" ? GUIDES_RU : locale === "zh" ? GUIDES_ZH : null) ?? GUIDES_EN;
}

export { CLIMATE, DOCS, GUIDES_CHECKED, HOME_DAY_TRIP, OTHER_AREAS, SPOTS, STAY_AREAS, spotById } from "./astana/guides";
export { PHOTOS } from "./astana/photos";
export type { CityFacts, GuidesText, NeighbourhoodSeed, Photo, SpotData, SpotText } from "./types";
export { CITY_FACTS };
