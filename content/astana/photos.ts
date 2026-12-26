import type { Photo } from "../types";

/**
 * Free-licensed photos from Wikimedia Commons, saved in public/photos.
 * Keyed by spot id, stay-area slug or history milestone. Photos under CC BY or
 * CC BY-SA show their author and licence, linked to the Commons page, as those
 * licences ask. CC0 and public-domain photos need no credit, so they show none.
 * A replaced photo needs a new file name: the image cache keys on the address.
 */
export const PHOTOS: Record<string, Photo> = {
  "airport": { src: "/photos/astana-airport.jpg", credit: "DS28", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Nursultan_airport_(NQZ_-_UACC)_international_terminal_20220323.jpg" },
  "ak-orda": { src: "/photos/ak-orda.jpg", credit: "jtstewart", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Astana_DSC04160_(7709718350).jpg", position: "center top" },
  "alzhir": { src: "/photos/alzhir.jpg", credit: "Tosa1", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:%D0%90%D1%80%D0%BA%D0%B0_%D1%81%D0%BA%D0%BE%D1%80%D0%B1%D0%B8_%D0%B2_%D1%81%D0%B5%D0%BB%D0%B5_%D0%90%D0%BA%D0%BC%D0%BE%D0%BB.jpg", position: "center 25%" },
  "astana-1": { src: "/photos/astana-1.jpg", credit: "Fuwuyuan", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Astana_Railway_Station.jpg" },
  "astana-opera": { src: "/photos/astana-opera.jpg", credit: "Nikolamikovic82", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:The_State_Opera_and_Ballet_Theatre_%E2%80%9CAstana_Opera%E2%80%9D.jpg", position: "center 46%" },
  "atameken": { src: "/photos/atameken.jpg", credit: "Toshishiro", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:%D0%AD%D1%82%D0%BD%D0%BE-%D0%BC%D0%B5%D0%BC%D0%BE%D1%80%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%9A%D0%B0%D1%80%D1%82%D0%B0_%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D1%82%D0%B0%D0%BD%D0%B0_%D0%90%D1%82%D0%B0%D0%BC%D0%B5%D0%BA%D0%B5%D0%BD%C2%BB.JPG", position: "center 75%" },
  "baiterek": { src: "/photos/baiterek.jpg", credit: "Quarot", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Baiterek_August.jpg", position: "center 14%" },
  "botanical-garden": { src: "/photos/botanical-garden.jpg", credit: "Matti Blume", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Botanical_garden,_Astana_(P1190700).jpg" },
  "burabay": { src: "/photos/burabay.jpg", credit: "Dots foto", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%D0%96%D1%83%D0%BC%D0%B1%D0%B0%D0%BA%D1%82%D0%B0%D1%81_%D0%B8_%D0%9E%D0%BA%D0%B6%D0%B5%D1%82%D0%BF%D0%B5%D1%81.jpg" },
  "central-park": { src: "/photos/astana-central-park.jpg", credit: "Alex J. Butler", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Astana_SAM_0030_(14933950199).jpg" },
  "esil-embankment": { src: "/photos/esil-embankment.jpg", credit: "jtstewart", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Astana_DSC04361_(7711351702).jpg" },
  "expo": { src: "/photos/expo.jpg", credit: "颲風", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Expo_2017_EXPO_Park.jpg", position: "center 35%" },
  "grand-mosque": { src: "/photos/grand-mosque.jpg", credit: "Lucha", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Astana_Grand_Mosque_-_main_prayer_hall_decorations.jpg" },
  "hazret-sultan": { src: "/photos/hazret-sultan.jpg", credit: "Сергей Марцынюк", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0,_%D0%9C%D0%B5%D1%87%D0%B5%D1%82%D1%8C_%D0%A5%D0%B0%D0%B7%D1%80%D0%B5%D1%82_%D0%A1%D1%83%D0%BB%D1%82%D0%B0%D0%BD_-_panoramio_(1).jpg", position: "center 60%" },
  "history-capital": { src: "/photos/history-capital.jpg", credit: "Alex J. Butler", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Astana_SAM_0036_(15120260212).jpg" },
  "history-expo": { src: "/photos/history-expo.jpg", credit: "Vadimure", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Storm_over_Astana_1.jpg", position: "left center" },
  "history-fortress": { src: "/photos/history-fortress.jpg", credit: "Unknown author", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Akmolinsk_Fortress_Map.jpg" },
  "history-left-bank": { src: "/photos/history-left-bank.jpg", credit: "Sofi Kan", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:ASTANA_love_park_2005.JPG" },
  "history-nur-sultan": { src: "/photos/history-nur-sultan.jpg", credit: "Vyacheslav Bukharov", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Astana-2021-10_-_30.jpg", position: "left center" },
  "history-today": { src: "/photos/history-today.jpg", credit: "Vyacheslav Bukharov", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Astana_light_metro_(2026-07-18)_-_4.jpg" },
  "history-tselinograd": { src: "/photos/history-tselinograd.jpg", credit: "Post of the Soviet Union (A. Zavyalov)", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:The_Soviet_Union_1962_CPA_2757_stamp_(Surveyor_in_Front_of_Map_with_Tractors).jpg" },
  "independence-square": { src: "/photos/independence-square.jpg", credit: "Bernard Gagnon", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Kazakh_Eli_Monument_01.jpg" },
  "khan-shatyr": { src: "/photos/khan-shatyr.jpg", credit: "Quarot", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Khan_Shatyr.jpg" },
  "korgalzhyn": { src: "/photos/korgalzhyn.jpg", credit: "Dildakhmet", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sunset_in_Korgalzhyn_Nature_Reserve.jpg" },
  "left-bank": { src: "/photos/left-bank.jpg", credit: "Bgag", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Buildings_in_Astana.jpg" },
  "national-museum": { src: "/photos/national-museum.jpg", credit: "Мазур Владимир", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9_%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D1%82%D0%B0%D0%BD%D0%B0_2017_3.jpg", position: "center 55%" },
  "nur-alem": { src: "/photos/nur-alem.jpg", credit: "Шалкер Гам", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%D0%AD%D0%BA%D1%81%D0%BF%D0%BE-%D0%BF%D0%B0%D1%80%D0%BA.jpg", position: "center 20%" },
  "nurly-zhol": { src: "/photos/nurly-zhol.jpg", credit: "Randwick", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Astana_Nurly_Jol_2018.jpg", position: "center 70%" },
  "old-centre": { src: "/photos/old-centre.jpg", credit: "Yakov Fedorov", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pioneers_House_Nur-Sultan.jpg" },
  "palace-of-peace": { src: "/photos/palace-of-peace.jpg", credit: "jtstewart", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Astana_DSC04116_(7709631558).jpg" },
};
