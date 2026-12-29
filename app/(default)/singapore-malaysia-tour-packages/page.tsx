import type { Metadata } from "next";

import { LandingPage } from "@/components-eng/landing/landing-page";
import { getLandingMetadata } from "@/lib/data/landing-extras";
import { LANDING_PAGES } from "@/lib/data/landing-pages";

const data = LANDING_PAGES["singapore-malaysia-tour-packages"];

export const metadata: Metadata = getLandingMetadata(data);

export default function SingaporeMalaysiaLandingPage() {
  return <LandingPage data={data} />;
}
