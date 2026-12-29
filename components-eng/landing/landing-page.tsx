import { LandingClient } from "./landing-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getLandingExtras } from "@/lib/data/landing-extras";
import type { LandingPageData } from "@/lib/data/landing-pages";
import { getFaqSchema, getTourSchema } from "@/lib/data/tour-extras";
import { ogImage } from "@/lib/seo/og-image";

export function LandingPage({ data }: { data: LandingPageData }) {
  return (
    <>
      {data.tourSlug && (
        <JsonLd data={getTourSchema(data.tourSlug, "en", ogImage(data.heroImage))} />
      )}
      <JsonLd data={getFaqSchema(data.faqs)} />
      <LandingClient data={data} extras={getLandingExtras(data)} />
    </>
  );
}
