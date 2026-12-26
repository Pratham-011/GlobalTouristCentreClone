import type { Metadata } from "next";

import { CruiseListing } from "@/components-eng/cruises/cruise-listing";
import { CRUISE_LISTINGS, getListingMetadata } from "@/lib/data/cruise-pages";
import type { CruiseCategory } from "@/lib/data/cruises";
import type { Locale } from "@/lib/i18n/translations";

type PageProps = { params: { locale: Locale; category: CruiseCategory } };

export function generateStaticParams(): { category: CruiseCategory }[] {
  return [{ category: "domestic" }, { category: "international" }];
}

export function generateMetadata({ params }: PageProps): Metadata {
  return getListingMetadata(CRUISE_LISTINGS[params.category], params.locale);
}

export default function CruiseCategoryPage({ params }: PageProps) {
  return (
    <CruiseListing
      listing={CRUISE_LISTINGS[params.category]}
      locale={params.locale}
    />
  );
}
