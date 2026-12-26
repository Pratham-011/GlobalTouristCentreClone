import { CruiseListing } from "@/components-eng/cruises/cruise-listing";
import { CRUISE_LISTINGS, getListingMetadata } from "@/lib/data/cruise-pages";

export const metadata = getListingMetadata(CRUISE_LISTINGS.domestic);

export default function DomesticCruisesPage() {
  return <CruiseListing listing={CRUISE_LISTINGS.domestic} />;
}
