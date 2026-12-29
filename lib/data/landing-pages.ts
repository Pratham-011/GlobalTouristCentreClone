/* ------------------------------------------------------------------ */
/* Google Ads landing pages — one config per destination.             */
/* Structure follows the agreed layout: hero, lead form, packages,    */
/* tour details, destination tiles, gallery, FAQ.                          */
/* ------------------------------------------------------------------ */

export type LandingPackage = {
  name: string;
  duration: string;
  price: string;
  route: string;
  image: string;
  highlights: string[];
  /** Page with the full itinerary, when it is not on this page. */
  href?: string;
};

export type LandingTile = {
  image: string;
  title: string;
  subtitle: string;
};

export type LandingFaq = { q: string; a: string };

export type LandingPageData = {
  slug: string;
  /** Tour whose itinerary, inclusions and best time are shown on this page. */
  tourSlug?: string;
  /** Used when the page has no single tour. */
  bestTime?: string;
  related?: string[];
  /** Short label used in the form subject line and the thank-you page */
  destination: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Lowest live package price for this destination */
  priceFrom: string;
  heroImage: string;
  heroCollage: string[];
  packages: LandingPackage[];
  tiles: LandingTile[];
  gallery: string[];
  faqs: LandingFaq[];
};

/** Shared across all three pages */
export const LANDING_STATS = [
  { value: "15+ Years", label: "Travel experience" },
  { value: "4.9★", label: "Traveller rating" },
  { value: "Customised Trips", label: "families & couples" },
] as const;

export const TRAVEL_WITH = ["Family", "Couple", "Friends", "Group"] as const;

export const DURATIONS = [
  "4 – 5 days",
  "6 – 7 days",
  "8 – 10 days",
  "More than 10 days",
  "Not decided yet",
] as const;

export const BUDGETS = [
  "Under ₹50,000",
  "₹50,000 – ₹75,000",
  "₹75,000 – ₹1,00,000",
  "Above ₹1,00,000",
] as const;

/* ------------------------------------------------------------------ */

const SINGAPORE: LandingPageData = {
  slug: "singapore-malaysia-tour-packages",
  destination: "Singapore & Malaysia",
  titleTag: "Singapore Malaysia Tour Packages from Goa | GTC",
  metaDescription:
    "Singapore Malaysia tour packages from Goa from ₹52,499 per person. See Marina Bay, Sentosa, Universal Studios and Kuala Lumpur. Ask for a free quote.",
  h1: "Singapore Malaysia Tour Packages from Goa",
  intro:
    "Discover Singapore's iconic skyline, exciting attractions and vibrant city life, then experience Malaysia's cultural charm, beautiful landscapes and family-friendly adventures. Choose from thoughtfully planned tour packages for families and couples, with transparent pricing and customisable itineraries.",
  priceFrom: "₹52,499",
  heroImage: "/assets/hero/Singapore-hero.webp",
  heroCollage: [
    "/assets/destinations/Singapore/Marina Bay Sands.webp",
    "/assets/destinations/Singapore/Gardens by the Bay.webp",
    "/assets/destinations/Singapore/Petronas Twin Towers.webp",
  ],
  packages: [
    {
      name: "Singapore Malaysia Tour",
      duration: "6N / 7D",
      price: "₹52,499",
      route: "Singapore – Kuala Lumpur",
      image: "/assets/destinations/Singapore/Marina Bay Sands.webp",
      highlights: ["Hotel stay", "Sightseeing", "Transfers", "Breakfast"],
    },
  ],
  tiles: [
    {
      image: "/assets/destinations/Singapore/Marina Bay Sands.webp",
      title: "Marina Bay Sands",
      subtitle: "Singapore's skyline icon",
    },
    {
      image: "/assets/destinations/Singapore/Gardens by the Bay.webp",
      title: "Gardens by the Bay",
      subtitle: "Supertrees & Cloud Forest",
    },
    {
      image: "/assets/destinations/Singapore/Universal Studios.webp",
      title: "Universal Studios",
      subtitle: "Family favourite on Sentosa",
    },
    {
      image: "/assets/destinations/Singapore/Petronas Twin Towers.webp",
      title: "Petronas Twin Towers",
      subtitle: "Kuala Lumpur landmark",
    },
    {
      image: "/assets/destinations/Singapore/Batu Caves.webp",
      title: "Batu Caves",
      subtitle: "Limestone caves & temples",
    },
  ],
  gallery: [
    "/assets/destinations/Singapore/Marina Bay Sands.webp",
    "/assets/destinations/Singapore/Gardens by the Bay.webp",
    "/assets/destinations/Singapore/Universal Studios.webp",
    "/assets/destinations/Singapore/Petronas Twin Towers.webp",
    "/assets/destinations/Singapore/Batu Caves.webp",
  ],
  tourSlug: "singapore-malaysia-tour-package",
  faqs: [
    {
      q: "How do I fly from Goa to Singapore?",
      a: "Most travellers connect through a city such as Bengaluru, Mumbai or Chennai, because direct flights from Goa are rare. Plan for about 7 to 12 hours in total. We can suggest flights that match the first day of the tour.",
    },
    {
      q: "Do Indian travellers need visas for Singapore and Malaysia?",
      a: "Singapore needs a visa, which we can apply for on your behalf. Malaysia changes its entry rules for Indian travellers from time to time, so we check the current rule for your dates before you book.",
    },
    {
      q: "Is Universal Studios Singapore included?",
      a: "Yes. You get a full day at Universal Studios Singapore, followed by the Night Safari with private transport.",
    },
    {
      q: "What do we see on Sentosa Island?",
      a: "The Sentosa day includes the cable car both ways, Madame Tussauds, the Spirit of Singapore boat ride and Wings of Time.",
    },
    {
      q: "Is this trip good for young children?",
      a: "Yes. Most days have one main attraction, and transfers are arranged. Tell us the ages of your children, because ticket prices and some rides depend on age and height.",
    },
  ],
};

