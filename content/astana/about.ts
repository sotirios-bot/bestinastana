import type { CityFacts } from "../types";

/**
 * Homepage "About Astana" card. Update the population when the Bureau of
 * National Statistics publishes a new figure (stat.gov.kz, region: Astana).
 *
 * Timeline sources:
 * - 1830, 1997, 1998: "History of the city", visitastana.kz/en/about-city/city-stories/
 * - 1961, 1992 and the Virgin Lands: the akimat, gov.kz/org/astana?lang=en
 * - the capital's names and dates: stat.gov.kz, "Regions of Kazakhstan in 2022", preface
 * - 327,000 people in 1997, the left bank, Nur Alem: qazinform.com/news/seven-interesting-facts-about-astana-that-may-surprise-you-d25908
 * - building the left bank from 2001: qazinform.com/news/how-giant-tree-legend-turned-into-reality-in-astana_a3286232
 * - the LRT: qazinform.com/news/nearly-1-mln-passengers-take-astanas-new-lrt-in-first-weeks-5f5dc4
 */
export const CITY_FACTS: CityFacts = {
  population: {
    value: "1.71 million",
    asOf: "1 November 2026",
    source: "https://stat.gov.kz/en/region/astana/",
  },
  area: {
    value: "797 km²",
    // Statistical yearbook "Kazakhstan in 2025", table 1.2, as of 1 January 2026.
    source: "https://stat.gov.kz/upload/iblock/74f/5lnvcljfixkpv2hh5sdd84aoffycnfmh/%D0%95-03-%D0%93%20%28%D0%B0%D0%BD%D0%B3%29.pdf",
  },
  timeline: [
    { year: "1830", emoji: "🏰", title: "Akmola fortress", text: "The **Akmola fortress** is built on the **Esil (Ishim) River**, in the middle of the steppe. A trading town grows around it.", photo: "history-fortress" },
    { year: "1961 · 1992", emoji: "🌾", title: "Tselinograd, then Akmola", text: "In the 1950s about **270,000 people** come to the region to farm the steppe, the **Virgin Lands**. The city is named **Tselinograd** in 1961. In 1992 it becomes **Akmola**.", photo: "history-tselinograd" },
    { year: "1997", emoji: "🧳", title: "The capital moves", text: "On 10 December 1997 the **capital moves here from Almaty**. The city has just under 327,000 people.", photo: "history-capital" },
    { year: "1998", emoji: "✍️", title: "Astana", text: "On 6 May 1998 Akmola is renamed **Astana**. From 2001 a new centre rises on the **left bank** of the river, on what was open grassland.", photo: "history-left-bank" },
    { year: "2017", emoji: "🌐", title: "EXPO 2017", text: "Astana hosts the international exhibition **EXPO 2017**. Its centrepiece is **Nur Alem**, a glass ball 80 m high.", photo: "history-expo" },
    { year: "2019 · 2022", emoji: "🔄", title: "Nur-Sultan, then Astana again", text: "In March 2019 the city is renamed **Nur-Sultan**. In September 2022 it takes back the name **Astana**.", photo: "history-nur-sultan" },
    { year: "Today", emoji: "🌆", title: "Astana today", text: "One of the **world's youngest capitals**, with more than **1.7 million people**. A light rail line with driverless trains, the **LRT**, opened in May 2026.", photo: "history-today" },
  ],
};
