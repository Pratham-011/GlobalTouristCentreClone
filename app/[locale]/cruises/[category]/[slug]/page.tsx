import type { Metadata } from "next";

import { CruiseDetail } from "@/components-eng/cruises/cruise-detail";
import { getCruiseMetadata } from "@/lib/data/cruise-pages";
import { CRUISES, getCruise } from "@/lib/data/cruises";
import type { Locale } from "@/lib/i18n/translations";

type PageProps = { params: { locale: Locale; slug: string } };

export function generateStaticParams() {
  return CRUISES.map(({ category, slug }) => ({ category, slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  return getCruiseMetadata(getCruise(params.slug), params.locale);
}

export default function CruisePage({ params }: PageProps) {
  return (
    <CruiseDetail cruise={getCruise(params.slug)} locale={params.locale} />
  );
}
