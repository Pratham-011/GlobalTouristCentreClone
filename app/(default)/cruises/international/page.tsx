import type { Metadata } from "next";

import { CruiseListing } from "@/components-eng/cruises/cruise-listing";

const title = "International Cruise Packages | Global Tourist Centre";
const description =
  "International cruise packages from Global Tourist Centre, including an 11 nights / 12 days Japan cruise from Tokyo on Diamond Princess.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cruises/international/" },
  openGraph: {
    title,
    description,
    url: "/cruises/international/",
    images: ["/assets/hero/Japan-hero.webp"],
    type: "website",
  },
};

export default function InternationalCruisesPage() {
  return (
    <CruiseListing
      title="International Cruises"
      subtitle="See several destinations in one trip, and unpack only once."
      heroImage="Japan-hero"
      categories={["international"]}
    />
  );
}
