"use client";

import Image from "next/image";
import { Download, X } from "lucide-react";

import { CruiseEnquiryForm } from "@/components-eng/cruises/cruise-enquiry-form";
import { SectionTitle } from "@/components-eng/SectionTitle";
import { DetailedTourHero } from "@/components-eng/tours/detailed-tour-hero";
import { TourCtaBar } from "@/components/tours/tour-cta-bar";
import { TourInclusions } from "@/components-eng/tours/tour-inclusions";
import TourItinerary from "@/components-eng/tours/tour-itinerary";
import { TourQuickInfo } from "@/components/tours/tour-quick-info";
import { localizeCruise, translateCruiseText } from "@/lib/data/cruise-i18n";
import type { Cruise, CruisePdf } from "@/lib/data/cruises";
import type { Locale } from "@/lib/i18n/translations";

const SECTION = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12";

function PdfButton({ pdf }: { pdf: CruisePdf }) {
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

type CruiseDetailProps = { cruise: Cruise; locale?: Locale };

export function CruiseDetail({
  cruise: source,
  locale = "en",
}: CruiseDetailProps) {
  const cruise = localizeCruise(source, locale);
  const tr = (text: string) => translateCruiseText(text, locale);

  return (
    <div className="bg-white">
      <DetailedTourHero
        title={cruise.title}
        subtitle={cruise.subtitle}
        backgroundImage={cruise.heroImage}
        meta={{
          duration: cruise.duration,
          locations: 0,
          rating: "",
        }}
      />

      <TourCtaBar tourName={cruise.shortName} />
      {cruise.quickInfo && (
        <TourQuickInfo data={cruise.quickInfo} icondata={cruise.quickInfo} />
      )}

      {cruise.pdf && (
        <div className={SECTION}>
          <PdfButton pdf={cruise.pdf} />
        </div>
      )}

      {cruise.parts && (
        <nav className={`${SECTION} grid gap-4 sm:grid-cols-2`}>
          {cruise.parts.map((part) => (
            <a
              key={part.id}
              href={`#${part.id}`}
              className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-colors hover:border-teal-700"
            >
              <Image
                src={part.image}
                alt={part.imageAlt}
                width={1200}
                height={675}
                className="aspect-video w-full object-cover"
              />
              <span className="block px-5 pt-5 text-lg font-semibold text-teal-800">
                {part.title}
              </span>
              <span className="mt-1 block px-5 pb-5 text-slate-600">
                {part.quickInfo[0].title} · {part.quickInfo[1].title}
              </span>
            </a>
          ))}
        </nav>
      )}

      {/* Enquiries keep the English cruise name for the office. */}
      <CruiseEnquiryForm
        cruiseName={source.title}
        options={source.parts?.map((part) => part.title)}
        locale={locale}
      />

      {cruise.sailings && (
        <section className={SECTION}>
          <SectionTitle
            title={tr("Sailing Options")}
            subtitle={tr("Ask us for current dates, ports and fares.")}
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

      {cruise.parts?.map((part) => (
        <section key={part.id} id={part.id} className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle title={part.title} subtitle={part.subtitle} />
          </div>
          <TourQuickInfo data={part.quickInfo} icondata={part.quickInfo} />
          <TourItinerary items={part.itinerary} showHeading={false} />
          <div className={SECTION}>
            <PdfButton pdf={part.pdf} />
          </div>
        </section>
      ))}

      <TourInclusions items={cruise.inclusions} />

      {cruise.upgrades && (
        <section className={SECTION}>
          <SectionTitle title={tr("Suite Upgrades")} />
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
        <SectionTitle title={tr("What's Not Included")} />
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
        <SectionTitle title={tr("Good to Know")} />
        <ul className="mb-8 list-disc space-y-2 pl-5 text-slate-700">
          {cruise.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        {cruise.pdf && <PdfButton pdf={cruise.pdf} />}
      </section>
    </div>
  );
}
