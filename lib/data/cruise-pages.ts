import type { Metadata } from "next";

import { localizeCruise, translateCruiseText } from "./cruise-i18n";
import { getCruiseHref, type Cruise, type CruiseCategory } from "./cruises";
import { buildAlternates, buildLocalizedUrl } from "@/lib/i18n/seo";
import { ogImage } from "@/lib/seo/og-image";
import type { Locale } from "@/lib/i18n/translations";

export type CruiseListingPage = {
  path: string;
  title: string;
  subtitle: string;
  /** File name in /assets/hero, without the extension. */
  heroImage: string;
  categories: CruiseCategory[];
  metaTitle: string;
  metaDescription: string;
};

export const CRUISE_LISTINGS: Record<
  "all" | CruiseCategory,
  CruiseListingPage
> = {
  all: {
    path: "/cruises/",
    title: "Cruise Packages",
    subtitle: "Sail along India's coasts or explore Japan by sea.",
    heroImage: "Cordelia-Cruise-hero",
    categories: ["domestic", "international"],
    metaTitle: "Cruise Packages: Domestic & International | GTC",
    metaDescription:
      "Domestic and international cruise packages from GTC. Choose Cordelia sailings along India's coasts, or 7-night and 11-night Japan cruises from Tokyo.",
  },
  domestic: {
    path: "/cruises/domestic/",
    title: "Domestic Cruises",
    subtitle: "Short sea holidays along India's west and east coasts.",
    heroImage: "Cordelia-Cruise-hero",
    categories: ["domestic"],
    metaTitle: "Domestic Cruises in India | GTC",
    metaDescription:
      "Domestic cruise packages in India with Cordelia Cruises. West and east coast sailings from 2 to 10 nights, with inclusions to download as a PDF.",
  },
  international: {
    path: "/cruises/international/",
    title: "International Cruises",
    subtitle: "See several destinations in one trip, and unpack only once.",
    heroImage: "International-Cruise-hero",
    categories: ["international"],
    metaTitle: "International Cruise Packages | GTC",
    metaDescription:
      "International cruise packages from Global Tourist Centre: 7 nights in Japan and Korea, or 11 nights in Japan, both from Tokyo.",
  },
};

function buildMetadata(
  path: string,
  title: string,
  description: string,
  image: string,
  locale: Locale
): Metadata {
  const url = buildLocalizedUrl(locale, path);
  return {
    title,
    description,
    alternates: { ...buildAlternates(path), canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: ogImage(image), width: 1200, height: 630, alt: title }],
      type: "website",
    },
  };
}

export function getListingMetadata(
  listing: CruiseListingPage,
  locale: Locale = "en"
): Metadata {
  return buildMetadata(
    listing.path,
    translateCruiseText(listing.metaTitle, locale),
    translateCruiseText(listing.metaDescription, locale),
    `/assets/hero/${listing.heroImage}.webp`,
    locale
  );
}

export function getCruiseMetadata(
  cruise: Cruise,
  locale: Locale = "en"
): Metadata {
  const { metaTitle, metaDescription, heroImage } = localizeCruise(
    cruise,
    locale
  );
  return buildMetadata(
    getCruiseHref(cruise),
    metaTitle,
    metaDescription,
    heroImage,
    locale
  );
}
