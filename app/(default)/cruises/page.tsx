import type { Metadata } from "next";

import { CruiseListing } from "@/components-eng/cruises/cruise-listing";

const title = "Cruise Packages: Domestic & International | Global Tourist Centre";
const description =
  "Domestic and international cruise packages from Global Tourist Centre. Choose Cordelia sailings along India's coasts or an 11-night Japan cruise from Tokyo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cruises/" },
  openGraph: {
    title,
    description,
    url: "/cruises/",
    images: ["/assets/hero/Cordelia-Cruise-hero.webp"],
    type: "website",
  },
};

export default function CruisesPage() {
  return (
    <CruiseListing
      title="Cruise Packages"
      subtitle="Sail along India's coasts or explore Japan by sea."
      heroImage="Cordelia-Cruise-hero"
      categories={["domestic", "international"]}
    />
  );
}
