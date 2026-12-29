import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og-image";
import { BlogExtras } from "@/components/seo/blog-extras";
import { HeroSection } from "@/components-eng/hero-section";
import { SouthGoaDayBlogContent, faqs } from "@/components/SouthGoaDayBlogContent";

export const metadata: Metadata = {
  title: "A Day in South Goa: Experience Goa Like a Local",
  description:
    "Plan a South Goa day trip with beaches, heritage, local food, airport tips, 2 to 4 day itineraries and answers to common South Goa travel questions.",
  keywords: ["South Goa day trip", "Things to do in South Goa", "South Goa one day itinerary", "south goa beaches"],
  alternates: { canonical: "https://globaltouristcentre.com/blog/a-day-in-south-goa/" },
  openGraph: {
      url: "https://globaltouristcentre.com/blog/a-day-in-south-goa/",
    title: "A Day in South Goa: Experience Goa Like a Local",
    description:
      "Plan a South Goa day trip with beaches, heritage, local food, airport tips, 2 to 4 day itineraries and answers to common South Goa travel questions.",
    type: "article",
    images: [ogImage("/assets/destinations/South-goa/south-goa-sunset.webp")],
  },
};

export default function SouthGoaDayBlog() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <>
      <HeroSection title="A Day in South Goa: Experience Goa Like a Local" backgroundQuery="Goa-hero" />
      <SouthGoaDayBlogContent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BlogExtras slug="a-day-in-south-goa" locale={"en"} />
    </>
  );
}
