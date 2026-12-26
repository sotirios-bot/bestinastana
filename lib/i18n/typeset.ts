/**
 * Line-break fixes for text on the page, in every language: names and numbers
 * never split across two lines. In Russian a short word such as "в" or
 * "на" stays on the line of the word after it. Running it twice changes nothing.
 */
const NBSP = "\u00a0";
const NB_HYPHEN = "\u2011";
const WORD_JOINER = "\u2060";

const RULES: [RegExp, string][] = [
  // "Best in Astana", "Best in Kazakhstan"
  [/\bBest in (?=\p{Lu})/gu, `Best${NBSP}in${NBSP}`],
  // A number and its unit: "23 °C", "15.4 km", "2.39 million"
  [/(?<=\d) (?=(?:°C|°|km|км|m|м|mm|мм|min|мин|million|млн)(?!\p{L}))/gu, NBSP],
  // Thousands in Russian: "327 000"
  [/(?<=\d) (?=\d{3}(?!\d))/gu, NBSP],
  // A range: "25–27 °C", "5–10 minutes"
  [/(?<=\d)–(?=\d)/gu, `–${WORD_JOINER}`],
  // Russian: в, на, для... go with the next word
  [/(?<=(?:^|[\s(«"„])(?:в|во|и|с|со|к|ко|о|об|у|а|на|по|за|от|до|из|не|но|для|при|без|над|под)) /giu, NBSP],
  // "Astana-1", "#14-04", "YouTube-канал" and "20-летие" do not break at the hyphen
  [/(?<=[\p{L}\d])-(?=\d)|(?<=[A-Za-z\d])-(?=\p{Script=Cyrillic})/gu, NB_HYPHEN],
];

export function typeset(text: string): string {
  return RULES.reduce((s, [pattern, to]) => s.replace(pattern, to), text);
}
