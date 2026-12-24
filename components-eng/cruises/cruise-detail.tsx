"use client";

import { Download, X } from "lucide-react";

import HomeForm from "@/app/(default)/(home)/HomeForm";
import { SectionTitle } from "@/components-eng/SectionTitle";
import { DetailedTourHero } from "@/components-eng/tours/detailed-tour-hero";
import { TourCtaBar } from "@/components-eng/tours/tour-cta-bar";
import { TourInclusions } from "@/components-eng/tours/tour-inclusions";
import TourItinerary from "@/components-eng/tours/tour-itinerary";
import { TourQuickInfo } from "@/components/tours/tour-quick-info";
import type { Cruise } from "@/lib/data/cruises";

const SECTION = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12";

function PdfButton({ pdf }: { pdf: Cruise["pdf"] }) {
  return (
    <a
      href={pdf.href}
      download
      className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-teal-800"
    >
      <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
      {pdf.label}
    </a>
  );
}

export function CruiseDetail({ cruise }: { cruise: Cruise }) {
  return (
    <div className="bg-white">
      <DetailedTourHero
        title={cruise.title}
        subtitle={cruise.subtitle}
        backgroundImage={cruise.heroImage}
        meta={{
          duration: cruise.duration,
          locations: cruise.portCount ?? 0,
          rating: "",
        }}
      />

      <TourCtaBar tourName={cruise.shortName} />
      <TourQuickInfo data={cruise.quickInfo} icondata={cruise.quickInfo} />

      <div className={SECTION}>
        <PdfButton pdf={cruise.pdf} />
      </div>

      {cruise.fares && (
        <section className={SECTION}>
          <SectionTitle title="Cabin Fares" subtitle={cruise.fares.note} />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cruise.fares.rows.map((row) => (
              <div
                key={row.cabin}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <dt className="text-sm font-medium text-slate-600">
                  {row.cabin}
                </dt>
                <dd className="mt-1 text-2xl font-bold text-slate-900">
                  {row.amount}
                  <span className="block text-sm font-normal text-slate-600">
                    per person
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {cruise.sailings && (
        <section className={SECTION}>
          <SectionTitle
            title="Sailing Options"
            subtitle="Ask us for current dates, ports and fares."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {cruise.sailings.map((sailing) => (
              <div
                key={sailing.region}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {sailing.region}
                </h3>
                <p className="mt-1 text-slate-600">{sailing.options}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {cruise.itinerary && <TourItinerary items={cruise.itinerary} />}

      <TourInclusions items={cruise.inclusions} />

      {cruise.upgrades && (
        <section className={SECTION}>
          <SectionTitle title="Suite Upgrades" />
          <div className="grid gap-4 sm:grid-cols-2">
            {cruise.upgrades.map((upgrade) => (
              <div
                key={upgrade.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {upgrade.title}
                </h3>
                <p className="mt-1 text-slate-600">{upgrade.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={SECTION}>
        <SectionTitle title="What's Not Included" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {cruise.exclusions.map((item) => (
            <li key={item} className="flex items-start gap-3 text-slate-700">
              <X
                className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION}>
        <SectionTitle title="Good to Know" />
        <ul className="mb-8 list-disc space-y-2 pl-5 text-slate-700">
          {cruise.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <PdfButton pdf={cruise.pdf} />
      </section>

      <HomeForm />
    </div>
  );
}
