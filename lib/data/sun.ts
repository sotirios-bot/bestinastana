import "server-only";
import { cacheLife } from "next/cache";
import { MET_USER_AGENT } from "./weather";

/**
 * Today's sunrise and sunset from MET Norway's free Sunrise API (no key; same
 * terms and credit as the weather). Read again every hour, so the times move on
 * to the new day soon after midnight.
 */
export interface SunTimes {
  /** ISO time with the city's UTC offset, e.g. "2026-12-29T08:18+05:00". */
  sunrise: string;
  sunset: string;
}

/** The zone's offset from UTC at that moment ("+05:00"), the form MET's `offset` takes. */
export function utcOffset(timeZone: string, at: Date): string {
  const name = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" }).formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "";
  const m = /([+-])(\d{2}):?(\d{2})?/.exec(name);
  return m ? `${m[1]}${m[2]}:${m[3] ?? "00"}` : "+00:00";
}

/** Reads MET's answer. null when a time is missing (MET gives null on days the sun doesn't rise or set). */
export function parseSun(json: unknown): SunTimes | null {
  const p = (json as { properties?: { sunrise?: { time?: string } | null; sunset?: { time?: string } | null } } | null)?.properties;
  const sunrise = p?.sunrise?.time;
  const sunset = p?.sunset?.time;
  return sunrise && sunset ? { sunrise, sunset } : null;
}

export const sunUrl = (lat: number, lng: number, date: string, offset: string) =>
  `https://api.met.no/weatherapi/sunrise/3.0/sun?lat=${lat.toFixed(3)}&lon=${lng.toFixed(3)}&date=${date}&offset=${encodeURIComponent(offset)}`;

/** Cached for an hour. null when the service can't be reached; that answer is kept only a minute. */
export async function sunToday(lat: number, lng: number, timeZone: string): Promise<SunTimes | null> {
  "use cache";
  try {
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
    const res = await fetch(sunUrl(lat, lng, date, utcOffset(timeZone, now)), { headers: { "User-Agent": MET_USER_AGENT }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`MET sunrise ${res.status}`);
    const sun = parseSun(await res.json());
    if (!sun) throw new Error("MET sunrise: no times");
    cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
    return sun;
  } catch {
    cacheLife({ stale: 30, revalidate: 60, expire: 120 });
    return null;
  }
}

/** "08:18", in the city's time. `tag`: a language tag such as "en" or "zh-Hans". */
export const clockTime = (iso: string, tag: string, timeZone: string) =>
  new Intl.DateTimeFormat(tag, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(new Date(iso));
