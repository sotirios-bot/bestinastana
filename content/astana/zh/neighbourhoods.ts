/**
 * Simplified Chinese translation of the English file of the same name.
 * Machine-drafted: a native speaker reviews it before launch (docs/OPEN_ITEMS.md).
 */
import type { NeighbourhoodText } from "@/content/types";

/** Keyed by slug (see ../neighbourhoods.ts). */
export const NEIGHBOURHOODS: Record<string, NeighbourhoodText> = {
  "left-bank": { name: "左岸", note: "以巴伊杰列克塔和努尔若尔林荫道为中心的新城区，一头是“可汗之帐”，另一头是总统府。", tagline: "巴伊杰列克塔周边的新城中心", bestFor: "初次到访、观光、商务出行" },
  "old-centre": { name: "老城中心（右岸）", note: "河对岸较老的城区，有苏联时期的街道、旧时商人的宅院、本地市场和阿尔巴特步行街。", tagline: "河对岸的老城区", bestFor: "体验本地生活、泡咖啡馆、河边散步" },
  expo: { name: "世博园区（EXPO）", note: "努尔阿列姆球体馆周边的现代街区，为2017年世博会而建。", tagline: "努尔阿列姆球体馆周边的现代街区", bestFor: "展会和活动、住在机场与市中心之间" },
  "nurly-zhol": { name: "努尔雷若尔火车站（Nurly Zhol）", note: "城市东部的新火车站，位于轻轨终点。", tagline: "轻轨直达的新火车站", bestFor: "乘火车出行的旅客" },
  "astana-1": { name: "阿斯塔纳-1 火车站", note: "城市北部的老火车站。", tagline: "老火车站", bestFor: "乘火车出行的旅客" },
  airport: { name: "机场", note: "城市南部的机场周边区域。", tagline: "方便赶飞机", bestFor: "赶早班飞机或深夜抵达" },
  "khan-shatyr": { name: "“可汗之帐”周边（Khan Shatyr）", note: "巨型帐篷周围的街区，步行不远就是阿斯塔纳歌剧院。", bestFor: "购物、歌剧和芭蕾、家庭出游" },
  "independence-square": { name: "独立广场", note: "开阔的广场，矗立着哈萨克埃利纪念碑，靠近“金字塔”、国家博物馆和哈兹拉特苏丹清真寺。", bestFor: "博物馆和城市地标" },
  "central-park": { name: "中央公园", note: "河边的大型公园，经阿特劳人行桥与老城中心相连。", bestFor: "家庭、跑步、骑行" },
  "botanical-garden": { name: "植物园", note: "植物园和阿斯塔纳竞技场（Astana Arena）周边的街区。", bestFor: "散步、看足球比赛、家庭出游" },
  "mangilik-el": { name: "曼格利克埃尔大街（Mangilik El）", note: "市中心以南的宽阔大街，街上有一座高20米的白色凯旋门。", bestFor: "建筑、商务出行" },
  "grand-mosque": { name: "大清真寺", note: "曼格利克埃尔大街南段，全国最大的清真寺周边。", bestFor: "安静住宿、较长时间停留" },
};
