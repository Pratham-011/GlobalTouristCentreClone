import type React from "react";
import type { Metadata , Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

import EnglishProvider from "@/lib/i18n/providers/en";
import { Footer } from "@/components-eng/footer";
import { WhatsAppButton } from "@/components-eng/whatsapp-button";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CookieBanner } from "@/components/cookie-banner";
import { METADATA_BASE } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
};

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
   Viewport
------------------------------ */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a2332",
};

/* -----------------------------
   Root English Layout
------------------------------ */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html
      lang="en"
      className={`scroll-smooth ${montserrat.variable} ${playfair.variable}`}
    >
      <head>
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;
            n.push=n;
            n.loaded=!0;
            n.version='2.0';
            n.queue=[];
            t=b.createElement(e);
            t.async=!0;
            t.src=v;
            s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}
            (window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '733889692300840');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col antialiased font-sans relative">
        <EnglishProvider>
          <main id="main-content" role="main" className="flex-1">
            {children}
          </main>

          <Breadcrumbs />

          <Footer />

          {/* <WhatsAppButton
            phoneNumber="919067972295"
            message="Hi! I am planning a trip, can you help me out?"
            tooltipText="Chat with us on WhatsApp"
          /> */}
          <CookieBanner />
        </EnglishProvider>

        {/* NoScript Fallback */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=733889692300840&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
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
      </body>
    </html>
  );
}
