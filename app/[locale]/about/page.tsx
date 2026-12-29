import { AboutHero } from "./AboutHero";
import { AboutIntro } from "./AboutIntro";
import { AboutValues } from "./AboutValues";
import { AboutTeam } from "./AboutTeam";
import { AboutTestimonials } from "./AboutTestimonials";
import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";

type PageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = getTranslations(params.locale);
  const title = t.metadata?.about?.title || "About Us | Global Tourist Centre";
  const description = t.metadata?.about?.description || "Learn about Global Tourist Centre - your trusted travel partner since 2010.";
  const image = ogImage("/assets/hero/About-hero.webp");
  const canonical = `https://globaltouristcentre.com/${params.locale}/about/`; 

  return {
    title,
    description,
    alternates: {
      canonical,
            languages: {
        en: "https://globaltouristcentre.com/about/",
        it: "https://globaltouristcentre.com/it/about/",
        fr: "https://globaltouristcentre.com/fr/about/",
        de: "https://globaltouristcentre.com/de/about/",
        ru: "https://globaltouristcentre.com/ru/about/",
        "x-default": "https://globaltouristcentre.com/about/",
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

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutValues />
      <AboutTeam />
      <AboutTestimonials />
    </>
  );
}
