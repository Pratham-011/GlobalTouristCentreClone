import React from "react";
import { HomeHero } from "./(home)/HomeHero";
import Homeintro from "./(home)/HomeIntro";
import HomeForm from "./(home)/HomeForm";
import { AboutTestimonials } from "./about/AboutTestimonials";
import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { JsonLd } from "@/components/seo/json-ld";
import { ogImage } from "@/lib/seo/og-image";
import { TRAVEL_AGENCY_SCHEMA } from "@/lib/seo/schema";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";

type PageProps = {
  params: {
    locale: string;
  };
};

export async function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const t = getTranslations(params.locale);
  const title =
    t.metadata?.home?.title ||
    "Global Tourist Centre | Your Journey Begins Here";
  const description =
    t.metadata?.home?.description ||
    "Plan your perfect vacation with GTC - Goa's leading travel agency. From domestic tours to international holidays, we offer personalized packages.";
  const image = ogImage("/assets/hero/Index-hero.webp");
  const canonical = `https://globaltouristcentre.com/${params.locale}/`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: "https://globaltouristcentre.com/",
        it: "https://globaltouristcentre.com/it/",
        fr: "https://globaltouristcentre.com/fr/",
        de: "https://globaltouristcentre.com/de/",
        ru: "https://globaltouristcentre.com/ru/",
        "x-default": "https://globaltouristcentre.com/",
      },
    },

    openGraph: {
      title,
      description,
      images: [image],
      siteName: t.metadata?.brandname,
      type: "website",
      url: canonical,
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
const page = () => {
  return (
    <>
      <JsonLd data={TRAVEL_AGENCY_SCHEMA} />
      <HomeHero />
      <Homeintro />
      <HomeForm />
      <AboutTestimonials />
    </>
  );
};

export default page;
