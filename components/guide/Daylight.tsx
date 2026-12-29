import { Sunrise } from "lucide-react";
import { clockTime, sunToday } from "@/lib/data/sun";
import { LANGUAGE_TAG } from "@/lib/i18n/locales";
import type { Translator } from "@/lib/i18n/messages";

/** "Daylight in Astana today: 08:18 to 16:14", from MET Norway. Nothing when the service can't be reached. */
export async function Daylight({ lat, lng, timeZone, cityName, t }: { lat: number; lng: number; timeZone: string; cityName: string; t: Translator }) {
  const sun = await sunToday(lat, lng, timeZone);
  if (!sun) return null;
  const tag = LANGUAGE_TAG[t.locale];
  return (
    <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="inline-flex items-center gap-2 text-lg font-bold">
        <Sunrise className="h-5 w-5 shrink-0" aria-hidden="true" />
        {t("guide.daylight", { city: cityName, from: clockTime(sun.sunrise, tag, timeZone), to: clockTime(sun.sunset, tag, timeZone) })}
      </span>
      <span className="text-sm text-navy/80">{t("guide.daylightCredit")}</span>
    </p>
  );
}
