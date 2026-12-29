import { TOUR_CATEGORIES } from "./tour-slugs";

/* These English tour pages were merged into the country pages, because both
   targeted the same search. The old URLs redirect (see lib/redirects.js).
   Translated tour pages stay: the country pages exist in English only. */
export const MERGED_TOURS: Record<string, string> = {
  "singapore-malaysia-tour-package": "/singapore-malaysia-tour-packages/",
  "baku-tour-package": "/azerbaijan-tour-packages/",
};

export function getTourCategory(slug: string): string | null {
  for (const [category, tours] of Object.entries(TOUR_CATEGORIES)) {
    if ((tours as readonly string[]).includes(slug)) return category;
  }
  return null;
}

/** Path of a tour page in the given language. */
export function getTourHref(slug: string, locale = "en"): string {
  if (locale === "en" && MERGED_TOURS[slug]) return MERGED_TOURS[slug];
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${prefix}/destinations/${getTourCategory(slug)}/${slug}/`;
}
