import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { BlogExtras } from "@/components/seo/blog-extras";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";
import AndamanBlogPage from "./andamanclent";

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
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = params;
  const t = getTranslations(locale);

  const title = t.blogAndaman.metadata.title;
  const description = t.blogAndaman.metadata.description;
  const image = ogImage("/assets/hero/Andaman-hero.webp");
  const canonical = `https://globaltouristcentre.com/${locale}/blog/andaman/`;

  return {
    title,
    description,
    alternates: {
      canonical,
    languages: {
        en: "https://globaltouristcentre.com/blog/andaman/",
        it: "https://globaltouristcentre.com/it/blog/andaman/",
        fr: "https://globaltouristcentre.com/fr/blog/andaman/",
        de: "https://globaltouristcentre.com/de/blog/andaman/",
        ru: "https://globaltouristcentre.com/ru/blog/andaman/",
        "x-default": "https://globaltouristcentre.com/blog/andaman/",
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
export default function AndamanBlog({ params }: PageProps) {
  return (
    <>
      <AndamanBlogPage />
      <BlogExtras slug="andaman" locale={params.locale} />
    </>
  );
}
