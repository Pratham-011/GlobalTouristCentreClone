import type React from "react";
import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { TranslatedProvider } from "@/lib/i18n/providers/translated";
import { Footer } from "@/components/footer";

import { WhatsAppButton } from "@/components/whatsapp-button";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CookieBanner } from "@/components/cookie-banner";
import { locales } from "@/lib/i18n/config";
import { METADATA_BASE } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
};
import Script from "next/script";
import { notFound } from "next/navigation";

/* -----------------------------
   Fonts
------------------------------ */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});
/* -----------------------------
   Static Params for locales
------------------------------ */
export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/* -----------------------------
   Viewport
------------------------------ */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a2332",
};

/* -----------------------------
   Root Layout
------------------------------ */
export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = params.locale as (typeof locales)[number];

  // Guard: reject any path segment that is not a declared locale
  if (!(locales as readonly string[]).includes(locale)) {
    notFound();
  }


  return (
    <html
      lang={locale}
      className={`scroll-smooth ${montserrat.variable} ${playfair.variable}`}
    >
      <head>
      </head>
      <body className="min-h-screen flex flex-col antialiased font-sans relative">
        <TranslatedProvider locale={locale}>
          {/* Header */}
          {/* <Header /> */}

          {/* Main content */}
          <main id="main-content" role="main" className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <Breadcrumbs />

          <Footer />

          {/* WhatsApp CTA */}
          {/* <WhatsAppButton
            phoneNumber="919067972295"
            message="Hi! I am planning a trip, can you help me out?"
            tooltipText="Chat with us on WhatsApp"
          /> */}
          <CookieBanner />
        </TranslatedProvider>

        <Analytics />

        {/* Privyr WhatsApp Widget */}
        <Script
          src="https://www.privyr.com/static/js/whatsapp-widget.js"
          data-name="Global Tourist Centre"
          data-number="+919067972295"
          data-icebreaker="Hi! I am planning a trip can you help me out?"
          data-placement="bottom-right"
          data-desktop-action="show-form"
          data-mobile-action="show-form"
          data-webhook="https://www.privyr.com/api/v1/incoming-leads/qr0ZtjXe/XPuAIJgq#whatsapp-website-widget"
          data-success-message="Thank you! We will contact you soon."
          strategy="afterInteractive"
        />

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5CNKV323"
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <noscript>
          <img
            src="https://mc.yandex.ru/watch/105467216"
            style={{ position: "absolute", left: "-9999px" }}
            decoding="async"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
