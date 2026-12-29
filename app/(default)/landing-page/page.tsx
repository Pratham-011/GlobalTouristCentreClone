import type React from "react";
import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";

import { OfferBanner } from "@/components-eng/offer-banner";
import { getTranslations } from "@/lib/i18n/getTranslations";

import dynamic from "next/dynamic";

const Testimonials = dynamic(() => import("./Testimonials"));
const Memories = dynamic(() => import("./Memories"));
const Services = dynamic(() => import("./Services"));
const CuratedTravel = dynamic(() => import("./CuratedTravel"));
import Signature from "./Signature";
import Hero from "./Hero";

/* ------------------------------------------------------------------ */
/* TRANSLATIONS (ENGLISH SOURCE OF TRUTH) */
/* ------------------------------------------------------------------ */
const t = getTranslations("en");

/* ------------------------------------------------------------------ */
/* METADATA (ENGLISH ONLY) */
/* ------------------------------------------------------------------ */
export const metadata: Metadata = {
  title: t.metadata.landingPage.title,
  description: t.metadata.landingPage.description,
  alternates: {
    canonical: "https://globaltouristcentre.com/landing-page/",
          languages: {
        en: "https://globaltouristcentre.com/landing-page/",
        it: "https://globaltouristcentre.com/it/landing-page/",
        fr: "https://globaltouristcentre.com/fr/landing-page/",
        de: "https://globaltouristcentre.com/de/landing-page/",
        ru: "https://globaltouristcentre.com/ru/landing-page/",
        "x-default": "https://globaltouristcentre.com/landing-page/",
      },
  },
  openGraph: {
    title: t.metadata.landingPage.title,
    description: t.metadata.landingPage.description,
    images: [ogImage("/assets/luxury-travel-destination-mountains-sunset.webp")],
    siteName: t.metadata.brandname,
    type: "website",
    url: "https://globaltouristcentre.com/landing-page/",
  },
  twitter: {
    title: t.metadata.landingPage.title,
    description: t.metadata.landingPage.description,
    card: "summary_large_image",
    images: [
      {
        url: ogImage("/assets/luxury-travel-destination-mountains-sunset.webp"),
        width: 1200,
        height: 630,
        alt: t.metadata.landingPage.title,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* ------------------------------------------------------------------ */
/* PAGE */
/* ------------------------------------------------------------------ */
export default function LandingPage() {
  return (
    <div className="bg-background">
      {/* Skip to main content link for accessibility */}
      <a className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md">
        Skip to booking form
      </a>

      {/* MAIN LANDMARK */}
      <main id="main-content">

        {/* Sections */}
        <Hero />
        <OfferBanner />
        <Signature />
        <CuratedTravel />
        <Services />
        <Testimonials />
        <Memories />
      </main>
    </div>
  );
}
