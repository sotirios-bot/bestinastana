/**
 * LRT and bus facts for the homepage and the Getting around page.
 * The LRT (light rail, "Tarlan Astana") opened in May 2026: 22.4 km and 18
 * stations (qazinform.com/news/tarlan-astana-lrt-sees-over-70000-daily-users-883c43).
 * Astana has no metro; the names here match Best in Almaty's, so a fix there
 * can be copied over.
 * Station names in three languages: the LRT map on visitastana.kz/en/information/airport/.
 * Its points were used to work out the sights near each station.
 * Hours: the city transport company (CTS) in Kazinform, 14 Sep 2026
 * (inform.kz/ru/pochemu-tarlan-astana-ne-otpravlyaetsya-s-kazhdoy-stantsii-do-2300-cts-cf8913fd):
 * the last trains reach both ends of the line at 23:00.
 * Buses 10 and 12: visitastana.kz/en/about-city/information-for-tourists/, an
 * older page, so the site says to check them in 2GIS. Their last stop,
 * Astana-1, is from 2GIS.
 * Bus 501: CTS in Kazinform, 3 Oct 2024 (inform.kz/ru/dva-novih-ekspress-marshruta-zapustyat-v-astane-8e39b0),
 * and its Turan Avenue stops in CTS's news of 17 Jul 2026
 * (cts.gov.kz/ru/press-center/news/izmenen-poryadok-ostanovki-obshchestvennogo-transporta-na-ostanovochnykh-punktakh-bts-the-square-i-b/).
 * No fares: they change.
 */

type Text = { en: string; ru: string; zh: string };

export interface MetroStation {
  /** Latin name, as used in English. */
  en: string;
  ru: string;
  kk: string;
  /** Sights within about 1 km (straight line, from the official coordinates), to help visitors pick a station. */
  near?: Text;
}

export const METRO = {
  lengthKm: 22.4,
  hours: "06:00–23:00",
  /** From the airport to Nurly Zhol railway station. */
  stations: [
    { en: "Airport", ru: "Аэропорт", kk: "Әуежай", near: { en: "Terminals 1 and 2", ru: "Терминалы 1 и 2", zh: "1号和2号航站楼" } },
    { en: "Atameken", ru: "Атамекен", kk: "Атамекен" },
    { en: "Esil", ru: "Есиль", kk: "Есіл" },
    { en: "Mangilik El", ru: "Мангилик Ел", kk: "Мәңгілік Ел" },
    { en: "Astana Zhuldyz", ru: "Астана Жулдызы", kk: "Астана Жұлдызы", near: { en: "Grand Mosque", ru: "Главная мечеть", zh: "大清真寺" } },
    { en: "Nura", ru: "Нура", kk: "Нұра" },
    { en: "University", ru: "Университет", kk: "Университет", near: { en: "Nur Alem and EXPO", ru: "Нур Алем и EXPO", zh: "努尔阿列姆、世博园" } },
    { en: "Uly Dala", ru: "Улы Дала", kk: "Ұлы Дала" },
    { en: "Astana Arena", ru: "Астана Арена", kk: "Астана Арена", near: { en: "Botanical Garden", ru: "Ботанический сад", zh: "植物园" } },
    { en: "Martial Arts Centre", ru: "Дворец единоборств", kk: "Жекпе-жек сарайы" },
    { en: "Syganak", ru: "Сыганак", kk: "Сығанақ" },
    { en: "Baiterek", ru: "Байтерек", kk: "Бәйтерек", near: { en: "Baiterek Tower", ru: "Монумент «Байтерек»", zh: "巴伊杰列克塔" } },
    { en: "House of Ministries", ru: "Дом министерств", kk: "Министрліктер үйі", near: { en: "Ak Orda", ru: "Акорда", zh: "总统府" } },
    { en: "National Museum", ru: "Национальный музей", kk: "Ұлттық мұражай", near: { en: "Museum, Kazakh Eli, Pyramid", ru: "Музей, Казак Ели, Пирамида", zh: "博物馆、哈萨克埃利、“金字塔”" } },
    { en: "Theatre", ru: "Театр", kk: "Театр" },
    { en: "Mynjyldyk Alley", ru: "Аллея Мыңжылдық", kk: "Мыңжылдық аллеясы" },
    { en: "Zhibek Zholy", ru: "Жибек Жолы", kk: "Жібек жолы" },
    { en: "Nurly Zhol", ru: "Нурлы Жол", kk: "Нұрлы жол", near: { en: "Railway station", ru: "Железнодорожный вокзал", zh: "火车站" } },
  ] satisfies MetroStation[],
};

export interface BusRoute {
  number: string;
  emoji: string;
  /** Where it goes, in a few words. */
  route: Text;
  /** Why a visitor would take it. */
  note: Text;
  /** Not fully confirmed by a current official source: shown with "check in 2GIS". */
  check?: boolean;
}

export const BUSES: BusRoute[] = [
  {
    number: "10",
    emoji: "✈️",
    route: { en: "Airport → centre → Astana-1 station", ru: "Аэропорт → центр → вокзал Астана-1", zh: "机场 → 市中心 → 阿斯塔纳-1 火车站" },
    note: { en: "About 40 minutes to the centre", ru: "До центра около 40 минут", zh: "到市中心约 40 分钟" },
    check: true,
  },
  {
    number: "12",
    emoji: "✈️",
    route: { en: "Airport → centre → Astana-1 station", ru: "Аэропорт → центр → вокзал Астана-1", zh: "机场 → 市中心 → 阿斯塔纳-1 火车站" },
    note: { en: "About 40 minutes to the centre", ru: "До центра около 40 минут", zh: "到市中心约 40 分钟" },
    check: true,
  },
  {
    number: "501",
    emoji: "✈️",
    route: { en: "Airport → Turan Avenue, Left Bank", ru: "Аэропорт → проспект Туран, левый берег", zh: "机场 → 左岸图兰大街（Turan）" },
    note: { en: "Express bus", ru: "Экспресс-автобус", zh: "快速公交" },
  },
];

/** Apps for getting around, as named by visitastana.kz. */
export const TRANSIT_APPS = [
  { name: "Avtobys", emoji: "🚌", url: "https://avtobys.kz", what: { en: "Bus routes", ru: "Маршруты автобусов", zh: "公交线路" } },
  { name: "2GIS", emoji: "🗺️", url: "https://2gis.kz/astana", what: { en: "Maps, routes and stops", ru: "Карта, маршруты и остановки", zh: "地图、线路和车站" } },
  { name: "Yandex Go", emoji: "🚕", url: "https://taxi.yandex.kz", what: { en: "Taxi, fixed price", ru: "Такси, цена заранее", zh: "打车，价格固定" } },
  { name: "inDrive", emoji: "🤝", url: "https://indrive.com", what: { en: "Taxi, you offer a price", ru: "Такси, вы предлагаете цену", zh: "打车，自己出价" } },
];
