import type { Metadata } from "next";

import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruise, getCruiseHref } from "@/lib/data/cruises";

const cruise = getCruise("japan-cruise-11-nights-12-days");
const url = getCruiseHref(cruise);

export const metadata: Metadata = {
  title: cruise.metaTitle,
  description: cruise.metaDescription,
  alternates: { canonical: url },
  openGraph: {
    title: cruise.metaTitle,
    description: cruise.metaDescription,
    url,
    images: [cruise.heroImage],
    type: "website",
  },
};

export default function JapanCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
