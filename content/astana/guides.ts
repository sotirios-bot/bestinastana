import type { Source, SpotData } from "@/content/types";
import type { MessageKey } from "@/lib/i18n/messages";

/**
 * Facts behind the trip-planning guides that don't change with the language:
 * coordinates, official sites and sources. Coordinates are the ones on each
 * place's page at visitastana.kz (the city's tourism site) unless a comment
 * says otherwise. Text for each language lives in guides-text.ts (English)
 * and ru/, zh/.
 *
 * House rules: checkable facts only, each with its source. No prices.
 * Where sources disagree, the text says so or uses the safer wording.
 *
 * visitastana.kz: its pages don't say who runs it (docs/OPEN_ITEMS.md). Some
 * are out of date or mixed up: its riverside pages describe the city of
 * Atyrau, so only their coordinates are used.
 */

/** When the facts on the guide pages were last checked against their sources (JSON-LD only, not shown). */
export const GUIDES_CHECKED = "2026-12";

/** Source labels are publisher names, which read the same in every language. */
const va = (path: string): Source => ({ label: "visitastana.kz", url: `https://visitastana.kz/${path}` });
/** A sight's page on visitastana.kz. */
const sight = (slug: string) => va(`en/about-city/what-to-see/${slug}/`);
const kt = (path: string): Source => ({ label: "kazakhstan.travel", url: `https://kazakhstan.travel/${path}` });
const qz = (path: string): Source => ({ label: "Qazinform", url: `https://qazinform.com/news/${path}` });
const gov = (path: string): Source => ({ label: "gov.kz", url: `https://www.gov.kz/${path}` });
/** The same state news agency's Russian site. */
const inform = (path: string): Source => ({ label: "Kazinform", url: `https://www.inform.kz/ru/${path}` });
/** City Transportation Systems, which runs the LRT and the city's bus network (in Russian). */
const cts = (path: string): Source => ({ label: "cts.gov.kz", url: `https://cts.gov.kz/ru/press-center/news/${path}/` });

/** Official documents used by several entries. */
export const DOCS = {
  /** "Kazakhstan tourism", updated 29 Oct 2021. */
  tourism2021: gov("article/7442?lang=en"),
  /** "Tourism", updated 20 Jun 2025. */
  tourism2025: gov("article/63300?lang=en"),
  /** "Kazakhstan's Top 10 Destinations", 2021. */
  top10: gov("uploads/2021/2/12/dce006bd98b171df4e1ef7de782e914d_original.12651938.pdf"),
  /** Visit Astana: the airport, with the LRT. */
  airport: va("en/information/airport/"),
  /** Visit Astana: LRT, buses, taxis, bikes. */
  transport: va("en/information/transport/"),
  /** Visit Astana "Information for tourists": weather, clothes, travel times. Older: it still calls the LRT planned. */
  tourists: va("en/about-city/information-for-tourists/"),
  /** Visit Astana's gastronomy guide (PDF). */
  gastro: va("public/file/gastro-guide-en.pdf"),
  /** Seven facts about the city, Jul 2026. */
  sevenFacts: qz("seven-interesting-facts-about-astana-that-may-surprise-you-d25908"),
  /** Forestry Committee: national parks FAQ (in Russian). */
  parkFees: gov("org/forest/activities/19736?parentId=3812&lang=ru"),
  /** This winter's ice rinks and slides, 23 Dec 2026 (in Russian). */
  winter: gov("org/astana-uir/press/news/details/1354787?lang=ru"),
} satisfies Record<string, Source>;

