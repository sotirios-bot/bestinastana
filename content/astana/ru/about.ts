/**
 * Russian translation of the English file of the same name.
 * Machine-drafted: a native speaker reviews it before launch (docs/OPEN_ITEMS.md).
 */
import type { CityFacts } from "@/content/types";

export const FACTS: CityFacts = {
  population: {
    value: "1,71 млн",
    asOf: "1 ноября 2026 г.",
    source: "https://stat.gov.kz/en/region/astana/",
  },
  area: {
    value: "797 км²",
    source: "https://stat.gov.kz/upload/iblock/74f/5lnvcljfixkpv2hh5sdd84aoffycnfmh/%D0%95-03-%D0%93%20%28%D0%B0%D0%BD%D0%B3%29.pdf",
  },
  timeline: [
    { year: "1830", emoji: "🏰", title: "Акмолинская крепость", text: "На **реке Есиль (Ишим)**, посреди степи, строят **Акмолинскую крепость**. Вокруг неё вырастает торговый город.", photo: "history-fortress" },
    { year: "1961 · 1992", emoji: "🌾", title: "Целиноград, затем Акмола", text: "В 1950-е годы осваивать степные земли, **целину**, в область приезжает около **270 000 человек**. В 1961 году город называют **Целиноградом**. В 1992 году он становится **Акмолой**.", photo: "history-tselinograd" },
    { year: "1997", emoji: "🧳", title: "Перенос столицы", text: "10 декабря 1997 года **столица переезжает сюда из Алматы**. В городе живёт чуть меньше 327 000 человек.", photo: "history-capital" },
    { year: "1998", emoji: "✍️", title: "Астана", text: "6 мая 1998 года Акмолу переименовывают в **Астану**. С 2001 года на **левом берегу** реки, где раньше была открытая степь, растёт новый центр.", photo: "history-left-bank" },
    { year: "2017", emoji: "🌐", title: "Выставка EXPO 2017", text: "Астана принимает международную выставку **EXPO 2017**. В её центре стоит **Нур Алем**, стеклянный шар высотой 80 м.", photo: "history-expo" },
    { year: "2019 · 2022", emoji: "🔄", title: "Нур-Султан и снова Астана", text: "В марте 2019 года город переименовывают в **Нур-Султан**. В сентябре 2022 года ему возвращают имя **Астана**.", photo: "history-nur-sultan" },
    { year: "Сегодня", emoji: "🌆", title: "Астана сегодня", text: "Одна из **самых молодых столиц мира**, где живёт больше **1,7 млн человек**. В мае 2026 года открылась линия легкорельсового транспорта, **LRT**, с поездами без машиниста.", photo: "history-today" },
  ],
};
