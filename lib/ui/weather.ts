import { weatherKind } from "@/lib/data/weather";
import type { MessageKey, Translator } from "@/lib/i18n/messages";

const SKY_EMOJI: Record<string, string> = { thunder: "⛈️", sleet: "🌨️", snow: "❄️", rain: "🌧️", fog: "🌫️", clear: "☀️", fair: "🌤️", partlycloudy: "⛅", cloudy: "☁️" };

/** A MET weather symbol in words (in the page's language) and as an emoji. null for a symbol we don't know. */
export function sky(t: Translator, symbol: string): { label: string; emoji: string } | null {
  const k = weatherKind(symbol);
  return k ? { label: t(`about.sky.${k}` as MessageKey), emoji: SKY_EMOJI[k] } : null;
}

/** "+3°", "-5°", "0°". */
export const deg = (c: number) => `${c > 0 ? "+" : ""}${c}°`;
