import { defineCity } from "./schema";

/**
 * Best in Astana. Values marked TBD are null until the owner supplies them
 * (see docs/OPEN_ITEMS.md).
 */
export default defineCity({
  slug: "astana",
  name: "Astana",
  localNames: { ru: "Астана", zh: "阿斯塔纳", kk: "Астана" },
  brandName: "Best in Astana",
  domain: "bestinastana.com",
  aliases: ["www.bestinastana.com"],
  defaultLocale: "en",
  // English at the root; Russian at /ru and Simplified Chinese at /zh (same slugs).
  locales: ["en", "ru", "zh"],
  currency: "KZT",
  whatsapp: "77754227619", // Our WhatsApp number, digits only: +7 775 422 76 19
  timezone: "Asia/Almaty", // Astana's zone too: all of Kazakhstan has had one time (UTC+5) since 1 March 2024
  // Baiterek, in the middle of the Left Bank: visitastana.kz/en/about-city/what-to-see/monument-astana-bayterek
  map: { center: [71.4307, 51.1284], zoom: 14 },
  bounds: [71.2, 50.98, 71.8, 51.3],
  brandColor: "#FF8A3D",
  accentColor: "#2D1320",
  channelName: "Best in Kazakhstan",
  channelHandle: "@Bestinkz",
  youtubeChannelId: "UCK4EnudP5S-q_ckj2OJONHQ", // Best in Kazakhstan (@bestinkz): its newest uploads fill the video sections
  social: { youtube: "https://www.youtube.com/@bestinkz", tiktok: "https://www.tiktok.com/@bestinkz", beehiiv: null, instagram: null }, // beehiiv, instagram: TBD
  // The owner, as on xyzlab.com (company line in its footer, UEN in its terms).
  legalEntity: {
    name: "XYZ Lab Pte. Ltd.",
    registration: "UEN 202210553G",
    address: "160 Robinson Road, #14-04, Singapore Business Federation Center, Singapore 068914",
    url: "https://xyzlab.com",
    email: "hello@xyzlab.com",
  },
  partner: { name: "Mytheon Technologies", url: "https://www.mytheon.co/" },
  legalDraft: true,
  gtmId: "GTM-M4KFVL9J", // Google Tag Manager: loads on every page unless the visitor turned analytics off
  ga4Id: null, // TBD
});
