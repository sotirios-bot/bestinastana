# Open items

Each item names the env var or config value that holds its placeholder.

## Settings, keys and people

| Item | Placeholder | Status |
|---|---|---|
| Domain bestinastana.com | `domain` in `config/cities/astana.ts` | Connected. Vercel sends visitors from bestinastana.com to www.bestinastana.com, but the site's own links and the sitemap say bestinastana.com. Owner to pick one |
| Our WhatsApp number (Contact, Advertise and the brief form) | `whatsapp` in `config/cities/astana.ts` | Set: +7 775 422 76 19, the same number as on Best in Almaty |
| YouTube channel for the latest videos | `youtubeChannelId` in `config/cities/astana.ts` | Set: `UCK4EnudP5S-q_ckj2OJONHQ` (@bestinkz). New uploads show on the site within about half an hour |
| YouTube Data API key (the lists of videos) | `YOUTUBE_API_KEY` | Set in Vercel by the owner. YouTube's rules for sites with a key are the reason for the YouTube lines in the Terms and Privacy pages: keep them |
| YouTube and TikTok links | `social.*` | Set: @bestinkz |
| Partner link in the footer (Mytheon Technologies) | `partner.url` in `config/cities/astana.ts` | Set: https://www.mytheon.co/ |
| Instagram and newsletter links | `social.*` | TBD |
| Google Tag Manager | `gtmId` | Set: `GTM-M4KFVL9J`. It loads on every page. There is no cookie banner: visitors can turn analytics off on the Privacy page |
| GA4 | `ga4Id` | TBD: add GA4 as a tag inside the container |
| Google Maps JavaScript API key (+ optional map ID) | `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID` | TBD. Maps work without a key, but Google dims them and adds a watermark |
| IndexNow key (tells Bing, Yandex and others about new pages at once) | `INDEXNOW_KEY` | TBD: a new key for this domain, any 32 letters and digits. Then add the site to Bing Webmaster Tools |
| Brand files | `/public/brand/` and `components/brand/BrandMark.tsx` | Placeholders in the new colours. Owner to supply the artwork |
| Photos | `content/astana/photos.ts`, `public/photos/` | Free-licence photos from Wikimedia Commons, credited on each photo unless the licence needs none. Swap in the channel's own photos any time |
| Photos of modern buildings and monuments: is a free licence from the photographer enough in Kazakhstan, or may the architect or sculptor object? | `content/astana/photos.ts` | Lawyer |
| Legal pages review: XYZ Lab Pte. Ltd. (Singapore) runs the site, Singapore law, the PDPA. Does Kazakh law apply too? | `content/legal/en/` (`legalDraft: true`), company details in `legalEntity` | Lawyer |
| Analytics without a cookie banner (opt-out on the Privacy page): enough for the PDPA? What about visitors from the EU or UK? | `content/legal/en/privacy.md` | Lawyer |
| YouTube embeds: cookie consent before playback? | `content/legal/en/privacy.md` | Lawyer |
| Russian and Chinese text | `messages/{ru,zh}.json`, `content/astana/{ru,zh}/` | Translated. Native speakers to review before launch |
| Booking links on Day trips | `BOOKING_PLATFORMS` in `content/astana/guides.ts` | Plain links, no commission. Owner to decide on affiliate programmes. Klook is left out: we found no Astana page there |
| Kazakh version (/kk) | add `"kk"` to `locales` in `config/cities/astana.ts`, plus `messages/kk.json` and `content/astana/kk/` | Later |
| Launch date | | TBD |

## Facts to confirm before launch

Every fact comes from an official source, noted next to it in the code. These are the ones that still need a second look.

| Fact | Where | What is missing |
|---|---|---|
| Buses 10 and 12 from the airport | `BUSES` in `content/astana/transit.ts` (`check: true`), the buses and airport sections of `guides-text.ts` | The city's tourism site names them on an older page; their last stop, Astana-1, is from 2GIS. No current official page found, so the site says to check them in 2GIS |
| Buses between the Left Bank and the old centre, and between the two stations | `BUSES` in `content/astana/transit.ts` | No current official source found, so none is listed. The site points to 2GIS and Avtobys |
| Atameken opening times | `atameken` in `content/astana/guides.ts` | Not published. The site says to check before you go |
| Astana-1 station on the map | `astana-1` in `content/astana/neighbourhoods.ts` | No official coordinates: the point is the station building, read from the map |
| Average temperatures and rain | `CLIMATE` in `content/astana/guides.ts` | Worked out from Astana's daily weather records in NOAA's public archive, 1976–2005, the last years without gaps. They are close to the figures in the city's General Plan. The World Meteorological Organization's page only has older ones, sent in 2001. Replace with the published 1991–2020 averages when we have them |
| Clothes for the mosques | `hazret-sultan`, `grand-mosque` in `guides-text.ts` | No official dress code found, so the site gives none |
| visitastana.kz | most sources in `content/astana/guides.ts` | Our main source. Its pages don't name who runs it, and two of its pages (the embankment and the Atyrau Bridge) describe the city of Atyrau instead, so their text was not used. Ask the city's tourism office to confirm |
| Guide facts (sights, day trips, transport, weather) | `content/astana/guides.ts`, `guides-text.ts` | Checked December 2026 against visitastana.kz, gov.kz, stat.gov.kz and Qazinform. Re-check once a year |
