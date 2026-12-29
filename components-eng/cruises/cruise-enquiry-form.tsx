"use client";

import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components-eng/ui/button";
import { Input } from "@/components-eng/ui/input";
import { Textarea } from "@/components-eng/ui/textarea";
import { translateCruiseText } from "@/lib/data/cruise-i18n";
import type { Locale } from "@/lib/i18n/translations";

/* Set NEXT_PUBLIC_WEB3FORMS_KEY to receive enquiries by email.
   Without it, the form sends the same details through WhatsApp. */
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const WHATSAPP_NUMBER = "919067972295";

type Status = "idle" | "sending" | "done" | "whatsapp" | "error";

const LABEL = "mb-1.5 block text-sm font-medium text-slate-700";
const FIELD = "h-11 border-slate-300 bg-white";

type CruiseEnquiryFormProps = {
  /** English name, sent to the office. */
  cruiseName: string;
  /** English names of the sailings to choose from. */
  options?: string[];
  locale: Locale;
};

const UNDECIDED = "Not sure yet";

export function CruiseEnquiryForm({
  cruiseName,
  options,
  locale,
}: CruiseEnquiryFormProps) {
  const tr = (text: string) => translateCruiseText(text, locale);
  const [status, setStatus] = useState<Status>("idle");
  const [whatsappHref, setWhatsappHref] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: bots fill hidden fields, humans don't
    if (data.get("botcheck")) return;

    const value = (name: string) => String(data.get(name) ?? "").trim();
    const details = {
      Cruise: cruiseName,
      ...(options && { Option: value("option") }),
      "Full Name": value("name"),
      Phone: value("phone"),
      Email: value("email"),
      Travellers: value("travellers"),
      Message: value("message") || "—",
    };
    const text = Object.entries(details)
      .map(([label, answer]) => `${label}: ${answer}`)
      .join("\n");
    const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello, I would like a cruise quote.\n\n${text}`
    )}`;
    setWhatsappHref(href);

    if (!WEB3FORMS_ACCESS_KEY) {
      window.open(href, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New cruise enquiry – ${cruiseName} – ${details["Full Name"]}`,
          from_name: "Global Tourist Centre – Cruises",
          replyto: details.Email,
          ...details,
          "Submitted From": window.location.href,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="cruise-enquiry"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
          {tr("Get a Quote for This Cruise")}
        </h2>
        <p className="mt-2 text-slate-600">
          {tr(
            "Share your details and we'll contact you with dates, cabins and fares."
          )}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 sm:grid-cols-2"
        >
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          {options && (
            <div className="sm:col-span-2">
              <label htmlFor="cruise-option" className={LABEL}>
                {tr("Which cruise?")}
              </label>
              <select
                id="cruise-option"
                name="option"
                className={`${FIELD} w-full rounded-md border px-3 text-sm`}
              >
                {[...options, UNDECIDED].map((option) => (
                  <option key={option} value={option}>
                    {tr(option)}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="cruise-name" className={LABEL}>
              {tr("Full name")}
            </label>
            <Input
              id="cruise-name"
              name="name"
              autoComplete="name"
              pattern=".*\S.*"
              title={tr("Enter your name")}
              required
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="cruise-phone" className={LABEL}>
              {tr("Phone number")}
            </label>
            <Input
              id="cruise-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              pattern="\+?[0-9 ]{10,17}"
              title={tr(
                "Enter at least 10 digits, with the country code if outside India"
              )}
              required
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="cruise-email" className={LABEL}>
              {tr("Email")}
            </label>
            <Input
              id="cruise-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="cruise-travellers" className={LABEL}>
              {tr("Number of travellers")}
            </label>
            <Input
              id="cruise-travellers"
              name="travellers"
              type="number"
              min={1}
              defaultValue={2}
              required
              className={FIELD}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cruise-message" className={LABEL}>
              {tr("Preferred dates, cabin type or questions (optional)")}
            </label>
            <Textarea
              id="cruise-message"
              name="message"
              rows={3}
              className="border-slate-300 bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              disabled={status === "sending"}
              className="h-12 w-full rounded-full bg-teal-700 px-8 font-semibold text-white hover:bg-teal-800 sm:w-auto"
            >
              {tr(status === "sending" ? "Sending…" : "Send Enquiry")}
            </Button>
            <div role="status" className="mt-3 text-sm">
              {status === "done" && (
                <p className="font-medium text-teal-800">
                  {tr(
                    "Thank you. We have your enquiry and will contact you soon."
                  )}
                </p>
              )}
              {(status === "whatsapp" || status === "error") && (
                <p className="text-slate-700">
                  {tr(
                    status === "error"
                      ? "We couldn't send your enquiry."
                      : "Press send in WhatsApp to finish your enquiry."
                  )}{" "}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-teal-700 underline"
                  >
                    {tr(
                      status === "error"
                        ? "Send it on WhatsApp instead"
                        : "Open WhatsApp"
                    )}
                  </a>
                </p>
              )}
            </div>
            <p className="mt-3 text-xs text-slate-600">
              {tr("By sending this form, you agree to our")}{" "}
              <Link
                href={`${locale === "en" ? "" : `/${locale}`}/legal/privacy-policy/`}
                className="text-teal-700 underline"
              >
                {tr("Privacy Policy")}
              </Link>
              .
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
