/**
 * Simplified Chinese translation of the English file of the same name.
 * Machine-drafted: a native speaker reviews it before launch (docs/OPEN_ITEMS.md).
 */
import type { CityFacts } from "@/content/types";

export const FACTS: CityFacts = {
  population: {
    value: "171 万",
    asOf: "2026年11月1日",
    source: "https://stat.gov.kz/en/region/astana/",
  },
  area: {
    value: "797 平方公里",
    source: "https://stat.gov.kz/upload/iblock/74f/5lnvcljfixkpv2hh5sdd84aoffycnfmh/%D0%95-03-%D0%93%20%28%D0%B0%D0%BD%D0%B3%29.pdf",
  },
  timeline: [
    { year: "1830", emoji: "🏰", title: "阿克莫拉要塞", text: "在茫茫草原中，**伊希姆河（Esil）**畔建起了**阿克莫拉要塞**。要塞周围逐渐形成一座商业小城。", photo: "history-fortress" },
    { year: "1961 · 1992", emoji: "🌾", title: "切利诺格勒，后改名阿克莫拉", text: "20世纪50年代，约**27万人**来到这一地区开垦草原，也就是**“处女地”**。1961年城市命名为**切利诺格勒**，1992年改称**阿克莫拉**。", photo: "history-tselinograd" },
    { year: "1997", emoji: "🧳", title: "迁都", text: "1997年12月10日，**首都从阿拉木图迁到这里**。当时全城人口不到32.7万。", photo: "history-capital" },
    { year: "1998", emoji: "✍️", title: "阿斯塔纳", text: "1998年5月6日，阿克莫拉更名为**阿斯塔纳**。从2001年起，河流**左岸**原本空旷的草原上建起了新的市中心。", photo: "history-left-bank" },
    { year: "2017", emoji: "🌐", title: "2017年世博会", text: "阿斯塔纳举办国际展览 **EXPO 2017**。展区中心是**努尔阿列姆（Nur Alem）**，一座高80米的玻璃球体建筑。", photo: "history-expo" },
    { year: "2019 · 2022", emoji: "🔄", title: "努尔苏丹，又回到阿斯塔纳", text: "2019年3月，城市更名为**努尔苏丹**。2022年9月，恢复原名**阿斯塔纳**。", photo: "history-nur-sultan" },
    { year: "今天", emoji: "🌆", title: "今天的阿斯塔纳", text: "**世界上最年轻的首都之一**，人口超过**170万**。2026年5月，**轻轨（LRT）**开通，列车无人驾驶。", photo: "history-today" },
  ],
};
