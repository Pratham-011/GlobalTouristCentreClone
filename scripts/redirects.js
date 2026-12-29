/* Old URLs and where they go now. After a change, run `npm run seo:files`
   (the build also runs it) to update vercel.json and public/.htaccess.
   Always point an old URL straight to the final page. */

/** Same rule in every language. */
const ALL_LANGUAGES = {
  "/destinations/domestic/wondrous-wildernest-tour-package/":
    "/destinations/domestic/goa-honeymoon-package/",
  "/destinations/international/vitnam-tour-package-from-goa/":
    "/destinations/international/vietnam-tour-package-from-goa/",
  "/destinations/international/7n-8d-vietam-tour-package/":
    "/destinations/international/7n-8d-vietnam-tour-package/",
  "/destinations/international/combodia-tour-package/":
    "/destinations/international/cambodia-tour-package/",
  "/destinations/international/phuket-krabi-tour-package/":
    "/destinations/international/",
  "/destinations/day-trips/hampi-day-excursions/":
    "/destinations/domestic/hampi-badami-tour-package/",
  "/destinations/day-trips/delhi-agra-1n-2d-trip-package/":
    "/destinations/domestic/delhi-agra-1n-2d-trip-package/",
  "/destinations/day-trips/aurangabad-day-excursions/":
    "/destinations/domestic/aurangabad-day-excursions/",
  "/destinations/day-trips/1n-2d-shimoga-trip-package/":
    "/destinations/domestic/1n-2d-shimoga-trip-package/",
  // Spelling corrected
  "/destinations/day-trips/dudhsagar-waterfal-excursion/":
    "/destinations/day-trips/dudhsagar-waterfall-excursion/",
  "/destinations/day-trips/south-goa-day-exursion/":
    "/destinations/day-trips/south-goa-day-excursion/",
  "/services/domestice-and-international-trips/":
    "/services/domestic-and-international-trips/",
  "/luxury-trips/mahraja-train-tour-package/":
    "/luxury-trips/maharaja-train-tour-package/",
  // One page for both Japan cruises
  "/cruises/international/japan-cruise-11-nights-12-days/":
    "/cruises/international/japan-cruise/",
  "/cruises/international/japan-korea-cruise-7-nights-8-days/":
    "/cruises/international/japan-cruise/",
  // Pages that had no content
  "/destinations/day-trips/goa-sightseeing-tour/": "/destinations/day-trips/",
};

/** English pages that were merged into a country page. */
const ENGLISH = {
  "/destinations/international/singapore-malaysia-tour-package/":
    "/singapore-malaysia-tour-packages/",
  "/destinations/international/singapore-tour-package/":
    "/singapore-malaysia-tour-packages/",
  "/destinations/international/baku-tour-package/": "/azerbaijan-tour-packages/",
};

/** Translated pages. They keep their own Singapore and Malaysia tour page. */
const TRANSLATED = {
  "/destinations/international/singapore-tour-package/":
    "/destinations/international/singapore-malaysia-tour-package/",
};

/** Everything below the old path goes to one page, in every language. */
const FOLDERS = {
  "/destinations/luxury/": "/luxury-trips/",
};

module.exports = { ALL_LANGUAGES, ENGLISH, TRANSLATED, FOLDERS };
