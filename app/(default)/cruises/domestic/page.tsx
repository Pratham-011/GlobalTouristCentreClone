import type { Metadata } from "next";

import { CruiseListing } from "@/components-eng/cruises/cruise-listing";

const title = "Domestic Cruises in India | Global Tourist Centre";
const description =
  "Domestic cruise packages in India with Cordelia Cruises. West and east coast sailings from 2 to 10 nights, with inclusions to download as a PDF.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cruises/domestic/" },
  openGraph: {
    title,
    description,
    url: "/cruises/domestic/",
    images: ["/assets/hero/Cordelia-Cruise-hero.webp"],
    type: "website",
  },
};

export default function DomesticCruisesPage() {
  return (
    <CruiseListing
      title="Domestic Cruises"
      subtitle="Short sea holidays along India's west and east coasts."
      heroImage="Cordelia-Cruise-hero"
      categories={["domestic"]}
    />
  );
}
