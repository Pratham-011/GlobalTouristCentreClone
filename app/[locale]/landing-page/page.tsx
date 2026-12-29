import type React from "react"
import { OfferBanner } from "@/components/offer-banner"
import { getTranslations } from "@/lib/i18n/getTranslations";
import dynamic from "next/dynamic";

const Testimonials = dynamic(() => import("./Testimonials"));
const Memories = dynamic(() => import("./Memories"));
const Services = dynamic(() => import("./Services"));
const CuratedTravel = dynamic(() => import("./CuratedTravel"));
import Signature from "./Signature"
import Hero from "./Hero"
import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";

/* ------------------------------------------------------------------ */
/* TYPES */
/* ------------------------------------------------------------------ */
type PageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale ;
  const t = getTranslations(locale);

  const image =ogImage("/assets/luxury-travel-destination-mountains-sunset.webp");
  const canonical = `https://globaltouristcentre.com/${locale}/landing-page/`;

  const meta = t.metadata.landingPage;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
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
      title: meta.title,
      description: meta.description,
      images: [image],
      siteName: t.metadata.brandname,
      type: "website",
      url: canonical,
    },
    twitter: {
      title: meta.title,
      description: meta.description,
      card: "summary_large_image",
      images: [ 
        {
          url: image,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}


export default function LandingPage() {

  return (
    <div className=" bg-background">
      {/* Skip to main content link for accessibility */}
      <a className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md">
        Skip to booking form
      </a>
      {/* MAIN LANDMARK (IMPORTANT) */}
      <main id="main-content">

        {/* Hero Section (must contain ONE H1 internally) */}
        <Hero />

        {/* Offer */}
        <OfferBanner />

        {/* Signature Experiences */}
        <Signature />

        {/* Curated Travel Collections */}
        <CuratedTravel />

        {/* Services */}
        <Services />

        {/* Testimonials */}
        <Testimonials />

        {/* Travel Memories */}
        <Memories />
      </main>
    </div>
  );
}
