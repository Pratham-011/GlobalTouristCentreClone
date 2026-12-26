import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruiseMetadata } from "@/lib/data/cruise-pages";
import { getCruise } from "@/lib/data/cruises";

const cruise = getCruise("cordelia-cruise-package");

export const metadata = getCruiseMetadata(cruise);

export default function CordeliaCruisePage() {
  return <CruiseDetail cruise={cruise} />;
}