const VIETNAM: LandingPageData = {
  slug: "vietnam-tour-packages",
  destination: "Vietnam",
  titleTag: "Vietnam Tour Packages from Goa | GTC",
  metaDescription:
    "Compare Vietnam tour packages from Goa: 5 nights from ₹54,999 or 7 nights from ₹64,999 per person. Hanoi, Ha Long Bay, Da Nang and Hoi An. Get a quote.",
  h1: "Vietnam Tour Packages from Goa",
  intro:
    "From the lantern-lit streets of Hoi An to the breathtaking limestone islands of Ha Long Bay, experience Vietnam's culture, natural beauty and unforgettable adventures. Explore thoughtfully planned Vietnam holiday packages for families, couples and friends, with customisable itineraries to suit your travel style and budget.",
  priceFrom: "₹54,999",
  heroImage: "/assets/hero/Vietnam-hero.webp",
  heroCollage: [
    "/assets/destinations/Vietnam/Ha Long Bay.webp",
    "/assets/destinations/Vietnam/Golden Bridge.webp",
    "/assets/destinations/Vietnam/Hoi An.webp",
  ],
  packages: [
    {
      name: "Vietnam Tour Package",
      duration: "5N / 6D",
      price: "₹54,999",
      route: "Hanoi – Ha Long Bay",
      image: "/assets/destinations/Vietnam/Ha Long Bay.webp",
      highlights: ["Max 15 travellers", "AC vehicles", "Sightseeing", "Breakfast"],
      href: "/destinations/international/vietnam-tour-package-from-goa/",
    },
    {
      name: "Vietnam Grand Tour",
      duration: "7N / 8D",
      price: "₹64,999",
      route: "Hanoi – Da Nang – Hoi An",
      image: "/assets/destinations/Vietnam/Golden Bridge.webp",
      highlights: ["3★/4★ hotels", "Ocean view", "Transfers", "Breakfast"],
      href: "/destinations/international/7n-8d-vietnam-tour-package/",
    },
  ],
  tiles: [
    {
      image: "/assets/destinations/Vietnam/Ha Long Bay.webp",
      title: "Ha Long Bay",
      subtitle: "UNESCO limestone islands",
    },
    {
      image: "/assets/destinations/Vietnam/Golden Bridge.webp",
      title: "Golden Bridge",
      subtitle: "Ba Na Hills, Da Nang",
    },
    {
      image: "/assets/destinations/Vietnam/Hoi An.webp",
      title: "Hoi An",
      subtitle: "Lantern-lit old town",
    },
    {
      image: "/assets/destinations/Vietnam/Hanoi.webp",
      title: "Hanoi",
      subtitle: "Old Quarter & street life",
    },
    {
      image: "/assets/destinations/Vietnam/Mekong Delta.webp",
      title: "Mekong Delta",
      subtitle: "River villages & markets",
    },
  ],
  gallery: [
    "/assets/destinations/Vietnam/Ha Long Bay.webp",
    "/assets/destinations/Vietnam/Golden Bridge.webp",
    "/assets/destinations/Vietnam/Hoi An.webp",
    "/assets/destinations/Vietnam/Hanoi.webp",
    "/assets/destinations/Vietnam/Mekong Delta.webp",
    "/assets/destinations/Vietnam/Local Cuisine.webp",
  ],
  bestTime:
    "Vietnam is long, so the weather differs from north to south. March and April are good almost everywhere. Hanoi and Ha Long Bay are also pleasant in October and November, while Da Nang and Hoi An have their heaviest rain then. The south is dry from December to April.",
  related: [
    "7n-8d-vietnam-tour-package",
    "vietnam-tour-package-from-goa",
    "cambodia-tour-package",
    "singapore-malaysia-tour-package",
  ],
  faqs: [
    {
      q: "Which Vietnam package should I choose?",
      a: "The 5-night package covers Hanoi, Ninh Binh, Ha Long Bay and Da Nang. The 7-night package adds a night on a Ha Long Bay cruise, Ho Chi Minh City, the Mekong Delta and the Cu Chi Tunnels.",
    },
    {
      q: "How long does it take to reach Vietnam from Goa?",
      a: "You usually change planes once, for example in Mumbai, Bengaluru or Bangkok. The journey to Hanoi takes about 8 to 14 hours including the stop. We help you choose flights that fit the tour.",
    },
    {
      q: "Is the Vietnam e-visa included in the price?",
      a: "No. Indian travellers need a visa, and the fee is separate. Our visa team can complete the e-visa application for you.",
    },
    {
      q: "How much money should I carry in Vietnam?",
      a: "Hotels, breakfast, sightseeing and transfers are paid in advance. You need money for the other meals, shopping and tips. Carry some US dollars to change into Vietnamese dong, and a card for larger payments.",
    },
    {
      q: "Can you change the route for a honeymoon or a family?",
      a: "Yes. You can add beach days in Da Nang, a better cruise cabin or a slower pace. Tell us your dates and budget in the form.",
    },
  ],
};

