import Image from "next/image";
import Link from "next/link";
import { Clock, Ship } from "lucide-react";

import HomeForm from "@/app/(default)/(home)/HomeForm";
import { HeroSection } from "@/components-eng/hero-section";
import { SectionTitle } from "@/components-eng/SectionTitle";
import {
  getCruiseHref,
  getCruisesByCategory,
  type CruiseCategory,
} from "@/lib/data/cruises";
import { localizeCruise, translateCruiseText } from "@/lib/data/cruise-i18n";
import type { CruiseListingPage } from "@/lib/data/cruise-pages";
import type { Locale } from "@/lib/i18n/translations";

const SECTIONS: Record<CruiseCategory, { title: string; subtitle: string }> = {
  domestic: {
    title: "Domestic Cruises",
    subtitle: "Short sailings along India's west and east coasts.",
  },
  international: {
    title: "International Cruises",
    subtitle: "Longer voyages overseas, with several ports in one trip.",
  },
};

type CruiseListingProps = {
  listing: CruiseListingPage;
  locale?: Locale;
};

export function CruiseListing({ listing, locale = "en" }: CruiseListingProps) {
  const tr = (text: string) => translateCruiseText(text, locale);

  return (
    <div className="bg-white">
      <HeroSection
        title={tr(listing.title)}
        subtitle={tr(listing.subtitle)}
        backgroundQuery={listing.heroImage}
      />

      {listing.categories.map((category) => (
        <section key={category} className="max-w-7xl mx-auto px-4 pb-12">
          <SectionTitle
            title={tr(SECTIONS[category].title)}
            subtitle={tr(SECTIONS[category].subtitle)}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {getCruisesByCategory(category)
              .map((cruise) => localizeCruise(cruise, locale))
              .map((cruise) => (
              <Link
                key={cruise.slug}
                href={getCruiseHref(cruise, locale)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={cruise.cardImage}
                    alt={cruise.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {cruise.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">
                    {cruise.cardDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {cruise.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <Ship className="h-4 w-4" aria-hidden="true" />
                      {cruise.operator}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <HomeForm />
    </div>
  );
}
