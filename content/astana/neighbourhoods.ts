import type { NeighbourhoodSeed } from "../types";

/**
 * Astana's best-known visitor areas, with approximate centre points (public
 * geography, not business data): the point of the main sight there on
 * visitastana.kz, or the LRT station. The Where to stay page shows them on
 * its map (STAY_AREAS and OTHER_AREAS in guides.ts).
 */
export const ASTANA_NEIGHBOURHOODS: NeighbourhoodSeed[] = [
  { slug: "left-bank", name: "Left Bank", lng: 71.4307, lat: 51.1284, note: "The new centre around Baiterek and Nurzhol Boulevard, with Khan Shatyr at one end and Ak Orda at the other.", popular: true, tagline: "The new centre, around Baiterek", bestFor: "First-time visitors, sightseeing, business trips" },
  { slug: "old-centre", name: "Old centre (Right Bank)", lng: 71.4225, lat: 51.1621, note: "The older city across the river, with Soviet-era streets, merchants' houses, local markets and the pedestrian Arbat.", popular: true, tagline: "The older city, across the river", bestFor: "Local life, cafés, walks by the river" },
  { slug: "expo", name: "EXPO area", lng: 71.4163, lat: 51.0892, note: "The modern blocks around the Nur Alem sphere, built for EXPO 2017.", popular: true, tagline: "Modern blocks around the Nur Alem sphere", bestFor: "Exhibitions and events, a stay between the airport and the centre" },
  { slug: "nurly-zhol", name: "Nurly Zhol station", lng: 71.529, lat: 51.1121, note: "The new railway station in the east of the city, at the end of the LRT line.", tagline: "The new railway station, on the LRT", bestFor: "Train travellers" },
  // Not on visitastana.kz or the LRT map: the station building, read from the map (approximate).
  { slug: "astana-1", name: "Astana-1 station", lng: 71.409, lat: 51.1953, note: "The old railway station in the north of the city.", tagline: "The old railway station", bestFor: "Train travellers" },
  { slug: "airport", name: "Airport", lng: 71.4588, lat: 51.028, note: "The area around the airport, in the south of the city.", tagline: "Handy for flights", bestFor: "Early flights and late arrivals" },
  { slug: "khan-shatyr", name: "Khan Shatyr", lng: 71.4037, lat: 51.1327, note: "The streets around the giant tent, with the Astana Opera a short walk away.", bestFor: "Shopping, opera and ballet, families" },
  { slug: "independence-square", name: "Independence Square", lng: 71.4699, lat: 51.1223, note: "The wide square with the Kazakh Eli monument, close to the Pyramid, the National Museum and the Hazret Sultan Mosque.", bestFor: "Museums and landmarks" },
  { slug: "central-park", name: "Central Park", lng: 71.419, lat: 51.1529, note: "The big park on the river, linked to the old centre by the Atyrau footbridge.", bestFor: "Families, running, cycling" },
  { slug: "botanical-garden", name: "Botanical Garden", lng: 71.4146, lat: 51.1063, note: "The garden and the streets around the Astana Arena stadium.", bestFor: "Walks, football matches, families" },
  { slug: "mangilik-el", name: "Mangilik El Avenue", lng: 71.4302, lat: 51.1043, note: "The wide avenue south of the centre, with a white triumphal arch 20 m high.", bestFor: "Architecture, business trips" },
  { slug: "grand-mosque", name: "Grand Mosque", lng: 71.409, lat: 51.0712, note: "The southern part of Mangilik El Avenue, around the largest mosque in the country.", bestFor: "Quiet stays, longer visits" },
];
