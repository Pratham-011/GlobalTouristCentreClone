"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { JsonLd } from "./json-ld";
import { TOUR_LABELS, type TourLocale } from "@/lib/data/tour-labels";
import { useI18n } from "@/lib/i18n/context";
import { SITE_URL } from "@/lib/site";

type Crumb = { name: string; path: string };

/** Pages that do not sit in the site structure (ads, forms, unlisted pages). */
const HIDDEN = ["landing-page", "thank-you", "enroll"];

const COUNTRY_PAGES: Record<string, string> = {
  "vietnam-tour-packages": "Vietnam tour packages",
  "singapore-malaysia-tour-packages": "Singapore Malaysia tour packages",
  "azerbaijan-tour-packages": "Azerbaijan tour packages",
};

/** Names that are not in the translation files. */
const PAGE_NAMES: Record<string, Record<TourLocale, string>> = {
  cruises: {
    en: "Cruises",
    fr: "Croisières",
    it: "Crociere",
    de: "Kreuzfahrten",
    ru: "Круизы",
  },
  "japan-cruise": {
    en: "Japan Cruise from Tokyo",
    fr: "Croisière au Japon depuis Tokyo",
    it: "Crociera in Giappone da Tokyo",
    de: "Japan-Kreuzfahrt ab Tokio",
    ru: "Круиз по Японии из Токио",
  },
  "cordelia-cruise-package": {
    en: "Cordelia Cruise Packages",
    fr: "Croisières Cordelia",
    it: "Crociere Cordelia",
    de: "Cordelia-Kreuzfahrten",
    ru: "Круизы Cordelia",
  },
  "privacy-policy": {
    en: "Privacy Policy",
    fr: "Politique de confidentialité",
    it: "Informativa sulla privacy",
    de: "Datenschutzrichtlinie",
    ru: "Политика конфиденциальности",
  },
  "terms-and-conditions": {
    en: "Terms & Conditions",
    fr: "Conditions générales",
    it: "Termini e condizioni",
    de: "Allgemeine Geschäftsbedingungen",
    ru: "Условия и положения",
  },
  "goa-packing-list-for-women": {
    en: "Goa Packing List for Women",
    fr: "Que mettre dans sa valise pour Goa",
    it: "Cosa mettere in valigia per Goa",
    de: "Goa-Packliste für Frauen",
    ru: "Что взять с собой на Гоа",
  },
  "a-day-in-south-goa": {
    en: "A Day in South Goa",
    fr: "A Day in South Goa",
    it: "A Day in South Goa",
    de: "A Day in South Goa",
    ru: "A Day in South Goa",
  },
};

function getName(segments: string[], t: any, locale: TourLocale): string | null {
  const [section, second] = segments;
  const slug = segments[segments.length - 1];

  if (PAGE_NAMES[slug]) return PAGE_NAMES[slug][locale];

  switch (section) {
    case "about":
      return t.nav.about;
    case "contact-us":
      return t.nav.contact;
    case "destinations":
      if (segments.length === 1) return t.nav.destinations;
      if (segments.length === 2) {
        return {
          domestic: t.nav.domesticTrip,
          international: t.nav.internationalTrip,
          "day-trips": t.nav.dayTrip,
        }[second as "domestic" | "international" | "day-trips"];
      }
      return (
        t.trips?.[slug]?.title ??
        t.tourData?.[slug]?.page?.hero?.herotitle ??
        t.tourData?.[slug]?.page?.hero?.title
      );
    case "cruises":
      if (segments.length === 2) {
        return second === "domestic"
          ? t.nav.domesticCruise
          : t.nav.internationalCruise;
      }
      return null;
    case "luxury-trips":
      if (segments.length === 1) return t.nav.luxuryDestinations;
      return (
        t.luxuryTourPackages?.[slug]?.hero_section?.title ??
        t.luxuryPages?.[slug]?.hero?.title ??
        t.luxuryTrain?.[slug]?.hero?.title
      );
    case "services":
      if (segments.length === 1) return t.nav.services;
      return {
        "customize-tour-package": t.servicePages.customizeTripPackage.heroTitle,
        "customized-group-tours": t.servicePages.groupTrip.heroTitle,
        "domestic-and-international-trips":
          t.servicePages.domesticInternational.hero.title,
        "flight-booking": t.servicePages.flightBooking.heroTitle,
        "hotel-booking": t.servicePages.hotelBooking.heroTitle,
        "visa-agent-in-goa": t.servicePages.visaAgent.heroTitle,
      }[slug];
    case "blog":
      if (segments.length === 1) return t.nav.blog;
      return {
        andaman: t.blog.andamanTitle,
        kerala: t.blog.keralaTitle,
        "colonial-heritage-of-goa-and-india": t.blog.goaTitle,
      }[slug];
    default:
      return null;
  }
}

/** Shows where the page sits in the site. Not shown on the home page. */
export function Breadcrumbs() {
  const { t, locale } = useI18n();
  const labels = TOUR_LABELS[locale as TourLocale];
  const base = locale === "en" ? "" : `/${locale}`;
  const segments = (usePathname() ?? "/")
    .slice(base.length)
    .split("/")
    .filter(Boolean);

  if (segments.length === 0 || HIDDEN.includes(segments[0])) return null;

  const crumbs: Crumb[] = [{ name: labels.home, path: `${base}/` }];

  if (COUNTRY_PAGES[segments[0]]) {
    crumbs.push(
      { name: t.nav.destinations, path: "/destinations/" },
      { name: t.nav.internationalTrip, path: "/destinations/international/" },
      { name: COUNTRY_PAGES[segments[0]], path: `/${segments[0]}/` }
    );
  } else {
    for (let length = 1; length <= segments.length; length++) {
      // There is no /legal/ page to link to
      if (segments[length - 1] === "legal") continue;
      const name = getName(segments.slice(0, length), t, locale as TourLocale);
      if (!name) return null; // Not-found page
      crumbs.push({ name, path: `${base}/${segments.slice(0, length).join("/")}/` });
    }
  }

  return (
    <nav
      aria-label={labels.breadcrumb}
      className="border-t border-slate-200 bg-slate-50"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path}`,
          })),
        }}
      />
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-4 text-sm text-slate-600 sm:px-6 lg:px-8">
        {crumbs.map((crumb, index) => (
          <Fragment key={crumb.path}>
            {index > 0 && (
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </li>
            )}
            <li>
              {index === crumbs.length - 1 ? (
                <span aria-current="page" className="font-medium text-slate-900">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="hover:underline">
                  {crumb.name}
                </Link>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
