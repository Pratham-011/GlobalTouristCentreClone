import { SITE_URL } from "@/lib/site";
import { buildLocalizedUrl } from "@/lib/i18n/seo";
import { ogImage } from "./og-image";

export const TRAVEL_AGENCY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Global Tourist Centre",
  url: "https://globaltouristcentre.com/",
  logo: "https://globaltouristcentre.com/assets/logo.webp",
  telephone: "+919067972295",
  email: "info@globaltouristcentre.com",
  foundingDate: "2010",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ground Floor, 1492/3GFS-7, Benaulim Beach Road, Vasvaddo",
    addressLocality: "Benaulim",
    addressRegion: "Goa",
    postalCode: "403716",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/globaltouristcentre/",
    "https://in.pinterest.com/globaltouristcentregoa/",
  ],
};

type BlogPost = {
  /** Path without the language, e.g. "/blog/kerala/". */
  path: string;
  /** Publish date. Month only where the exact day is not known. */
  date: string;
  image: string;
};

const BLOG_POSTS: Record<string, BlogPost> = {
  andaman: {
    path: "/blog/andaman/",
    date: "2026-07",
    image: "/assets/hero/Andaman-hero.webp",
  },
  kerala: {
    path: "/blog/kerala/",
    date: "2025-06",
    image: "/assets/hero/Kerala-hero.webp",
  },
  "colonial-heritage-of-goa-and-india": {
    path: "/blog/colonial-heritage-of-goa-and-india/",
    date: "2026-07-11",
    image: "/assets/blog/goa/Basilica.png",
  },
  "a-day-in-south-goa": {
    path: "/blog/a-day-in-south-goa/",
    date: "2026-10-28",
    image: "/assets/destinations/South-goa/south-goa-sunset.webp",
  },
  "goa-packing-list-for-women": {
    path: "/blog/goa-packing-list-for-women/",
    date: "2026-10-27",
    image: "/assets/blog/goa/goa-packing-list-thumbnail.jpeg",
  },
};

export function blogPostingSchema(
  slug: string,
  headline: string,
  description: string,
  locale = "en"
) {
  const post = BLOG_POSTS[slug];
  const url = buildLocalizedUrl(locale, post.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    image: `${SITE_URL}${ogImage(post.image)}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: "Global Tourist Centre Team",
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: "Global Tourist Centre",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo.webp`,
      },
    },
    mainEntityOfPage: url,
  };
}
