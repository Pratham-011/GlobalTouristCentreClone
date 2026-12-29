export type TourLocale = "en" | "fr" | "it" | "de" | "ru";

export type ExclusionKey =
  | "meals"
  | "lunch"
  | "drinks"
  | "bar"
  | "personal"
  | "tips"
  | "insurance"
  | "tax"
  | "optional"
  | "flightsDom"
  | "flightsIntl"
  | "visa";

export type TourLabels = {
  price: string;
  priceIndian: string;
  priceForeign: string;
  perPerson: string;
  duration: string;
  start: string;
  exclusions: string;
  bestTime: string;
  faq: string;
  related: string;
  visaText: string;
  visaLink: string;
  home: string;
  breadcrumb: string;
  fullDay: string;
  nightsDays: (nights: number, days: number) => string;
  days: (days: number) => string;
  hours: (hours: number) => string;
};

/** Russian plural form for 1 / 2-4 / 5+. */
const ru = (n: number, one: string, few: string, many: string) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
};
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const TOUR_LABELS: Record<TourLocale, TourLabels> = {
  en: {
    price: "Price from",
    priceIndian: "Indian travellers",
    priceForeign: "foreign travellers",
    perPerson: "per person",
    duration: "Duration",
    start: "Starts from",
    exclusions: "Exclusions",
    bestTime: "Best time to visit",
    faq: "Frequently asked questions",
    related: "Related tours",
    visaText: "Need a visa for this trip?",
    visaLink: "See our visa services in Goa",
    home: "Home",
    breadcrumb: "Breadcrumb",
    fullDay: "Full day",
    nightsDays: (n, d) => `${plural(n, "night", "nights")} / ${plural(d, "day", "days")}`,
    days: (d) => plural(d, "day", "days"),
    hours: (h) => plural(h, "hour", "hours"),
  },
  fr: {
    price: "Prix à partir de",
    priceIndian: "voyageurs indiens",
    priceForeign: "voyageurs étrangers",
    perPerson: "par personne",
    duration: "Durée",
    start: "Départ de",
    exclusions: "Non inclus",
    bestTime: "Meilleure période",
    faq: "Questions fréquentes",
    related: "Circuits similaires",
    visaText: "Besoin d'un visa pour ce voyage ?",
    visaLink: "Voir nos services de visa à Goa",
    home: "Accueil",
    breadcrumb: "Fil d'Ariane",
    fullDay: "Journée complète",
    nightsDays: (n, d) => `${plural(n, "nuit", "nuits")} / ${plural(d, "jour", "jours")}`,
    days: (d) => plural(d, "jour", "jours"),
    hours: (h) => plural(h, "heure", "heures"),
  },
  it: {
    price: "Prezzo da",
    priceIndian: "viaggiatori indiani",
    priceForeign: "viaggiatori stranieri",
    perPerson: "a persona",
    duration: "Durata",
    start: "Partenza da",
    exclusions: "Non incluso",
    bestTime: "Periodo migliore",
    faq: "Domande frequenti",
    related: "Tour correlati",
    visaText: "Serve un visto per questo viaggio?",
    visaLink: "Scopri i nostri servizi visti a Goa",
    home: "Home",
    breadcrumb: "Percorso di navigazione",
    fullDay: "Giornata intera",
    nightsDays: (n, d) => `${plural(n, "notte", "notti")} / ${plural(d, "giorno", "giorni")}`,
    days: (d) => plural(d, "giorno", "giorni"),
    hours: (h) => plural(h, "ora", "ore"),
  },
  de: {
    price: "Preis ab",
    priceIndian: "indische Reisende",
    priceForeign: "ausländische Reisende",
    perPerson: "pro Person",
    duration: "Dauer",
    start: "Start in",
    exclusions: "Nicht inbegriffen",
    bestTime: "Beste Reisezeit",
    faq: "Häufige Fragen",
    related: "Ähnliche Touren",
    visaText: "Brauchen Sie ein Visum für diese Reise?",
    visaLink: "Zu unserem Visaservice in Goa",
    home: "Startseite",
    breadcrumb: "Brotkrümelnavigation",
    fullDay: "Ganzer Tag",
    nightsDays: (n, d) => `${plural(n, "Nacht", "Nächte")} / ${plural(d, "Tag", "Tage")}`,
    days: (d) => plural(d, "Tag", "Tage"),
    hours: (h) => plural(h, "Stunde", "Stunden"),
  },
  ru: {
    price: "Цена от",
    priceIndian: "для граждан Индии",
    priceForeign: "для иностранных туристов",
    perPerson: "с человека",
    duration: "Продолжительность",
    start: "Начало тура",
    exclusions: "Не включено",
    bestTime: "Лучшее время для поездки",
    faq: "Частые вопросы",
    related: "Похожие туры",
    visaText: "Нужна виза для этой поездки?",
    visaLink: "Наши визовые услуги на Гоа",
    home: "Главная",
    breadcrumb: "Навигационная цепочка",
    fullDay: "Целый день",
    nightsDays: (n, d) => `${ru(n, "ночь", "ночи", "ночей")} / ${ru(d, "день", "дня", "дней")}`,
    days: (d) => ru(d, "день", "дня", "дней"),
    hours: (h) => ru(h, "час", "часа", "часов"),
  },
};

