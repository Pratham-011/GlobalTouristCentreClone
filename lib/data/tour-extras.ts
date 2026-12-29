import { getTranslations } from "@/lib/i18n/getTranslations";
import { SITE_URL } from "@/lib/site";
import { dayTrips, domesticTrips, internationalTrips } from "./destinations";
import { TOUR_CONTENT, type TourContent } from "./tour-content";
import de from "./tour-content/de.json";
import fr from "./tour-content/fr.json";
import it from "./tour-content/it.json";
import ru from "./tour-content/ru.json";
import {
  CITY_NAMES,
  EXCLUSION_LABELS,
  TOUR_LABELS,
  type TourLabels,
  type TourLocale,
} from "./tour-labels";
import { getTourCategory, getTourHref } from "./tour-links";

/* Runs on the server only. Client components receive the result as props. */

type TranslatedText = Pick<TourContent, "intro" | "bestTime" | "faqs">;

const TRANSLATED_TEXT: Record<string, Record<string, TranslatedText>> = {
  de,
  fr,
  it,
  ru,
};

export type RelatedTour = {
  slug: string;
  href: string;
  title: string;
  duration: string;
  image: string;
  alt: string;
};

export type TourFacts = { label: string; value: string; note?: string }[];

/** Labels that can be passed to a client component (no functions). */
export type TourText = {
  [K in keyof TourLabels as TourLabels[K] extends string ? K : never]: string;
};

export type TourExtras = {
  text: TourText;
  intro: string | null;
  facts: TourFacts;
  exclusions: string[];
  bestTime: string | null;
  faqs: { q: string; a: string }[];
  related: RelatedTour[];
  visaHref: string | null;
};

const TRIP_CARDS = [...domesticTrips, ...internationalTrips, ...dayTrips];

export function getTourText(locale: string): TourText {
  return Object.fromEntries(
    Object.entries(TOUR_LABELS[locale as TourLocale]).filter(
      ([, value]) => typeof value === "string"
    )
  ) as TourText;
}

/** Turns "5 Nights / 6 Days", "1 Day" or "Full Day (8:00 AM – 5:30 PM)" into the page language. */
function formatDuration(source: string, locale: TourLocale): string {
  const l = TOUR_LABELS[locale];
  const nights = source.match(/(\d+)\s*Nights?/i);
  const days = source.match(/(\d+)\s*Days?/i);
  const hours = source.match(/(\d+)\s*Hours?/i);
  if (nights && days) return l.nightsDays(Number(nights[1]), Number(days[1]));
  if (days) return l.days(Number(days[1]));
  if (hours) return l.hours(Number(hours[1]));
  return l.fullDay;
}

function getTourData(slug: string, locale: string) {
  return (getTranslations(locale) as any).tourData?.[slug];
}

/** Some translations have no price block. The price is the same in every language. */
function getPrice(slug: string, locale: string) {
  return getTourData(slug, locale)?.price ?? getTourData(slug, "en")?.price;
}

function getDuration(slug: string, locale: string): string {
  return formatDuration(
    getTourData(slug, "en")?.page?.hero?.meta?.duration ?? "",
    locale as TourLocale
  );
}

function getHeading(slug: string, locale: string): string {
  const hero = getTourData(slug, locale)?.page?.hero;
  return hero?.herotitle || hero?.title;
}

export function getRelatedTours(slugs: string[], locale: string): RelatedTour[] {
  const t = getTranslations(locale) as any;
  return slugs.map((slug) => {
    const card = TRIP_CARDS.find((trip) => trip.slug === slug);
    const title = t.trips?.[slug]?.title ?? getHeading(slug, locale);
    return {
      slug,
      href: getTourHref(slug, locale),
      title,
      duration: getDuration(slug, locale),
      image: card
        ? `/assets${card.imageQuery}`
        : getTourData(slug, "en").page.hero.backgroundImage,
      alt: (locale === "en" && card?.alt) || title,
    };
  });
}

function getFacts(slug: string, locale: TourLocale): TourFacts {
  const l = TOUR_LABELS[locale];
  const price = getPrice(slug, locale);
  const start = TOUR_CONTENT[slug].start;
  const facts: TourFacts = [];

  const indian = price?.domestic?.amount?.trim();
  const foreign = price?.international?.amount?.trim();
  if (indian && foreign) {
    facts.push({
      label: l.price,
      value: `${indian} / ${foreign}`,
      note: `${l.perPerson} (${l.priceIndian} / ${l.priceForeign})`,
    });
  } else if (indian || foreign) {
    facts.push({ label: l.price, value: indian || foreign, note: l.perPerson });
  }
  facts.push({ label: l.duration, value: getDuration(slug, locale) });
  facts.push({ label: l.start, value: CITY_NAMES[start]?.[locale] ?? start });
  return facts;
}

export function getTourExtras(slug: string, locale: string): TourExtras {
  const content = TOUR_CONTENT[slug];
  const language = locale as TourLocale;
  const isEnglish = locale === "en";
  const pageText = isEnglish ? content : TRANSLATED_TEXT[locale]?.[slug];
  const written = getTourData(slug, locale)?.exclusions as
    | { title: string; description: string }[]
    | undefined;

  return {
    text: getTourText(locale),
    intro: pageText?.intro ?? null,
    facts: getFacts(slug, language),
    exclusions: written?.length
      ? written.map((item) => `${item.title}: ${item.description}`)
      : content.exclusions.map((key) => EXCLUSION_LABELS[key][language]),
    bestTime: pageText?.bestTime ?? null,
    faqs: pageText?.faqs ?? [],
    related: getRelatedTours(content.related, locale),
    visaHref:
      getTourCategory(slug) === "international"
        ? `${isEnglish ? "" : `/${locale}`}/services/visa-agent-in-goa/`
        : null,
  };
}

function toOffer(amount: string | undefined, url: string) {
  const price = amount?.replace(/[^\d.]/g, "");
  if (!price) return null;
  return {
    "@type": "Offer",
    price,
    priceCurrency: amount!.includes("$") ? "USD" : "INR",
    url,
  };
}

/** TouristTrip data. Uses only values that the page also shows. */
export function getTourSchema(slug: string, locale: string, image: string) {
  const data = getTourData(slug, locale);
  const pageUrl = `${SITE_URL}${getTourHref(slug, locale)}`;
  const days = Array.isArray(data.itinerary)
    ? data.itinerary
    : data.itinerary?.domestic ?? [];
  const price = getPrice(slug, locale);
  const offers = [
    toOffer(price?.domestic?.amount, pageUrl),
    toOffer(price?.international?.amount, pageUrl),
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: getHeading(slug, locale),
    description: data.page?.metadata?.description,
    url: pageUrl,
    image: `${SITE_URL}${image}`,
    provider: {
      "@type": "TravelAgency",
      name: "Global Tourist Centre",
      url: `${SITE_URL}/`,
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: days.length,
      itemListElement: days.map(
        (day: { title: string; description: string }, index: number) => ({
          "@type": "ListItem",
          position: index + 1,
          name: day.title,
          description: day.description,
        })
      ),
    },
    ...(offers.length > 0 && { offers }),
  };
}

export function getFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
