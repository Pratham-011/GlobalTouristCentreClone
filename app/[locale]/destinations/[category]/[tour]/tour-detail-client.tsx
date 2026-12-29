// @ts-nocheck
"use client";

import { useI18n } from "@/lib/i18n/context";
import type { TripId } from "@/lib/i18n/translations/index";
import { galleryData } from "@/lib/data/galleryData";
import { metaData } from "@/lib/data/metaData";
import { QuickInfoData } from "@/lib/data/quickinfo";

import { DetailedTourHero } from "@/components/tours/detailed-tour-hero";
import { TourCtaBar } from "@/components/tours/tour-cta-bar";
import { TourQuickInfo } from "@/components/tours/tour-quick-info";
import TourItinerary from "@/components/tours/tour-itinerary";
import { TourPrice } from "@/components/tours/tour-price";
import type { TourPriceData } from "@/components/tours/tour-price";
import type {
  ItineraryItem,
  ItineraryTracks,
} from "@/components/tours/tour-itinerary";
import { TourVisualJourney } from "@/components/tours/tour-visual-journey";
import { TourInclusions } from "@/components/tours/tour-inclusions";
import { HorizontalLeadForm } from "@/components/tours/horizontal-lead-form";
import {
  RelatedTours,
  TourBestTime,
  TourExclusions,
  TourFaq,
  TourOverview,
} from "@/components/tours/tour-extras";
import type { TourExtras } from "@/lib/data/tour-extras";

type TourClientProps = {
  tourId: TripId;
  extras: TourExtras;
};

/** True when a tour ships a pricing block (Indian and/or international fare). */
function hasPriceBlock(price: unknown): price is TourPriceData {
  if (!price || typeof price !== "object") return false;
  const p = price as TourPriceData;
  return !!p.domestic || !!p.international;
}

/** True when a tour has opted into dual domestic/international fares. */
function isDualPrice(price: unknown): price is TourPriceData {
  if (!hasPriceBlock(price)) return false;
  return !!price.domestic && !!price.international;
}

/** True when itinerary is split into domestic/international day lists. */
function isSplitItinerary(itinerary: unknown): itinerary is ItineraryTracks {
  if (!itinerary || typeof itinerary !== "object" || Array.isArray(itinerary)) {
    return false;
  }
  const t = itinerary as ItineraryTracks;
  return (
    Array.isArray(t.domestic) &&
    t.domestic.length > 0 &&
    Array.isArray(t.international) &&
    t.international.length > 0
  );
}

export default function TourClient({ tourId, extras }: TourClientProps) {
  const { t } = useI18n();

  const data = t.tourData?.[tourId];
  const gallerydata = galleryData[tourId]?.gallery ?? [];
  const meta = metaData[tourId]?.meta ?? null;

  if (!data) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground text-lg">
          Tour details not available.
        </p>
      </main>
    );
  }
  function toTitleCase(str: string) {
    return str.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  const { page, cta, quickInfo, itinerary, inclusions, gallery } = data;
  const price = (data as { price?: unknown }).price;

  // /* Guard: some locales have tourData entries with only price/itinerary but no page */
  // if (!page?.hero) {
  //   return (
  //     <main className="min-h-[60vh] flex items-center justify-center">
  //       <p className="text-muted-foreground text-lg">
  //         Tour details not available.
  //       </p>
  //     </main>
  //   );
  // }

  const hasPrice = hasPriceBlock(price);
  const hasDualPrice = isDualPrice(price);
  const hasSplitItinerary = isSplitItinerary(itinerary);
  const flatItinerary = Array.isArray(itinerary)
    ? (itinerary as ItineraryItem[])
    : null;

  return (
    <main className="bg-white">
      <DetailedTourHero
        title={(page.hero as any).herotitle || (page.hero as any).title}
        subtitle={(page.hero as any).subtitle}
        backgroundImage={(page.hero as any).backgroundImage}
        meta={meta}
      />

      <TourOverview intro={extras.intro} facts={extras.facts} />

      <TourCtaBar
        tourName={toTitleCase(tourId.replace(/-/g, " "))}
        phoneNumber={cta?.contact?.phone}
      />

      {quickInfo?.length > 0 && QuickInfoData[tourId]?.quickInfo.length > 0 && (
        <TourQuickInfo
          data={quickInfo}
          icondata={QuickInfoData[tourId].quickInfo}
        />
      )}

      {(tourId === "7n-8d-vietnam-tour-package" ||
        tourId === "singapore-malaysia-tour-package") && (
        <HorizontalLeadForm tourSlug={tourId} />
      )}

      {/* Pricing — one card per fare present (price.domestic and/or price.international) */}
      {hasPrice && <TourPrice price={price} />}

      {/* Itinerary — split tracks or legacy flat array */}
      {hasSplitItinerary && (
        <TourItinerary
          tracks={itinerary}
          tabLabels={{
            domestic: hasDualPrice ? price.domestic.badge : "Domestic",
            international: hasDualPrice
              ? price.international.badge
              : "International",
          }}
        />
      )}
      {!hasSplitItinerary && flatItinerary && flatItinerary.length > 0 && (
        <TourItinerary items={flatItinerary} />
      )}

      {inclusions?.length > 0 && <TourInclusions items={inclusions} />}

      <TourExclusions
        text={extras.text}
        exclusions={extras.exclusions}
        visaHref={extras.visaHref}
      />

      <TourBestTime text={extras.text} bestTime={extras.bestTime} />

      {gallery?.length > 0 && (
        <TourVisualJourney items={gallerydata} gallery={gallery} />
      )}

      <TourFaq text={extras.text} faqs={extras.faqs} />

      <RelatedTours title={extras.text.related} tours={extras.related} />
    </main>
  );
}
