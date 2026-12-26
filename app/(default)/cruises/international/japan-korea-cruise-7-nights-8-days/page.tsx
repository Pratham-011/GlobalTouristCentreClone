import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruiseMetadata } from "@/lib/data/cruise-pages";
import { getCruise } from "@/lib/data/cruises";

const cruise = getCruise("japan-korea-cruise-7-nights-8-days");

export const metadata = getCruiseMetadata(cruise);

export default function JapanKoreaCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
