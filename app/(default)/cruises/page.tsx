import { CruiseListing } from "@/components-eng/cruises/cruise-listing";
import { CRUISE_LISTINGS, getListingMetadata } from "@/lib/data/cruise-pages";

export const metadata = getListingMetadata(CRUISE_LISTINGS.all);

export default function CruisesPage() {
  return <CruiseListing listing={CRUISE_LISTINGS.all} />;
}