export const SPOTS: SpotData[] = [
  // ── In the city ──
  {
    id: "baiterek",
    kind: "city",
    lat: 51.128351,
    lng: 71.430722,
    query: "Baiterek Tower, Astana",
    area: "left-bank",
    sources: [
      sight("monument-astana-bayterek"),
      kt("en/attractions/423"),
      qz("how-giant-tree-legend-turned-into-reality-in-astana_a3286232"),
      va("en/exkursion/walking-tour-of-nurzhol-boulevard-about-astana-with-interest-and-love/"),
    ],
  },
  // Its site, as listed on visitastana.kz.
  { id: "khan-shatyr", kind: "city", lat: 51.132671, lng: 71.403667, query: "Khan Shatyr, Astana", area: "khan-shatyr", website: "https://khanshatyr.com", sources: [sight("khan-shatyr-sec"), DOCS.sevenFacts] },
  { id: "ak-orda", kind: "city", lat: 51.125894, lng: 71.445965, query: "Ak Orda Presidential Palace, Astana", area: "left-bank", sources: [sight("akorda")] },
  { id: "palace-of-peace", kind: "city", lat: 51.123085, lng: 71.463288, query: "Palace of Peace and Reconciliation, Astana", area: "independence-square", sources: [sight("dvorets-mira-i-soglasiya9509"), DOCS.sevenFacts] },
  { id: "hazret-sultan", kind: "city", lat: 51.12544, lng: 71.471845, query: "Hazret Sultan Mosque, Astana", area: "independence-square", sources: [sight("mechet-khazret-sultan")] },
  {
    id: "independence-square",
    kind: "city",
    lat: 51.122261,
    lng: 71.469904,
    query: "Kazakh Eli Monument, Astana",
    area: "independence-square",
    sources: [sight("monument-aza-eli-"), kt("en/attractions/425"), qz("top-10-places-to-see-in-astana_a3042763"), DOCS.winter],
  },
  // Its site, as listed on visitastana.kz.
  { id: "national-museum", kind: "city", lat: 51.118238, lng: 71.469226, query: "National Museum of the Republic of Kazakhstan, Astana", area: "independence-square", website: "https://nmrk.kz", sources: [sight("the-national-museum-of-the-republic-of-kazakhstan")] },
  // Visit Astana calls it the Nursultan Mosque, Qazinform the Grand or Central Mosque.
  {
    id: "grand-mosque",
    kind: "city",
    lat: 51.071212,
    lng: 71.409023,
    query: "Astana Grand Mosque",
    area: "grand-mosque",
    sources: [sight("mechet-v-g-nur-sultan"), DOCS.sevenFacts, va("en/exkursion/astana-ot-istorii-k-sovremennosti-obzornaya-ekskursiya-po-gorodu/")],
  },
  // Its site, as listed on visitastana.kz.
  { id: "nur-alem", kind: "city", lat: 51.089227, lng: 71.41629, query: "Nur Alem, EXPO, Astana", area: "expo", website: "https://alem.ai", sources: [sight("territoriya-expo"), sight("muzey-singulyarnosti-v-alem-ai"), DOCS.sevenFacts, DOCS.winter] },
  // Its site, as listed on visitastana.kz.
  { id: "astana-opera", kind: "city", lat: 51.135622, lng: 71.410827, query: "Astana Opera", area: "khan-shatyr", website: "https://astanaopera.kz", sources: [sight("the-state-opera-and-ballet-theater-astana-opera-")] },
  // The pin is the Atyrau Bridge, from kazakhstan.travel.
  {
    id: "esil-embankment",
    kind: "city",
    lat: 51.1568,
    lng: 71.4242,
    query: "Atyrau Bridge, Astana",
    area: "old-centre",
    sources: [kt("ru/attractions/435"), kt("en/publications/what-to-see-in-astana-in-24-hours"), sight("arbat"), DOCS.transport, DOCS.winter],
  },
  { id: "central-park", kind: "city", lat: 51.152859, lng: 71.41902, query: "Central Park, Astana", area: "central-park", sources: [sight("tsentralnyy-park"), kt("en/attractions/514")] },
  // Coordinates from kazakhstan.travel. Opening times not confirmed (docs/OPEN_ITEMS.md).
  { id: "atameken", kind: "city", lat: 51.14785, lng: 71.41671, query: "Atameken Ethno-Memorial Complex, Astana", area: "central-park", sources: [kt("en/attractions/499"), DOCS.tourism2025, sight("okeanarium-ailand")] },
  { id: "botanical-garden", kind: "city", lat: 51.106277, lng: 71.414601, query: "Botanical Garden, Astana", area: "botanical-garden", sources: [sight("botanicheskiy-sad")] },

  // ── Day trips ──
  // `altitude` (whole metres, for the weather) goes in once a spot's official facts give its height above sea level. None do yet.
  // The pin is Zhumbaktas Rock on Lake Burabay, from kazakhstan.travel.
  {
    id: "burabay",
    kind: "trip",
    lat: 53.08743,
    lng: 70.25207,
    query: "Burabay National Park",
    sources: [
      DOCS.top10,
      DOCS.tourism2021,
      kt("en/attractions/5"),
      kt("en/attractions/559"),
      qz("winter-season-in-burabay-resort-223779"),
      qz("new-electric-train-launched-from-astana-to-burabay-00f7c5"),
      DOCS.parkFees,
    ],
  },
  // Coordinates from kazakhstan.travel: a point in the reserve. The distance in the text is by road, to the reserve.
  {
    id: "korgalzhyn",
    kind: "trip",
    lat: 50.26,
    lng: 69.112,
    query: "Korgalzhyn Nature Reserve",
    sources: [
      kt("en/attractions/22"),
      DOCS.top10,
      qz("top-5-unique-hidden-spots-in-kazakhstan-revealed-3815e0"),
      qz("flock-of-pink-flamingos-caught-on-drone-in-kazakh-village-of-sadyrbay-60fe00"),
      qz("astana-named-among-lonely-planets-50-places-to-visit-in-2027-0fc10f"),
    ],
  },
  // Its site, as listed on visitastana.kz.
  {
    id: "alzhir",
    kind: "trip",
    lat: 51.078882,
    lng: 70.972529,
    query: "ALZHIR Museum, Akmol, Kazakhstan",
    website: "https://museum-alzhir.kz",
    sources: [
      sight("muzey-alzhir"),
      va("en/tours/tour-of-alzhir-akmolinsk-camp-for-wives-of-traitors-to-the-motherland/"),
      qz("alzhir-museum-in-kazakhstan-commemorates-victims-of-stalin-s-repression_a2680185"),
    ],
  },
];

