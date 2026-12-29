import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { BlogExtras } from "@/components/seo/blog-extras";
import GoaPackingListClient from "./goa-packing-list-client";
import { getFaqSchema } from "../../../[locale]/blog/goa-packing-list-for-women/faq-schema";

export const metadata: Metadata = {
  title: "Goa Packing List for Women: Stop Packing the Wrong Clothes!",
  description:
    "A complete Goa packing list for women: clothes for beaches and temples, beachwear, skincare, travel essentials and safety tips for foreign travellers.",
  alternates: {
    canonical: "https://globaltouristcentre.com/blog/goa-packing-list-for-women/",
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
    title: "Goa Packing List for Women: Stop Packing the Wrong Clothes!",
    description:
      "A complete Goa packing list for women: clothes for beaches and temples, beachwear, skincare, travel essentials and safety tips for foreign travellers.",
    type: "article",
    url: "https://globaltouristcentre.com/blog/goa-packing-list-for-women/",
    images: [
      {
        url: ogImage("/assets/blog/goa/goa-packing-list-thumbnail.jpeg"),
        width: 1200,
        height: 630,
        alt: "Goa packing list for women",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goa Packing List for Women: Stop Packing the Wrong Clothes!",
    description:
      "A complete Goa packing list for women: clothes for beaches and temples, beachwear, skincare, travel essentials and safety tips for foreign travellers.",
    images: [ogImage("/assets/blog/goa/goa-packing-list-thumbnail.jpeg")],
  },
};

export default function GoaPackingListBlogPage() {
  return (
    <>
      <GoaPackingListClient />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema("en")) }} />
      <BlogExtras slug="goa-packing-list-for-women" locale={"en"} />
    </>
  );
}
