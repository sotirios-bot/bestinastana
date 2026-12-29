import { afterEach, describe, expect, it, vi } from "vitest";
import { CITY } from "@/config/cities";
import { HOME_DAY_TRIP, SPOTS, spotById } from "@/content";
import { clockTime, parseSun, sunToday, sunUrl, utcOffset } from "@/lib/data/sun";
import { forecastUrl, weather } from "@/lib/data/weather";
import { compactCount } from "@/lib/ui/numbers";

const zone = CITY.timezone;

afterEach(() => vi.unstubAllGlobals());

describe("MET Norway weather at a place", () => {
  it("asks for the place, without a height when we don't know it", () => {
    expect(forecastUrl(53.08743, 70.25207)).toBe("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=53.087&lon=70.252");
  });

  it("sends the height in whole metres when a spot has one", () => {
    expect(forecastUrl(53.08743, 70.25207, 300)).toBe("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=53.087&lon=70.252&altitude=300");
    expect(forecastUrl(53.08743, 70.25207, 299.6)).toContain("&altitude=300");
  });

  it("has a place on the map for every day trip, and for the one on the homepage", () => {
    const trips = SPOTS.filter((s) => s.kind === "trip");
    expect(trips.map((s) => s.id)).toEqual(["burabay", "korgalzhyn", "alzhir"]);
    expect(trips.every((s) => s.lat !== undefined && s.lng !== undefined)).toBe(true);
    expect(trips).toContain(spotById(HOME_DAY_TRIP));
  });
});

describe("MET Norway sunrise and sunset", () => {
  const answer = { properties: { body: "Sun", sunrise: { time: "2026-12-29T08:18+05:00", azimuth: 127.63 }, sunset: { time: "2026-12-29T16:14+05:00", azimuth: 232.4 } } };

  it("asks for the city's date and UTC offset", () => {
    expect(sunUrl(51.1284, 71.4307, "2026-12-29", "+05:00")).toBe("https://api.met.no/weatherapi/sunrise/3.0/sun?lat=51.128&lon=71.431&date=2026-12-29&offset=%2B05%3A00");
  });

  it("works out the UTC offset from the time zone", () => {
    expect(utcOffset(zone, new Date("2026-12-29T00:00:00Z"))).toBe("+05:00");
    expect(utcOffset("Asia/Kolkata", new Date("2026-12-29T00:00:00Z"))).toBe("+05:30");
    expect(utcOffset("America/New_York", new Date("2026-01-15T12:00:00Z"))).toBe("-05:00");
    expect(utcOffset("UTC", new Date("2026-12-29T00:00:00Z"))).toBe("+00:00");
  });

  it("reads the times; nothing when one is missing", () => {
    expect(parseSun(answer)).toEqual({ sunrise: "2026-12-29T08:18+05:00", sunset: "2026-12-29T16:14+05:00" });
    expect(parseSun({ properties: { sunrise: null, sunset: { time: "2026-12-29T16:14+05:00" } } })).toBeNull();
    expect(parseSun({})).toBeNull();
    expect(parseSun(null)).toBeNull();
  });

  it("writes the times on a 24-hour clock in the city's time", () => {
    expect(clockTime("2026-12-29T08:18+05:00", "en", zone)).toBe("08:18");
    expect(clockTime("2026-12-29T16:14+05:00", "ru", zone)).toBe("16:14");
    expect(clockTime("2026-12-29T16:14+05:00", "zh-Hans", zone)).toBe("16:14");
  });

  it("names the site in every call: MET refuses calls without it", async () => {
    const names: (string | null)[] = [];
    vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
      names.push(new Headers(init?.headers).get("User-Agent"));
      return url.includes("/sunrise/") ? Response.json(answer) : Response.json({ properties: { timeseries: [{ time: "2026-12-29T07:00:00Z", data: { instant: { details: { air_temperature: -4.6 } }, next_1_hours: { summary: { symbol_code: "partlycloudy_day" } } } }] } });
    });
    expect(await sunToday(51.1284, 71.4307, zone)).toEqual({ sunrise: "2026-12-29T08:18+05:00", sunset: "2026-12-29T16:14+05:00" });
    expect(await weather(53.08743, 70.25207, zone)).toEqual({ now: { tempC: -5, symbol: "partlycloudy" }, days: [] });
    expect(names).toEqual(["bestinastana.com https://bestinastana.com", "bestinastana.com https://bestinastana.com"]);
  });

  it("gives nothing when MET can't be reached, so the pages still work", async () => {
    vi.stubGlobal("fetch", async () => new Response("busy", { status: 503 }));
    expect(await sunToday(51.1284, 71.4307, zone)).toBeNull();
    expect(await weather(53.08743, 70.25207, zone)).toBeNull();
  });
});

describe("YouTube-style counts", () => {
  // Russian puts a no-break space before "тыс.".
  const plain = (s: string) => s.replace(/\s/g, " ");

  it("shows small counts in full", () => {
    expect(compactCount(212, "en")).toBe("212");
    expect(compactCount(212, "ru")).toBe("212");
    expect(compactCount(212, "zh")).toBe("212");
  });

  it("shortens big counts to 3 figures and never rounds up", () => {
    expect(compactCount(51499, "en")).toBe("51.4K");
    expect(compactCount(1999, "en")).toBe("1.99K");
    expect(compactCount(999999, "en")).toBe("999K");
    expect(plain(compactCount(51499, "ru"))).toBe("51,4 тыс.");
    expect(compactCount(51499, "zh")).toBe("5.14万");
  });
});