export const spotById = (id: string) => SPOTS.find((s) => s.id === id);

/** The day trip whose weather the homepage's "About Astana" card shows. */
export const HOME_DAY_TRIP = "burabay";

/** The areas on the Where to stay page, in order (slugs from neighbourhoods.ts). */
export const STAY_AREAS = ["left-bank", "old-centre", "expo", "nurly-zhol", "astana-1", "airport"];
/** Other neighbourhoods on the same page, in short. */
export const OTHER_AREAS = ["khan-shatyr", "independence-square", "central-park", "botanical-garden", "mangilik-el", "grand-mosque"];

export interface BookingPlatform {
  key: string;
  name: string;
  /** The platform's search for a trip, or its Astana page where no search link could be checked. Plain links, no affiliate code. */
  url: (query: string) => string;
  /** Show only on these language versions (platforms in one language). */
  languages?: ("en" | "ru" | "zh" | "kk")[];
}

const q = encodeURIComponent;

/**
 * Tour sites linked from every day trip. Search links where the format is
 * documented (GetYourGuide, Viator, Tripadvisor); otherwise the site's Astana
 * page. Klook is left out: no Astana page found (Dec 2026). Affiliate
 * programmes are an owner decision (docs/OPEN_ITEMS.md).
 */
export const BOOKING_PLATFORMS: BookingPlatform[] = [
  { key: "getyourguide", name: "GetYourGuide", url: (s) => `https://www.getyourguide.com/s/?q=${q(s)}` },
  { key: "viator", name: "Viator", url: (s) => `https://www.viator.com/searchResults/all?text=${q(s)}` },
  { key: "tripadvisor", name: "Tripadvisor", url: (s) => `https://www.tripadvisor.com/Search?q=${q(s)}` },
  { key: "trip", name: "Trip.com", url: () => "https://www.trip.com/travel-guide/attraction/astana-21391/tourist-attractions/" },
  { key: "tripster", name: "Tripster", url: () => "https://experience.tripster.ru/experience/Astana/", languages: ["ru"] },
  { key: "sputnik8", name: "Sputnik8", url: () => "https://www.sputnik8.com/ru/astana", languages: ["ru"] },
];

/**
 * A link under a guide section: another site (url), one of our pages (path)
 * or the same page on a sister site, in the reader's language (site + path).
 * The text is a brand or site name, or a message key for one that needs translating.
 */
export type SectionLink = ({ url: string } | { path: string; site?: string }) & ({ name: string } | { label: MessageKey });

/** The LRT line (Tarlan Astana). */
const LRT_SOURCES = [
  DOCS.transport,
  cts("v-astane-proshel-press-tur-po-obektam-lrt"),
  inform("perviy-lrt-astani-nachal-rabotu-chto-nuzhno-znat-passazhiram-48a8d6cf"),
  inform("pochemu-tarlan-astana-ne-otpravlyaetsya-s-kazhdoy-stantsii-do-2300-cts-cf8913fd"),
  qz("nearly-1-mln-passengers-take-astanas-new-lrt-in-first-weeks-5f5dc4"),
  qz("tarlan-astana-records-more-than-10-million-passengers-since-launch-96f136"),
  qz("residents-flock-to-take-rides-as-lrt-services-begin-in-astana-b85ed2"),
  qz("building-kazakhstan-seven-years-of-megaprojects-reshaping-the-country-391820"),
];
/** Express bus 501, from the airport. */
const BUS_501 = [
  inform("dva-novih-ekspress-marshruta-zapustyat-v-astane-8e39b0"),
  cts("izmenen-poryadok-ostanovki-obshchestvennogo-transporta-na-ostanovochnykh-punktakh-bts-the-square-i-b"),
];
const FLIGHTS_IN_STORMS = qz("winter-weather-causes-flight-delays-at-astana-airport-543a48");

