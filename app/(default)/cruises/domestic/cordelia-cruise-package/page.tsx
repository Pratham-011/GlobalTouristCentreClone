import type { Metadata } from "next";

import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruise, getCruiseHref } from "@/lib/data/cruises";

const cruise = getCruise("cordelia-cruise-package");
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

export default function CordeliaCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
