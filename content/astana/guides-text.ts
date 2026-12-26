import type { GuidesText } from "../types";

/**
 * English text for the trip-planning guides. Facts come from the sources
 * listed in guides.ts (sights) or in each section's `sources`. Distances
 * between sights are worked out from the official coordinates (straight
 * line). No prices, no opening hours that change by season unless sourced.
 */
export const GUIDES_EN: GuidesText = {
  spots: {
    // ── In the city ──
    baiterek: {
      name: "Baiterek Tower",
      short: "Baiterek",
      summary: "The symbol of Astana: a 105 m tower shaped like the Tree of Life, with a golden glass ball at the top. A fast lift takes you up for views all around the city.",
      points: [
        "In the old legend, the magic bird Samruk lays a golden egg at the top of the tree. The egg is the sun",
        "The metal frame is 97 m high, for 1997: the year the capital moved here",
        "It stands on Nurzhol Boulevard, the walking street from Khan Shatyr to Ak Orda, with fountains and sculptures",
        "LRT: Baiterek station, about 600 m away",
      ],
    },
    "khan-shatyr": {
      name: "Khan Shatyr",
      summary: "A shopping centre in a giant see-through tent, 150 m high, by the British architect Norman Foster. Guinness World Records lists it as the largest tent in the world.",
      points: [
        "Inside: shops, cinemas, rides, plus a beach with white sand",
        "It stays warm all year: a good stop on a cold day",
        "Opened in 2010. The shape comes from the tents of the steppe nomads",
        "At the west end of Nurzhol Boulevard, 1.9 km from Baiterek",
      ],
    },
    "ak-orda": {
      name: "Ak Orda Presidential Palace",
      short: "Ak Orda",
      summary: "The residence of the President of Kazakhstan: white marble, a blue dome and a golden spire, on the left bank of the Esil River.",
      points: ["A working government building: you see it from the outside", "At the east end of Nurzhol Boulevard, 1.1 km from Baiterek", "LRT: House of Ministries station, about 700 m away"],
    },
    "palace-of-peace": {
      name: "Palace of Peace and Reconciliation",
      short: "The Pyramid",
      summary: "A 63 m pyramid by Norman Foster, finished in 2006 as a meeting place for the world's religions.",
      points: [
        "At the top, a stained-glass window by Brian Clarke shows 130 white doves",
        "Every three years it hosts the Congress of Leaders of World and Traditional Religions",
        "Guided tours every day in Kazakh, Russian and English",
        "LRT: National Museum station, about 750 m away",
      ],
    },
    "hazret-sultan": {
      name: "Hazret Sultan Mosque",
      summary: "A large white mosque, opened in 2012. The main dome is 51 m high, the four minarets 77 m.",
      points: ["White columns and traditional Kazakh patterns, inside and out", "Room for about 10,000 people", "400 m from the Kazakh Eli monument"],
    },
    "independence-square": {
      name: "Independence Square and the Kazakh Eli Monument",
      short: "Kazakh Eli",
      summary: "A wide square for national celebrations. The white Kazakh Eli column is 91 m high, for 1991: the year of independence. The mythical bird Samruk spreads its wings at the top.",
      points: [
        "Reliefs on the monument show key moments in Kazakhstan's history",
        "The National Museum, the Pyramid and the Hazret Sultan Mosque are all less than 500 m away",
        "In winter there is an ice rink on the square",
        "LRT: National Museum station, about 600 m away",
      ],
    },
    "national-museum": {
      name: "National Museum of Kazakhstan",
      short: "National Museum",
      summary: "The story of the country from ancient times to today, with more than 175,000 exhibits. It opened in 2014 and is one of Kazakhstan's largest museums.",
      points: [
        "The Gold Hall shows treasures of the ancient nomads, such as the Golden Man from the Issyk burial mound",
        "The Ethnography Hall has Kazakh clothes, jewellery and yurts",
        "Closed on Mondays and on the last Tuesday of the month",
        "LRT: National Museum station, right next to it",
      ],
    },
    "grand-mosque": {
      name: "Astana Grand Mosque",
      short: "Grand Mosque",
      summary: "The largest mosque in Kazakhstan, opened in 2022. The main dome is 62 m across, the four minarets are 130 m high.",
      points: [
        "Up to 30,000 people can pray inside",
        "The handmade wooden door is 12.4 m high, one of the tallest in the world",
        "Guided tours in Kazakh, Russian or English",
        "LRT: Astana Zhuldyz station, about 900 m away",
      ],
    },
    "nur-alem": {
      name: "Nur Alem and the EXPO site",
      short: "Nur Alem",
      summary: "A glass ball 80 m high, built for EXPO 2017: one of the largest ball-shaped buildings in the world. Today it is alem.ai, a centre for artificial intelligence.",
      points: [
        "Inside is the Singularity Museum, with robots, interactive displays and films made with AI. Closed on Mondays",
        "The squares and fountains around it are open day and night",
        "In winter there are two ice rinks and a slide",
        "LRT: University station, about 950 m away",
      ],
    },
    "astana-opera": {
      name: "Astana Opera",
      summary: "The largest theatre in Central Asia, opened in 2013: opera and ballet in a grand classical building with Kazakh details.",
      points: ["The programme is on the theatre's site", "600 m from Khan Shatyr, so easy to see together"],
    },
    "esil-embankment": {
      name: "Esil embankment and Atyrau Bridge",
      short: "Esil embankment",
      summary: "The walk along the river, with a modern bridge shaped like a fish, for people on foot and on bikes.",
      points: [
        "The bridge is 313.5 m long. It was a gift from the Atyrau region for the city's 20 years as the capital",
        "Nicest in the evening, when the city lights shine on the water",
        "Arbat, a pedestrian street with cafés, artists and souvenirs, is about 500 m away",
        "Rent an Astana Bike or an e-scooter in an app",
      ],
    },
    "central-park": {
      name: "Central Park",
      summary: "A big green park on the Esil River, more than 100 hectares, with paths for walking, running and cycling, playgrounds and cafés.",
      points: ["In summer: concerts, festivals and sports events", "In winter: ice skating", "About 600 m from the Atyrau Bridge"],
    },
    atameken: {
      name: "Atameken",
      summary: "Kazakhstan in miniature: a park with small copies of the country's best-known landmarks.",
      points: ["Next door is Ailand, an oceanarium with a 70 m see-through tunnel, more than 3,000 km from the ocean", "About 600 m from Central Park", "Check the opening times before you go"],
    },
    "botanical-garden": {
      name: "Botanical Garden",
      summary: "A calm green garden with walking paths, flower beds, fountains and rare plants, opposite the Astana Arena stadium.",
      points: ["Playgrounds, benches and cafés: good for families", "Tours and workshops about plants", "LRT: Astana Arena station, about 400 m away"],
    },

    // ── Day trips ──
    burabay: {
      name: "Burabay (Borovoe)",
      short: "Burabay",
      summary: "Blue lakes, pine forest and strange granite rocks, a few hours north of the city. People call it the pearl of Kazakhstan.",
      points: [
        "Zhumbaktas, the “mysterious stone”, stands in the lake. Some people see a young woman in it, others see an old one",
        "Okzhetpes is a tall rock above the lake. Its name means “an arrow cannot reach it”",
        "Climb Bolektau, 147 m up, to see the lakes and both rocks at once",
        "Trains and buses stop in the town of Shchuchinsk, 25 km from Burabay village",
        "It is a national park: pay the park fee at the checkpoint",
      ],
      facts: [
        { label: "Distance", value: "About 250 km, about 3 hours by car" },
        { label: "By train", value: "About 2.5 hours by the new electric train" },
        { label: "Best time", value: "From June for swimming. Excursions run all year" },
        { label: "In winter", value: "Snowy, down to −40 °C at times" },
      ],
    },
    korgalzhyn: {
      name: "Korgalzhyn Nature Reserve",
      short: "Korgalzhyn",
      summary: "Open steppe with about 60 lakes, some fresh and some salty, where wild pink flamingos nest. It is part of a UNESCO World Heritage site, the steppe and lakes of Saryarka.",
      points: [
        "One of the northernmost places in the world where flamingos nest",
        "Hundreds of kinds of birds stop here in spring and autumn. Bring binoculars",
        "There is no mobile signal in the reserve: download offline maps first",
        "A tour with a guide is the easiest way to find the birds",
      ],
      facts: [
        { label: "Distance", value: "About 130 km, 1.5 to 2 hours by car" },
        { label: "Best time", value: "Spring and autumn. Flamingos come from April" },
        { label: "Open", value: "09:00–18:00" },
      ],
    },
    alzhir: {
      name: "ALZHIR Memorial",
      summary: "A museum on the site of a Soviet prison camp for women: the wives of men arrested under Stalin. About 8,000 women served their full sentence here.",
      points: [
        "The name is short for “Akmola Camp for Wives of Traitors to the Motherland”",
        "The Arch of Sorrow stands at the entrance. The names of 7,000 women are on the Wall of Memory",
        "The museum shows letters, photos and personal things. Outside is a railcar of the kind that brought prisoners here",
        "Opened on 31 May 2007, the Day of Remembrance of Victims of Political Repression",
      ],
      facts: [
        { label: "Distance", value: "30 to 40 km west, in the village of Akmol" },
        { label: "Time needed", value: "About 4 hours, with the drive" },
        { label: "Open", value: "Tuesday to Sunday, 09:00–18:00" },
      ],
    },
  },

  thingsToDo: {
    // The no-break spaces keep "Things to do" and "Where to stay" on one line in the big heading.
    title: "Things\u00a0to\u00a0do in Astana",
    metaTitle: "Things to do in Astana: sights and day trips",
    metaDescription: "Astana's top sights: Baiterek, Khan Shatyr, the Pyramid, the Grand Mosque, the National Museum, Nur Alem and more, with a map and directions for each.",
    lead: "The sights most visitors come for, from the golden ball of Baiterek to the glass ball of EXPO. Each has directions in Google Maps and 2GIS. The facts come from official sources.",
    groups: { city: "In the city", trip: "Day trips" },
  },

  dayTrips: {
    title: "Day trips from Astana",
    metaTitle: "Day trips from Astana: Burabay and more",
    metaDescription: "Burabay's lakes and pine forest, the wild flamingos of Korgalzhyn and the ALZHIR memorial: distances, what to know, directions and tours.",
    lead: "Lakes, pine forest and wild flamingos, plus a place to remember. For each trip: how far it is, what to know, directions and links to compare tours on the big booking sites.",
    howTitle: "How to go",
    howPoints: [
      "The easiest way is a group or private tour, which includes transport",
      "Or take the train to Burabay, hire a driver for the day or rent a car",
      "Start early: Burabay and Korgalzhyn both take a full day",
      "In the national park, pay the fee at the checkpoint. Keep the receipt until you leave",
      "Out on the steppe the mobile signal can disappear: download offline maps first",
    ],
  },

  firstTime: {
    title: "Astana for first-time visitors",
    metaTitle: "Astana for first-time visitors: what to know",
    metaDescription: "Your first trip to Astana: arriving at the airport, staying warm in winter, the food to try, the places to see and the best time to visit, month by month.",
    lead: "What to know before your first trip: arriving at the airport, staying warm in winter, the food to try, the places to see and the best time to come.",
    sections: [
      {
        id: "arrival",
        title: "Arriving at the airport",
        points: [
          "**International flights use Terminal 1.** Domestic flights use Terminal 2",
          "**By taxi: 20–25 minutes** to the centre. Order it in an app (Yandex Go or inDrive) or at Taxi Point in the terminal",
          "**By LRT:** the train goes from the airport to the Left Bank with no change, every 5–10 minutes",
          "**The tourist kiosk** in the terminal has city maps, guidebooks and tours",
        ],
      },
      {
        id: "cold",
        title: "Staying warm in winter",
        points: [
          "**It gets very cold.** From December to February it can drop to −30 °C or lower",
          "**Wear** a warm coat, a hat and gloves, plus shoes with thick, non-slip soles",
          "**Blizzards come with strong wind.** If one catches you outside, go into the nearest building or shop",
          "**Warm places to spend the day:** Khan Shatyr with its indoor beach, the National Museum and the Ailand oceanarium",
          "**To get around,** book a taxi in an app and wait for it indoors. Or take the LRT",
          "**Flying in a snowstorm?** Check your flight on nn-airport.kz before you leave",
        ],
      },
      {
        id: "food",
        title: "Food you MUST try",
        points: [
          "**Beshbarmak**, the national dish: boiled meat on thin pieces of dough, with broth. Its name means “five fingers”: nomads ate it by hand",
          "**Baursak**: airy fried bread, served with tea",
          "**Kazy** and **zhaya**: horse-meat sausage and dried horse fillet, cut into thin slices",
          "**Kurt**, the “steppe cheese”: salty dried balls made from fermented milk",
          "**Manty** and **plov**: large steamed dumplings with meat and onion; rice with meat and carrots",
          "**Zhent**: a sweet made from fried millet, butter, honey, nuts and raisins. A good gift to take home",
          "Taste them at a restaurant with Kazakh food or at the **farmers' markets**: Sauran, Eurasia 1 or Astanalyk Bazar",
        ],
      },
      {
        id: "places",
        title: "Places you MUST visit",
        points: [
          "**Baiterek**, the tower that is the symbol of the city. Take the lift up for the view",
          "**Khan Shatyr**, a shopping centre in a giant tent, with a beach inside",
          "The **Pyramid** by Norman Foster, officially the Palace of Peace and Reconciliation",
          "The **National Museum**, with the gold of the ancient nomads",
          "The **Grand Mosque**, the largest in Kazakhstan",
          "**Nur Alem**, the glass ball of EXPO 2017, with a museum about AI inside",
          "Further out: **Burabay**, with its lakes and pine forest (about 3 hours by car), or **Korgalzhyn**, where flamingos nest (about 2 hours)",
        ],
      },
    ],
    when: {
      title: "When to visit",
      lead: "Astana has warm summers and very cold winters. May to September is the easiest time to visit. Winter is for snow and skating.",
      seasons: [
        {
          id: "spring",
          name: "Spring",
          months: "March to May",
          points: [
            "**Short, with big changes:** highs from about −3 °C in March to 20 °C in May",
            "The snow starts to melt in March",
            "**May is good for walking** around the city",
            "Flamingos come to Korgalzhyn from April",
          ],
        },
        {
          id: "summer",
          name: "Summer",
          months: "June to August",
          points: [
            "**Warm and sunny days:** highs of about 25–27 °C. Some days pass 35 °C",
            "**A good time for Burabay:** people swim in the lakes from June",
            "July is the wettest month",
            "6 July is Capital City Day",
          ],
        },
        {
          id: "autumn",
          name: "Autumn",
          months: "September to November",
          points: [
            "**September is mild and fresh**, with highs around 19 °C",
            "**A good time to see birds** at Korgalzhyn",
            "October is cool: highs around 9 °C",
            "Winter starts in November: highs around −2 °C",
          ],
        },
        {
          id: "winter",
          name: "Winter",
          months: "December to February",
          points: [
            "**Very cold:** days around −9 °C, nights around −18 °C. Some days drop to −30 °C",
            "**Skating at Astana Winter Park:** a 1.4 km ice path next to Abu Dhabi Plaza",
            "More ice rinks and slides at EXPO, on the Esil embankment and at Kazakh Eli",
            "Strong wind and blizzards: check the forecast before a day trip",
          ],
        },
      ],
      climateTitle: "Average weather by month",
      climateNote: "Averages at the Astana weather station for 1976–2005, rounded to whole degrees.",
      month: "Month",
      high: "High (°C)",
      low: "Low (°C)",
      rain: "Rain and snow (mm)",
    },
  },

  whereToStay: {
    title: "Where\u00a0to\u00a0stay in Astana",
    metaTitle: "Where to stay in Astana: the best areas",
    metaDescription: "The best areas to stay in Astana, each with hotel links, on one map with the LRT line: the Left Bank, the old centre, EXPO, both stations and the airport.",
    lead: "Many of the famous sights are on the Left Bank. The old centre, across the river, feels more local. Switch the map layers on and off: the areas, other neighbourhoods, LRT and buses.",
    mapTitle: "Map of Astana",
    areasTitle: "The areas",
    areas: {
      "left-bank": {
        comment: "The new centre: walk to Baiterek, the boulevard and the government quarter.",
        pros: ["Walk to Baiterek, Khan Shatyr and Ak Orda", "Many of the big international hotels", "LRT to the airport and the National Museum"],
        cons: ["Distances are longer than they look: 3 km from Khan Shatyr to Ak Orda", "Fewer old streets and markets"],
      },
      "old-centre": {
        comment: "The older side of the city: cafés, markets, street art and the river.",
        pros: ["Walk to Arbat, the Esil embankment and the Atyrau Bridge", "Local markets and cafés", "Murals and older buildings"],
        cons: ["No LRT: you'll need a bus or a taxi", "3–4 km from Baiterek"],
      },
      expo: {
        comment: "Modern blocks around the glass ball of EXPO 2017, south of the centre.",
        pros: ["LRT to the airport and the Left Bank from University station", "Wide squares and fountains for an evening walk", "The Botanical Garden is about 2 km away"],
        cons: ["4.5 km from Baiterek", "The LRT is about 950 m from the sphere"],
      },
      "nurly-zhol": {
        comment: "Next to the new railway station, for trains to Almaty and beyond.",
        pros: ["Walk to your train", "LRT to the Left Bank and the airport with no change"],
        cons: ["7 km from Baiterek", "Few sights nearby"],
      },
      "astana-1": {
        comment: "Next to the old railway station, for suburban trains and trains passing through.",
        pros: ["Walk to your train", "Closer to the old centre than the new station"],
        cons: ["No LRT: you'll need a bus or a taxi", "Far from the Left Bank sights"],
      },
      airport: {
        comment: "Next to the airport, for early flights and late arrivals.",
        pros: ["A short ride to the terminal", "LRT to the Left Bank with no change"],
        cons: ["11 km from Baiterek", "Little to do nearby"],
      },
    },
  },

  gettingAround: {
    title: "Getting around Astana",
    metaTitle: "Getting around Astana: LRT, buses, taxis",
    metaDescription: "How to get around Astana: the LRT line from the airport, buses and the Astra Plat card, taxi apps, both railway stations, trains to Almaty and Burabay.",
    lead: "The LRT, buses and taxi apps cover the city. Trains take you to Burabay and Almaty. Here is the short version.",
    quick: [
      { emoji: "✈️", q: "Airport to the centre", a: "**Taxi: 20–25 minutes.** Or the **LRT**, every 5–10 minutes", href: "#airport" },
      { emoji: "🌉", q: "Left Bank to the old centre", a: "**Taxi or bus.** The LRT doesn't go to the old centre", href: "#taxis" },
      { emoji: "🚈", q: "Across the city", a: "**LRT:** one line, 18 stations, 06:00 to 23:00", href: "#transit" },
      { emoji: "🚕", q: "Anywhere, any time", a: "**Yandex Go** or **inDrive**, booked in the app", href: "#taxis" },
      { emoji: "🚆", q: "Trains to Almaty", a: "From **Nurly Zhol** station. Tickets on bilet.railways.kz", href: "#trains" },
      { emoji: "🏞️", q: "To Burabay", a: "**Electric train:** about 2.5 hours, five times a week", href: "#trains" },
    ],
    sections: [
      {
        id: "taxis",
        title: "Taxis and bikes",
        points: [
          "The popular taxi apps are **Yandex Go** and **inDrive**",
          "**Taxi Point** is the official taxi service at the airport",
          "A ride across the centre takes about **10–15 minutes**",
          "In warm months, rent an **Astana Bike** or an e-scooter for short trips. Both work through an app",
        ],
      },
      {
        id: "lrt",
        title: "The LRT",
        points: [
          "**One line, 18 stations:** from the airport through the Left Bank to Nurly Zhol railway station",
          "**A train every 5–10 minutes.** The whole line takes about 40 minutes",
          "**Pay** by contactless bank card or with a travel card, sold at every station",
          "**The trains have no driver** and run on a track above the streets",
          "**Going late?** The last trains reach the end of the line at 23:00, so they leave earlier. Check the time at your station",
        ],
      },
      {
        id: "buses",
        title: "Buses",
        points: [
          "**More than 100 routes** connect every district, the airport and both railway stations",
          "**Pay** by contactless bank card or with an Astra Plat card, sold at the airport",
          "**Find your route** in Avtobys, Yandex Go or 2GIS",
        ],
      },
      {
        id: "airport",
        title: "To and from the airport",
        points: [
          "**A taxi takes 20–25 minutes** to the centre",
          "**The LRT** goes to the Left Bank and Nurly Zhol station with no change",
          "**Buses 10 and 12** go to the centre in about 40 minutes, then to Astana-1 station. **Express bus 501** goes to the Left Bank. Check the route in 2GIS first",
          "**International flights use Terminal 1.** Domestic flights use Terminal 2",
          "**In a snowstorm,** check your flight on nn-airport.kz before you leave",
        ],
      },
      {
        id: "trains",
        title: "Trains",
        points: [
          "Two stations: **Nurly Zhol**, the new one on the LRT, is mainly for trains that start or end in Astana. **Astana-1**, the old one, is mainly for suburban trains and trains passing through",
          "**To Almaty:** trains 3 and 4 run between Nurly Zhol and Almaty-2, with new carriages since November 2026",
          "**To Burabay:** the electric train takes about 2.5 hours and runs five times a week",
          "Buy tickets on **bilet.railways.kz**, the official site, or at station ticket offices",
          "Going on to Almaty? See how to get around there on our sister site, **Best in Almaty**",
        ],
      },
    ],
  },
};