/** The sources of the given spots, each once. */
const spotSources = (...ids: string[]) => [...new Map(SPOTS.filter((s) => ids.includes(s.id)).flatMap((s) => s.sources).map((s) => [s.url, s])).values()];

/**
 * Links and sources for the sections of the First-time and Getting around
 * pages, by section id. They are the same in every language, so the text
 * files only hold the words. Links are shown; sources are kept as a record
 * of where each fact comes from (not shown).
 */
export const SECTION_EXTRAS: Record<string, { links?: SectionLink[]; sources?: Source[] }> = {
  // ── First-time visitors ──
  arrival: { sources: [DOCS.airport, DOCS.transport, ...LRT_SOURCES] },
  // Temperatures and clothes: Visit Astana. Shoes, blizzards: the rescue service, by Qazinform.
  cold: {
    links: [{ name: "nn-airport.kz", url: "https://nn-airport.kz" }],
    sources: [
      DOCS.tourists,
      qz("blizzards-and-strong-winds-batter-astana-rescuers-urge-residents-to-stay-home-968bee"),
      FLIGHTS_IN_STORMS,
      sight("khan-shatyr-sec"),
      sight("the-national-museum-of-the-republic-of-kazakhstan"),
      sight("okeanarium-ailand"),
      DOCS.transport,
    ],
  },
  // The dishes in Visit Astana's gastronomy guide, plus kazy, manty and plov as described by Qazinform.
  food: {
    sources: [DOCS.gastro, qz("traditional-kazakhstani-new-years-food-guide-255eda"), qz("top-5-dishes-served-to-celebrate-world-nomad-games-in-kazakh-capital-ae216d")],
  },
  // The best-known sights, as on the Things to do and Day trips pages.
  places: {
    links: [
      { path: "/things-to-do", label: "nav.thingsToDo" },
      { path: "/day-trips", label: "nav.dayTrips" },
    ],
    sources: spotSources("baiterek", "khan-shatyr", "palace-of-peace", "national-museum", "grand-mosque", "nur-alem", "burabay", "korgalzhyn"),
  },

  // ── Getting around ──
  taxis: {
    links: [
      { name: "Yandex Go", url: "https://taxi.yandex.kz" },
      { name: "inDrive", url: "https://indrive.com" },
    ],
    sources: [DOCS.transport, DOCS.tourists],
  },
  lrt: { sources: LRT_SOURCES },
  buses: {
    links: [{ name: "Avtobys", url: "https://avtobys.kz" }],
    sources: [DOCS.transport, DOCS.airport, ...BUS_501],
  },
  // Bus 10 and 12: Visit Astana's older tourist page, so the text says to check them.
  airport: {
    links: [{ name: "nn-airport.kz", url: "https://nn-airport.kz" }],
    sources: [DOCS.airport, DOCS.tourists, ...LRT_SOURCES, ...BUS_501, FLIGHTS_IN_STORMS],
  },
  trains: {
    links: [
      { name: "bilet.railways.kz", url: "https://bilet.railways.kz" },
      { name: "Best in Almaty", site: "https://bestinalmaty.com", path: "/getting-around" },
    ],
    sources: [
      gov("org/kjvt/press/news/details/1324406?lang=ru"),
      qz("president-opens-new-train-station-in-astana_a3031534"),
      qz("new-electric-train-launched-from-astana-to-burabay-00f7c5"),
      DOCS.tourism2021,
    ],
  },
};

/**
 * Monthly averages at the Astana weather station (WMO 35188), worked out from
 * the station's official daily records in NOAA's GHCN-Daily archive: the
 * average daily high and low, plus the average rain and snow in a month. The
 * years are 1976 to 2005, the last 30 with complete records. The city's
 * General Plan (gov.kz, Dec 2025) gives nearly the same: 26.8 °C for the
 * average July high, −18.4 °C for the coldest month's low. Shown rounded to
 * whole degrees. The only published monthly table found, at
 * worldweather.wmo.int (city 153), is older and colder: sent in 2001, with no
 * years given, so it is not used (docs/OPEN_ITEMS.md).
 */
export const CLIMATE = {
  high: [-9.8, -9.6, -3.3, 10.5, 20.2, 25.7, 26.7, 24.9, 18.8, 9.3, -1.9, -8.1],
  low: [-18.3, -18.9, -12.5, 0.0, 7.7, 13.2, 15.0, 12.4, 6.6, -0.2, -9.5, -16.4],
  rainMm: [16, 14, 14, 22, 33, 39, 48, 32, 21, 28, 25, 21],
  source: { label: "NOAA GHCN-Daily", url: "https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/KZ000035188.csv" } satisfies Source,
};
