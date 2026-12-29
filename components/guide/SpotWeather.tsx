import type { SpotData } from "@/content/types";
import { weather } from "@/lib/data/weather";
import type { Translator } from "@/lib/i18n/messages";
import { deg, sky } from "@/lib/ui/weather";

/**
 * A sight's weather now and tomorrow from MET Norway, at its own height when its
 * facts give one. Nothing when the weather service can't be reached.
 */
export async function SpotWeather({ spot, t, timeZone }: { spot: SpotData; t: Translator; timeZone: string }) {
  if (spot.lat === undefined || spot.lng === undefined) return null;
  const w = await weather(spot.lat, spot.lng, timeZone, spot.altitude);
  if (!w) return null;
  const now = sky(t, w.now.symbol);
  const day = w.days[0];
  const next = day ? sky(t, day.symbol) : null;
  return (
    <div className="mt-4 rounded-2xl bg-yellow-100 px-4 py-3">
      <p className="text-xs font-extrabold uppercase tracking-widest text-coral-700">{t("guide.weatherHere")}</p>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-6 gap-y-1 font-semibold">
        <p>
          {t("guide.weatherNow")} {now && <span aria-hidden="true">{now.emoji}</span>} <span className="text-xl font-extrabold tabular-nums">{deg(w.now.tempC)}</span>
          {now && <span className="text-navy-300"> {now.label}</span>}
        </p>
        {day && (
          <p>
            {t("guide.weatherTomorrow")} {next && <span aria-hidden="true">{next.emoji}</span>} <span className="text-xl font-extrabold tabular-nums">{deg(day.maxC)}</span>{" "}
            <span className="tabular-nums text-navy-300">{deg(day.minC)}</span>
            {next && <span className="sr-only"> {next.label}</span>}
          </p>
        )}
      </div>
      <p className="mt-1 text-xs text-navy-300">{t("guide.weatherCredit")}</p>
    </div>
  );
}