const AZERBAIJAN: LandingPageData = {
  slug: "azerbaijan-tour-packages",
  destination: "Azerbaijan",
  titleTag: "Azerbaijan Tour Packages from Goa | GTC",
  metaDescription:
    "Azerbaijan tour packages from Goa from ₹47,999 per person. Spend 6 nights in Baku, Gabala and Quba with meals, cable cars and a guide. Get a free quote.",
  h1: "Azerbaijan Tour Packages from Goa",
  intro:
    "Experience the charm of Baku's modern skyline, explore the historic streets of the Old City, and escape to the scenic mountain landscapes of Gabala and Shahdag. Discover Azerbaijan with thoughtfully planned holiday packages for families and couples, featuring memorable sightseeing, comfortable stays and itineraries tailored to your travel preferences.",
  priceFrom: "₹47,999",
  heroImage: "/assets/hero/Baku-hero.webp",
  heroCollage: [
    "/assets/destinations/Baku/Flame_Towers.webp",
    "/assets/destinations/Baku/Shahdag_Mountain.webp",
    "/assets/destinations/Baku/Nohur_Lake.webp",
  ],
  packages: [
    {
      name: "Baku Tour Package",
      duration: "6N / 7D",
      price: "₹47,999",
      route: "Baku – Gabala – Shahdag",
      image: "/assets/destinations/Baku/Flame_Towers.webp",
      highlights: ["Quality hotels", "All meals", "Sightseeing", "Transfers"],
    },
  ],
  tiles: [
    {
      image: "/assets/destinations/Baku/Flame_Towers.webp",
      title: "Flame Towers",
      subtitle: "Baku's modern skyline",
    },
    {
      image: "/assets/destinations/Baku/Shahdag_Mountain.webp",
      title: "Shahdag Mountain",
      subtitle: "Alpine resort escape",
    },
    {
      image: "/assets/destinations/Baku/Nohur_Lake.webp",
      title: "Nohur Lake",
      subtitle: "Gabala's emerald water",
    },
    {
      image: "/assets/destinations/Baku/Gobustan_Rock_Carvings.webp",
      title: "Gobustan",
      subtitle: "UNESCO rock carvings",
    },
    {
      image: "/assets/destinations/Baku/Yanar_Dag.webp",
      title: "Yanar Dag",
      subtitle: "The burning mountain",
    },
  ],
  gallery: [
    "/assets/destinations/Baku/Flame_Towers.webp",
    "/assets/destinations/Baku/Shahdag_Mountain.webp",
    "/assets/destinations/Baku/Nohur_Lake.webp",
    "/assets/destinations/Baku/Gobustan_Rock_Carvings.webp",
    "/assets/destinations/Baku/Yanar_Dag.webp",
    "/assets/destinations/Baku/Sheki_Khans_Palace.webp",
  ],
  tourSlug: "baku-tour-package",
  faqs: [
    {
      q: "How do I get to Baku from Goa?",
      a: "Travellers from Goa usually connect through Delhi, Mumbai or a Gulf city. The total journey is often 8 to 14 hours. Flights are not in the package price, but we can find and book them for you.",
    },
    {
      q: "Do Indians need a visa for Azerbaijan?",
      a: "Yes. Indian travellers can apply for an e-visa online before the trip. The fee is not in the package price, and our visa team can apply for you.",
    },
    {
      q: "Which meals are included?",
      a: "Breakfast every day, 5 lunches and 6 dinners. Tell us in advance if you want vegetarian or Jain food.",
    },
    {
      q: "Will we see snow in Azerbaijan?",
      a: "Shahdag and Gabala usually have snow from December to March. In the other months you still take the Tufandag and Shahdag cable cars for the mountain views.",
    },
    {
      q: "Is travel insurance included?",
      a: "Yes. Travel insurance is part of this package, together with hotels, transfers, entrance fees and an English-speaking guide.",
    },
  ],
};

export const LANDING_PAGES: Record<string, LandingPageData> = {
  [SINGAPORE.slug]: SINGAPORE,
  [VIETNAM.slug]: VIETNAM,
  [AZERBAIJAN.slug]: AZERBAIJAN,
};
