import type { Metadata } from "next";

import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruise, getCruiseHref } from "@/lib/data/cruises";

const cruise = getCruise("japan-korea-cruise-7-nights-8-days");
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

export default function JapanKoreaCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