export const EXCLUSION_LABELS: Record<ExclusionKey, Record<TourLocale, string>> = {
  meals: {
    en: "Meals that are not listed in the inclusions",
    fr: "Repas non mentionnés dans les prestations incluses",
    it: "Pasti non indicati tra i servizi inclusi",
    de: "Mahlzeiten, die nicht bei den Leistungen genannt sind",
    ru: "Питание, не указанное в списке включённых услуг",
  },
  lunch: {
    en: "Lunch",
    fr: "Déjeuner",
    it: "Pranzo",
    de: "Mittagessen",
    ru: "Обед",
  },
  drinks: {
    en: "Alcohol and extra drinks",
    fr: "Alcool et boissons supplémentaires",
    it: "Alcolici e bevande extra",
    de: "Alkohol und zusätzliche Getränke",
    ru: "Алкоголь и дополнительные напитки",
  },
  bar: {
    en: "Drinks from the bar",
    fr: "Boissons du bar",
    it: "Bevande dal bar",
    de: "Getränke aus der Bar",
    ru: "Напитки из бара",
  },
  personal: {
    en: "Personal expenses such as shopping, laundry and phone calls",
    fr: "Dépenses personnelles : achats, blanchisserie, téléphone",
    it: "Spese personali come acquisti, lavanderia e telefonate",
    de: "Persönliche Ausgaben wie Einkäufe, Wäscherei und Telefonate",
    ru: "Личные расходы: покупки, стирка, телефонные звонки",
  },
  tips: {
    en: "Tips for guides and drivers",
    fr: "Pourboires pour les guides et les chauffeurs",
    it: "Mance per guide e autisti",
    de: "Trinkgelder für Reiseleiter und Fahrer",
    ru: "Чаевые гидам и водителям",
  },
  insurance: {
    en: "Travel insurance",
    fr: "Assurance voyage",
    it: "Assicurazione di viaggio",
    de: "Reiseversicherung",
    ru: "Туристическая страховка",
  },
  tax: {
    en: "GST and TCS, where they apply",
    fr: "Taxes indiennes GST et TCS, le cas échéant",
    it: "Tasse indiane GST e TCS, se dovute",
    de: "Indische Steuern GST und TCS, falls sie anfallen",
    ru: "Индийские налоги GST и TCS, если они применяются",
  },
  optional: {
    en: "Optional activities that are not in the itinerary",
    fr: "Activités facultatives non prévues au programme",
    it: "Attività facoltative non previste dal programma",
    de: "Optionale Aktivitäten, die nicht im Programm stehen",
    ru: "Дополнительные развлечения, не указанные в программе",
  },
  flightsDom: {
    en: "Flights or trains to the starting city and back",
    fr: "Vols ou trains aller-retour jusqu'à la ville de départ",
    it: "Voli o treni di andata e ritorno per la città di partenza",
    de: "Flüge oder Züge zum Startort und zurück",
    ru: "Авиа- или железнодорожные билеты до города начала тура и обратно",
  },
  flightsIntl: {
    en: "International flights",
    fr: "Vols internationaux",
    it: "Voli internazionali",
    de: "Internationale Flüge",
    ru: "Международные авиабилеты",
  },
  visa: {
    en: "Visa fees",
    fr: "Frais de visa",
    it: "Costi del visto",
    de: "Visagebühren",
    ru: "Визовые сборы",
  },
};

/** Start cities whose name changes between languages. English is the fallback. */
export const CITY_NAMES: Record<string, Partial<Record<TourLocale, string>>> = {
  Goa: { ru: "Гоа" },
  Delhi: { ru: "Дели" },
  Aurangabad: { ru: "Аурангабад" },
  Cochin: { ru: "Кочин" },
  Jodhpur: { ru: "Джодхпур" },
  Jaipur: { ru: "Джайпур" },
  Amritsar: { ru: "Амритсар" },
  Trivandrum: { ru: "Тривандрам" },
  Srinagar: { ru: "Сринагар" },
  Bagdogra: { ru: "Багдогра" },
  Leh: { ru: "Лех" },
  Guwahati: { ru: "Гувахати" },
  Colombo: { ru: "Коломбо" },
  Bali: { ru: "Бали" },
  Hanoi: { fr: "Hanoï", ru: "Ханой" },
  Singapore: { fr: "Singapour", de: "Singapur", ru: "Сингапур" },
  Bangkok: { ru: "Бангкок" },
  Istanbul: { ru: "Стамбул" },
  Dubai: { fr: "Dubaï", ru: "Дубай" },
  "Hong Kong": { de: "Hongkong", ru: "Гонконг" },
  Baku: { fr: "Bakou", ru: "Баку" },
  "Luang Prabang": { ru: "Луангпрабанг" },
  Tbilisi: { fr: "Tbilissi", de: "Tiflis", ru: "Тбилиси" },
  Tokyo: { de: "Tokio", ru: "Токио" },
  Almaty: { ru: "Алматы" },
  Kathmandu: { fr: "Katmandou", ru: "Катманду" },
};
