import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { BlogExtras } from "@/components/seo/blog-extras";
import { TRANSLATED_LOCALES } from "@/lib/data/tour-slugs";
import GoaPackingListClient from "./goa-packing-list-client";
import { getFaqSchema } from "./faq-schema";
import { getContent } from "./content";

type PageProps = {
  params: {
    locale: string;
  };
};

export function generateStaticParams() {
  return TRANSLATED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = params;
  const { title: heading, metaTitle, description } = getContent(locale).ui;
  const title = metaTitle ?? heading;
  const image = ogImage("/assets/blog/goa/goa-packing-list-thumbnail.jpeg");
  const canonical = `https://globaltouristcentre.com/${locale}/blog/goa-packing-list-for-women/`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: "https://globaltouristcentre.com/blog/goa-packing-list-for-women/",
        it: "https://globaltouristcentre.com/it/blog/goa-packing-list-for-women/",
        fr: "https://globaltouristcentre.com/fr/blog/goa-packing-list-for-women/",
        de: "https://globaltouristcentre.com/de/blog/goa-packing-list-for-women/",
        ru: "https://globaltouristcentre.com/ru/blog/goa-packing-list-for-women/",
        "x-default": "https://globaltouristcentre.com/blog/goa-packing-list-for-women/",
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

export default function GoaPackingListBlog({ params }: PageProps) {
  return (
    <>
      <GoaPackingListClient locale={params.locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(params.locale)) }} />
      <BlogExtras slug="goa-packing-list-for-women" locale={params.locale} />
    </>
  );
}
