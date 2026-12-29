import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";
import CustomizedGroupTripPage from "./customizedclient";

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

  const title = t.servicePages.groupTrip.metadata.title;
  const description = t.servicePages.groupTrip.metadata.description;

    /** 2️⃣ Page hero image (ABSOLUTE URL preferred) */
  const image = ogImage("/assets/services/group-tour-about.webp");

  /** 3️⃣ Canonical URL */
  const canonical = `https://globaltouristcentre.com/${locale}/services/customized-group-tours/`;


  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: "https://globaltouristcentre.com/services/customized-group-tours/",
        it: "https://globaltouristcentre.com/it/services/customized-group-tours/",
        fr: "https://globaltouristcentre.com/fr/services/customized-group-tours/",
        de: "https://globaltouristcentre.com/de/services/customized-group-tours/",
        ru: "https://globaltouristcentre.com/ru/services/customized-group-tours/",
        "x-default": "https://globaltouristcentre.com/services/customized-group-tours/",
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonical,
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
  };
}

/* ------------------------------------------------------------------ */
/* PAGE */
/* ------------------------------------------------------------------ */
export default function CustomizedGroupTripDocumentation() {
  return <CustomizedGroupTripPage />;
}