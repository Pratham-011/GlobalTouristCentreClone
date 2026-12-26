import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruiseMetadata } from "@/lib/data/cruise-pages";
import { getCruise } from "@/lib/data/cruises";

const cruise = getCruise("japan-cruise-11-nights-12-days");

export const metadata = getCruiseMetadata(cruise);

export default function JapanCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
