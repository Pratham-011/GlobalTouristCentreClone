import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, X } from "lucide-react";

import type { RelatedTour, TourExtras } from "@/lib/data/tour-extras";

/* Sections shared by the English and translated tour pages, the country
   landing pages and the blog posts. All text is in the HTML when it loads. */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
        {children}
      </h2>
      <span className="mt-3 mb-6 block h-[3px] w-14 rounded-full bg-emerald-600" />
    </>
  );
}

export function TourOverview({
  intro,
  facts,
}: Pick<TourExtras, "intro" | "facts">) {
  return (
    <section className="bg-white pt-10 pb-8 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {intro && (
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            {intro}
          </p>
        )}
        <dl className="grid gap-4 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4"
            >
              <dt className="text-sm text-slate-600">{fact.label}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">
                {fact.value}
                {fact.note && (
                  <span className="mt-0.5 block text-xs font-normal text-slate-600">
                    {fact.note}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function TourExclusions({
  text,
  exclusions,
  visaHref,
}: Pick<TourExtras, "text" | "exclusions" | "visaHref">) {
  return (
    <section className="bg-white pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>{text.exclusions}</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {exclusions.map((item) => (
            <li key={item} className="flex items-start gap-3 text-slate-700">
              <X
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
        {visaHref && (
          <p className="mt-6 text-slate-700">
            {text.visaText}{" "}
            <Link
              href={visaHref}
              className="font-semibold text-emerald-700 underline"
            >
              {text.visaLink}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

export function TourBestTime({
  text,
  bestTime,
}: Pick<TourExtras, "text" | "bestTime">) {
  if (!bestTime) return null;
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>{text.bestTime}</SectionTitle>
        <p className="max-w-3xl leading-relaxed text-slate-700">{bestTime}</p>
      </div>
    </section>
  );
}

export function TourFaq({ text, faqs }: Pick<TourExtras, "text" | "faqs">) {
  if (faqs.length === 0) return null;
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>{text.faq}</SectionTitle>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                <ChevronDown
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-4 pr-8 leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedTours({
  title,
  tours,
}: {
  title: string;
  tours: RelatedTour[];
}) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>{title}</SectionTitle>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <li key={tour.slug}>
              <Link
                href={tour.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <div className="flex flex-1 items-start justify-between gap-3 p-4">
                  <div>
                    <h3 className="font-semibold leading-snug text-slate-900">
                      {tour.title}
                    </h3>
                    <span className="mt-1 block text-sm text-slate-600">
                      {tour.duration}
                    </span>
                  </div>
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
