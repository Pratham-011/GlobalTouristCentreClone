export type CruiseCategory = "domestic" | "international";

type TitledItem = { title: string; description: string };

export type CruiseIcon =
  | "CRUISE"
  | "LOCATION"
  | "MEALS"
  | "TIME"
  | "HOTEL"
  | "ACTIVITY";

export type Cruise = {
  slug: string;
  category: CruiseCategory;
  title: string;
  /** Used in enquiry messages. */
  shortName: string;
  subtitle: string;
  operator: string;
  duration: string;
  /** Ports of call, shown in the hero when known. */
  portCount?: number;
  heroImage: string;
  cardImage: string;
  imageAlt: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  quickInfo: (TitledItem & { icon: CruiseIcon })[];
  /** Indicative cabin fares. Leave out when the price is on request. */
  fares?: {
    note: string;
    rows: { cabin: string; amount: string }[];
  };
  /** Sailing lengths, for cruises without one fixed departure. */
  sailings?: { region: string; options: string }[];
  itinerary?: {
    time: string;
    title: string;
    description: string;
    highlight?: boolean;
  }[];
  inclusions: TitledItem[];
  upgrades?: TitledItem[];
  exclusions: string[];
  notes: string[];
  pdf: { href: string; label: string };
};

export const CRUISES: Cruise[] = [
  {
    slug: "japan-cruise-11-nights-12-days",
    category: "international",
    title: "Japan Cruise – 11 Nights / 12 Days",
    shortName: "Japan Cruise 11N/12D",
    subtitle:
      "Sail round trip from Tokyo (Yokohama) on Diamond Princess in cherry blossom season, calling at six Japanese ports and Busan, South Korea.",
    operator: "Princess Cruises",
    duration: "11 Nights / 12 Days",
    portCount: 7,
    heroImage: "/assets/hero/Japan-hero.webp",
    cardImage: "/assets/destinations/Thumbnails/Japan.webp",
    imageAlt: "Japan cruise from Tokyo in cherry blossom season",
    cardDescription:
      "Round trip from Tokyo on Diamond Princess, visiting Beppu, Hiroshima, Busan, Nagasaki, Miyazaki, Kochi and Kobe.",
    metaTitle: "Japan Cruise 11 Nights 12 Days from Tokyo | Global Tourist Centre",
    metaDescription:
      "11 nights / 12 days Japan cruise on Diamond Princess, 16–27 March 2027. Round trip from Tokyo with Hiroshima, Busan, Nagasaki, Kochi and Kobe. Download the PDF.",
    quickInfo: [
      {
        title: "16 – 27 March 2027",
        description: "Cherry blossom season sailing",
        icon: "TIME",
      },
      {
        title: "Diamond Princess",
        description: "Operated by Princess Cruises",
        icon: "CRUISE",
      },
      {
        title: "7 Ports of Call",
        description: "Plus Kanmon Straits scenic cruising",
        icon: "LOCATION",
      },
      {
        title: "Dining Included",
        description: "Main dining, buffet, pizza and grill",
        icon: "MEALS",
      },
    ],
    fares: {
      note: "Indicative cruise-only fares per person in US dollars, based on two guests sharing, including taxes, fees and port expenses. As listed by Princess Cruises on 26 December 2026. Fares change with availability, so please ask us for today's price.",
      rows: [
        { cabin: "Interior", amount: "US$1,172" },
        { cabin: "Oceanview", amount: "US$1,734" },
        { cabin: "Balcony", amount: "US$1,919" },
        { cabin: "Mini-Suite", amount: "US$2,399" },
        { cabin: "Suite", amount: "US$11,049" },
      ],
    },
    itinerary: [
      {
        time: "Day 1 · Tue, 16 Mar",
        title: "Tokyo (Yokohama): Board the Ship",
        description:
          "Board Diamond Princess at Yokohama, the cruise port for Tokyo. The ship departs at 3:00 PM.",
        highlight: true,
      },
      {
        time: "Day 2 · Wed, 17 Mar",
        title: "Day at Sea",
        description:
          "A full day to enjoy the ship: pools, live entertainment, cooking demonstrations and the Izumi Japanese Bath (extra charge).",
      },
      {
        time: "Day 3 · Thu, 18 Mar",
        title: "Beppu, Japan",
        description:
          "In port 9:00 AM – 5:00 PM. Beppu is one of Japan's best-known hot spring towns.",
      },
      {
        time: "Day 4 · Fri, 19 Mar",
        title: "Hiroshima, Japan",
        description:
          "In port 7:00 AM – 8:00 PM. A long day ashore, with time for the Peace Memorial Park or Miyajima island. Guests must clear immigration here.",
        highlight: true,
      },
      {
        time: "Day 5 · Sat, 20 Mar",
        title: "Kanmon Straits: Scenic Cruising",
        description:
          "Between 11:00 AM and 1:00 PM the ship sails through the narrow strait between Honshu and Kyushu. There is no stop ashore today.",
      },
      {
        time: "Day 6 · Sun, 21 Mar",
        title: "Busan, South Korea",
        description:
          "In port 7:00 AM – 4:00 PM. Explore South Korea's second-largest city, known for its beaches, seafood markets and hillside temples.",
        highlight: true,
      },
      {
        time: "Day 7 · Mon, 22 Mar",
        title: "Nagasaki, Japan",
        description:
          "In port 7:00 AM – 4:00 PM. See the Peace Park and the old harbour districts. Guests must clear immigration here.",
      },
      {
        time: "Day 8 · Tue, 23 Mar",
        title: "Miyazaki (Aburatsu), Japan",
        description:
          "In port 9:00 AM – 7:00 PM. Gateway to the Nichinan coast and its clifftop Udo Shrine.",
      },
      {
        time: "Day 9 · Wed, 24 Mar",
        title: "Kochi, Japan",
        description:
          "In port 9:00 AM – 5:00 PM. Visit Kochi Castle and the local markets on Shikoku island.",
      },
      {
        time: "Day 10 · Thu, 25 Mar",
        title: "Kobe (for Kyoto), Japan",
        description:
          "In port 6:30 AM – 9:00 PM. The longest port day of the cruise, with time for Kobe or a day trip to Kyoto.",
        highlight: true,
      },
      {
        time: "Day 11 · Fri, 26 Mar",
        title: "Day at Sea",
        description:
          "A last full day on board as the ship sails back towards Tokyo.",
      },
      {
        time: "Day 12 · Sat, 27 Mar",
        title: "Tokyo (Yokohama): Cruise Ends",
        description:
          "The ship arrives at 6:30 AM. Leave the ship after breakfast for your onward journey.",
      },
    ],
    inclusions: [
      {
        title: "11 Nights on Board",
        description: "Your chosen cabin on Diamond Princess",
      },
      {
        title: "Dining",
        description:
          "Multicourse dining, buffet, pizza, burgers, hot dogs, ice cream, pastries and desserts",
      },
      {
        title: "Entertainment",
        description:
          "Broadway-style shows, live music, movies, themed activities and game shows",
      },
      {
        title: "MedallionClass Experience",
        description:
          "Keyless cabin entry and easy ways to find family and friends on board",
      },
      {
        title: "Fitness Facilities",
        description: "Use of the ship's fitness centre",
      },
      {
        title: "Youth & Teen Clubs",
        description: "Clubs for ages 3 to 17",
      },
    ],
    exclusions: [
      "International flights, airport transfers and hotel stays before or after the cruise",
      "Visa fees and travel insurance",
      "Shore excursions",
      "Beer, wine, cocktails, sodas, juices and speciality coffees",
      "Wi-Fi",
      "Speciality restaurants",
      "Spa, The Sanctuary and Izumi Japanese Bath",
      "Laundry services",
      "Anything not listed under inclusions",
    ],
    notes: [
      "The cruise visits both Japan and South Korea. Ask us which visas you need for your passport before booking.",
      "Port arrival and departure times are approximate and can change without notice.",
      "Drinks, Wi-Fi and other extras can be bought one by one, or through a Princess Plus or Princess Premier upgrade.",
      "Fares and cabins depend on availability at the time of booking.",
      "The cruise is operated by Princess Cruises, and its booking and cancellation terms apply. Voyage code: M707.",
    ],
    pdf: {
      href: "/downloads/japan-cruise-11-nights-12-days.pdf",
      label: "Download Itinerary & Inclusions (PDF)",
    },
  },
  {
    slug: "japan-korea-cruise-7-nights-8-days",
    category: "international",
    title: "Japan & Korea Cruise – 7 Nights / 8 Days",
    shortName: "Japan & Korea Cruise 7N/8D",
    subtitle:
      "Sail round trip from Tokyo on Sapphire Princess, calling at Toba, Kochi and Kagoshima in Japan and Jeju in South Korea.",
    operator: "Princess Cruises",
    duration: "7 Nights / 8 Days",
    portCount: 4,
    heroImage: "/assets/hero/Japan-hero.webp",
    cardImage: "/assets/destinations/Thumbnails/Japan.webp",
    imageAlt: "Japan and Korea cruise from Tokyo",
    cardDescription:
      "Round trip from Tokyo on Sapphire Princess, visiting Toba, Kochi, Jeju island and Kagoshima.",
    metaTitle: "Japan & Korea Cruise 7 Nights 8 Days | Global Tourist Centre",
    metaDescription:
      "7 nights / 8 days Japan and Korea cruise on Sapphire Princess, 28 August – 4 September 2027. Round trip from Tokyo with Toba, Kochi, Jeju and Kagoshima.",
    quickInfo: [
      {
        title: "28 Aug – 4 Sep 2027",
        description: "July 2027 dates also available",
        icon: "TIME",
      },
      {
        title: "Sapphire Princess",
        description: "Operated by Princess Cruises",
        icon: "CRUISE",
      },
      {
        title: "4 Ports of Call",
        description: "Three in Japan and one in South Korea",
        icon: "LOCATION",
      },
      {
        title: "Dining Included",
        description: "Main dining, buffet, pizza and grill",
        icon: "MEALS",
      },
    ],
    fares: {
      note: "Indicative cruise-only fares per person in US dollars for the 28 August 2027 sailing, based on two guests sharing, including taxes, fees and port expenses. As listed by Princess Cruises on 26 December 2026. Fares change with availability, so please ask us for today's price.",
      rows: [
        { cabin: "Interior", amount: "US$1,777" },
        { cabin: "Oceanview", amount: "US$2,363" },
        { cabin: "Balcony", amount: "US$1,702" },
        { cabin: "Mini-Suite", amount: "US$2,062" },
        { cabin: "Suite", amount: "US$3,502" },
      ],
    },
    sailings: [
      {
        region: "17 – 24 July 2027 · Sapphire Princess",
        options:
          "Round trip from Tokyo with Toba, Kochi, Jeju and Nagasaki, plus Kanmon Straits scenic cruising.",
      },
      {
        region: "21 – 28 July 2027 · Diamond Princess",
        options:
          "Round trip from Tokyo (Yokohama) with Toba, Kochi, Jeju and Nagasaki, plus Kanmon Straits scenic cruising.",
      },
    ],
    itinerary: [
      {
        time: "Day 1 · Sat, 28 Aug",
        title: "Tokyo: Board the Ship",
        description: "Board Sapphire Princess in Tokyo. The ship departs at 4:00 PM.",
        highlight: true,
      },
      {
        time: "Day 2 · Sun, 29 Aug",
        title: "Toba, Japan",
        description:
          "In port 7:00 AM – 4:00 PM. A harbour town known for its pearls, and the gateway to Ise Grand Shrine. A water shuttle takes you ashore.",
      },
      {
        time: "Day 3 · Mon, 30 Aug",
        title: "Kochi, Japan",
        description:
          "In port 9:00 AM – 5:00 PM. Visit Kochi Castle and the local markets on Shikoku island.",
      },
      {
        time: "Day 4 · Tue, 31 Aug",
        title: "Day at Sea",
        description:
          "A full day to enjoy the ship: pools, live entertainment and activities.",
      },
      {
        time: "Day 5 · Wed, 1 Sep",
        title: "Jeju (Seogwipo), South Korea",
        description:
          "In port 7:00 AM – 3:00 PM. A volcanic island known for its waterfalls, coastline and lava landscapes.",
        highlight: true,
      },
      {
        time: "Day 6 · Thu, 2 Sep",
        title: "Kagoshima, Japan",
        description:
          "In port 10:00 AM – 7:00 PM. A bayside city facing the active volcano Sakurajima.",
        highlight: true,
      },
      {
        time: "Day 7 · Fri, 3 Sep",
        title: "Day at Sea",
        description: "A last full day on board as the ship sails back to Tokyo.",
      },
      {
        time: "Day 8 · Sat, 4 Sep",
        title: "Tokyo: Cruise Ends",
        description:
          "The ship arrives at 6:00 AM. Leave the ship after breakfast for your onward journey.",
      },
    ],
    inclusions: [
      {
        title: "7 Nights on Board",
        description: "Your chosen cabin on Sapphire Princess",
      },
      {
        title: "Dining",
        description:
          "Multicourse dining, buffet, pizza, burgers, hot dogs, ice cream, pastries and desserts",
      },
      {
        title: "Entertainment",
        description:
          "Broadway-style shows, live music, movies, themed activities and game shows",
      },
      {
        title: "MedallionClass Experience",
        description:
          "Keyless cabin entry and easy ways to find family and friends on board",
      },
      {
        title: "Fitness Facilities",
        description: "Use of the ship's fitness centre",
      },
      {
        title: "Youth & Teen Clubs",
        description: "Clubs for ages 3 to 17",
      },
    ],
    exclusions: [
      "International flights, airport transfers and hotel stays before or after the cruise",
      "Visa fees and travel insurance",
      "Shore excursions",
      "Beer, wine, cocktails, sodas, juices and speciality coffees",
      "Wi-Fi",
      "Speciality restaurants",
      "Spa and The Sanctuary",
      "Laundry services",
      "Anything not listed under inclusions",
    ],
    notes: [
      "The cruise visits both Japan and South Korea. Ask us which visas you need for your passport before booking.",
      "Port arrival and departure times are approximate and can change without notice.",
      "Drinks, Wi-Fi and other extras can be bought one by one, or through a Princess Plus or Princess Premier upgrade.",
      "Fares and cabins depend on availability at the time of booking.",
      "The cruise is operated by Princess Cruises, and its booking and cancellation terms apply. Voyage code: H723.",
    ],
    pdf: {
      href: "/downloads/japan-korea-cruise-7-nights-8-days.pdf",
      label: "Download Itinerary & Inclusions (PDF)",
    },
  },
  {
    slug: "cordelia-cruise-package",
    category: "domestic",
    title: "Cordelia Cruise Packages",
    shortName: "Cordelia Cruise",
    subtitle:
      "Short sea holidays along India's west and east coasts, with meals, entertainment and pool access included.",
    operator: "Cordelia Cruises",
    duration: "2 to 10 Nights",
    heroImage: "/assets/hero/Cordelia-Cruise-hero.webp",
    cardImage: "/assets/destinations/Thumbnails/Cordelia-Cruise.webp",
    imageAlt: "Cordelia Cruises ship Empress at sea",
    cardDescription:
      "West and east coast sailings from 2 nights, with meals, live shows, pool access and kids' activities included.",
    metaTitle: "Cordelia Cruise Packages in India | Global Tourist Centre",
    metaDescription:
      "Book Cordelia Cruises on India's west and east coasts, from 2 to 10 nights. See cabin inclusions and exclusions, download the PDF and ask for current fares.",
    quickInfo: [
      {
        title: "2 to 10 Nights",
        description: "Round trip and one-way sailings",
        icon: "TIME",
      },
      {
        title: "Two Coasts",
        description: "West coast and east coast of India",
        icon: "LOCATION",
      },
      {
        title: "Meals Included",
        description: "At Food Court and Starlight",
        icon: "MEALS",
      },
      {
        title: "Cabins to Suites",
        description: "Interior, ocean view, mini suite and suite",
        icon: "HOTEL",
      },
    ],
    sailings: [
      {
        region: "West Coast",
        options: "Round trip: 2, 3, 4 or 5 nights. One way: 2 or 3 nights.",
      },
      {
        region: "East Coast",
        options: "Round trip: 2, 3, 5 or 10 nights. One way: 2 or 3 nights.",
      },
    ],
    inclusions: [
      {
        title: "Accommodation",
        description: "Interior or ocean view cabin: Standard, Upper or Premier",
      },
      { title: "Meals", description: "At Food Court and Starlight" },
      {
        title: "Beverage Package*",
        description: "All-inclusive beverage package, conditions apply",
      },
      {
        title: "Pool & Fitness Centre*",
        description: "Access to the swimming pool and fitness centre",
      },
      {
        title: "Entertainment Shows*",
        description: "Shows, live band, disco night and pool deck party",
      },
      {
        title: "Cordelia Academy*",
        description: "Activities for kids on board",
      },
      {
        title: "Lounges & Public Areas*",
        description: "Access to all public areas and lounges",
      },
      {
        title: "Travel Insurance",
        description: "Included in your cruise fare",
      },
      {
        title: "Charges & GST",
        description: "Service charges, levies and GST included",
      },
    ],
    upgrades: [
      {
        title: "Mini Suite",
        description:
          "Everything above, plus porter service at check-in and checkout, toiletries, a dental kit and four 500 ml water bottles per person per day.",
      },
      {
        title: "Suite & Chairman's Suite",
        description:
          "Everything in Mini Suite, plus butler service, priority check-in and checkout, breakfast and lunch at Chopstix, an evening with the captain, reserved theatre seating, and complimentary Wi-Fi*, laundry*, bridge tour* and paid shows*.",
      },
    ],
    exclusions: [
      "Speciality restaurants: Chopstix and International Grill (suites: dinner only)",
      "Shore excursions",
      "Wi-Fi (included for suites*)",
      "Paid entertainment shows (included for suites*)",
      "Bridge tour (included for suites*)",
      "Spa and salon services",
      "Rock wall climbing",
      "Gaming arcade",
      "Mini bar",
      "Activities not mentioned in the inclusions",
    ],
    notes: [
      "* Terms and conditions apply.",
      "Ask us for current sailing dates, ports and fares.",
      "Alcohol bottles, electrical appliances, cooked food and fresh fruit are not allowed on board.",
      "Guests who want to use US dollars on board must carry a passport and a copy of their PAN card. A PAN card copy is also required for any single cash purchase above ₹50,000.",
      "Foreign passports are kept by the ship for immigration and returned on the last day.",
      "Paid services booked on board or ashore are non-refundable.",
      "Cordelia Cruises can change the inclusions without prior notice.",
    ],
    pdf: {
      href: "/downloads/cordelia-cruises-inclusions-exclusions.pdf",
      label: "Download Inclusions & Exclusions (PDF)",
    },
  },
];

export function getCruise(slug: string): Cruise {
  const cruise = CRUISES.find((item) => item.slug === slug);
  if (!cruise) throw new Error(`Unknown cruise: ${slug}`);
  return cruise;
}

export function getCruisesByCategory(category: CruiseCategory): Cruise[] {
  return CRUISES.filter((item) => item.category === category);
}

export function getCruiseHref(cruise: Cruise): string {
  return `/cruises/${cruise.category}/${cruise.slug}/`;
}
