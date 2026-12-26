import type { Metadata } from "next";

import { CruiseListing } from "@/components-eng/cruises/cruise-listing";
import { CRUISE_LISTINGS, getListingMetadata } from "@/lib/data/cruise-pages";
import type { Locale } from "@/lib/i18n/translations";

type PageProps = { params: { locale: Locale } };

export function generateMetadata({ params }: PageProps): Metadata {
  return getListingMetadata(CRUISE_LISTINGS.all, params.locale);
}

export default function CruisesPage({ params }: PageProps) {
  return (
    <CruiseListing listing={CRUISE_LISTINGS.all} locale={params.locale} />
  );
}
