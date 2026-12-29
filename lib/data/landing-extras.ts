import type { Metadata } from "next";

import { buildAlternates, buildLocalizedUrl } from "@/lib/i18n/seo";
import { ogImage } from "@/lib/seo/og-image";
import type { LandingPageData } from "./landing-pages";
import {
  getRelatedTours,
  getTourExtras,
  getTourText,
  type RelatedTour,
  type TourText,
} from "./tour-extras";

export type LandingExtras = {
  text: TourText;
  exclusions: string[] | null;
  bestTime: string | null;
  related: RelatedTour[];
  visaHref: string | null;
};

export function getLandingMetadata(data: LandingPageData): Metadata {
  const url = buildLocalizedUrl("en", data.slug);
  const image = {
    url: ogImage(data.heroImage),
    width: 1200,
    height: 630,
    alt: data.h1,
  };
  // The matching tour page stands in for this page in the other languages
  const languages = data.tourSlug
    ? {
        ...buildAlternates(`/destinations/international/${data.tourSlug}`)!.languages,
        en: url,
        "x-default": url,
      }
    : undefined;

  return {
    title: data.titleTag,
    description: data.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      title: data.titleTag,
      description: data.metaDescription,
      url,
      type: "website",
      siteName: "Global Tourist Centre",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: data.titleTag,
      description: data.metaDescription,
      images: [image],
    },
  };
}

/** Tour details for a country landing page. Runs on the server only. */
export function getLandingExtras(data: LandingPageData): LandingExtras {
  if (data.tourSlug) return getTourExtras(data.tourSlug, "en");
  return {
    text: getTourText("en"),
    exclusions: null,
    bestTime: data.bestTime ?? null,
    related: getRelatedTours(data.related ?? [], "en"),
    visaHref: null,
  };
}
