import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { BlogExtras } from "@/components/seo/blog-extras";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";
import KeralaBlogPage from "./keralaclient";

type PageProps = {
  params: {
    locale: string;
  };
};

/* ------------------------------------------------------------------ */
/* STATIC PARAMS */
/* ------------------------------------------------------------------ */
export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

/* ------------------------------------------------------------------ */
/* SEO METADATA (i18n-aware) */
/* ------------------------------------------------------------------ */
export function generateMetadata({ params }: PageProps): Metadata {
  const { locale } = params;
  const t = getTranslations(locale);

  const title = t.blogKerala.metadata.title;
  const description = t.blogKerala.metadata.description;
  const image = ogImage("/assets/hero/Kerala-hero.webp");
  const canonical = `https://globaltouristcentre.com/${locale}/blog/kerala/`;

  return {
    title,
    description,
    alternates: {
      canonical,
            languages: {
        en: "https://globaltouristcentre.com/blog/kerala/",
        it: "https://globaltouristcentre.com/it/blog/kerala/",
        fr: "https://globaltouristcentre.com/fr/blog/kerala/",
        de: "https://globaltouristcentre.com/de/blog/kerala/",
        ru: "https://globaltouristcentre.com/ru/blog/kerala/",
        "x-default": "https://globaltouristcentre.com/blog/kerala/",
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
  };
}

/* ------------------------------------------------------------------ */
/* PAGE */
/* ------------------------------------------------------------------ */
export default function KeralaBlog({ params }: PageProps) {
  return (
    <>
      <KeralaBlogPage />
      <BlogExtras slug="kerala" locale={params.locale} />
    </>
  );
}
