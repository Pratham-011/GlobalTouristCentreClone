import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";
import FlightBookingPage from "./flightclient";

/* ================================
   Types
================================ */
type PageProps = {
  params: {
    locale: string;
  };
};

/* ================================
   Static Params (required for SSG)
================================ */
export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

/* ================================
   SEO Metadata
================================ */
export function generateMetadata({ params }: PageProps): Metadata {
  const { locale } = params;
  const t = getTranslations(locale);

  const title = t.servicePages.flightBooking.metadata.title;
  const description = t.servicePages.flightBooking.metadata.description;

  /** 2️⃣ Page hero image (ABSOLUTE URL preferred) */
  const image = ogImage("/assets/hero/flight-booking-hero.webp");

  /** 3️⃣ Canonical URL */
  const canonical = `https://globaltouristcentre.com/${locale}/services/flight-booking/`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: "https://globaltouristcentre.com/services/flight-booking/",
        it: "https://globaltouristcentre.com/it/services/flight-booking/",
        fr: "https://globaltouristcentre.com/fr/services/flight-booking/",
        de: "https://globaltouristcentre.com/de/services/flight-booking/",
        ru: "https://globaltouristcentre.com/ru/services/flight-booking/",
        "x-default": "https://globaltouristcentre.com/services/flight-booking/",
      },
    },
    openGraph: {
      url: canonical,
      title,
      description,
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

/* ================================ */
/* PAGE */
/* ================================ */
export default function FlightBooking() {
  return <FlightBookingPage />;
}