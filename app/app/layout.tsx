import type { Metadata } from "next";
import Script from "next/script";
import AppCookieBanner from "./AppCookieBanner";
import RootDocument from "@/components/layout/RootDocument";
import { APP_FACTS } from "@/content/app-facts";
import { SHARE_IMAGE } from "@/app/lib/page-metadata";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.visageaiconsulting.com";

const TITLE = "Visage AI: Skin Advisor | Photo Progress Tracker for iPhone";
const DESCRIPTION =
  "Five plain readings from one photo. Track a reading across dates in Skin Journey on iPhone. Cosmetic information only, not a medical diagnosis.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(base),
  itunes: {
    appId: "6748892785",
    // People who have the app go to the photo screen (4.12.0 and later).
    appArgument: `${base}/app`,
  },
  alternates: {
    canonical: `${base}/app`,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${base}/app`,
    siteName: "Visage AI",
    locale: "en_US",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const APP_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_FACTS.name,
  alternateName: "Visage AI",
  description: APP_FACTS.description,
  operatingSystem: APP_FACTS.operatingSystem,
  applicationCategory: "Health & Fitness",
  identifier: APP_FACTS.appStoreId,
  author: { "@type": "Person", name: "Kyoichiro Harada" },
  publisher: { "@type": "Organization", name: "Visage AI Consulting", url: base },
  "@id": `${base}/app#software`,
  url: `${base}/app`,
  sameAs: APP_FACTS.storeUrl,
  downloadUrl: APP_FACTS.storeUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function AppLandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <RootDocument lang="en">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD) }}
      />
      {GA_ID && (
        <>
          {/* Consent Mode v2: default denied; CookieBanner updates to 'granted' on accept.
              Scoped to this route only — the shared [locale] layout has its own
              equivalent script, so this is intentionally not added to the app-wide
              root layout to avoid double-initializing GA on /en and /ja. */}
          <Script id="app-gtag-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                wait_for_update: 500
              });
              try {
                var saved = localStorage.getItem('ga_consent');
                if (saved === 'granted') {
                  gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted' });
                }
              } catch(e) {}
            `}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="app-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { page_path: '/app' });
            `}
          </Script>
        </>
      )}
      {children}
      <AppCookieBanner />
    </RootDocument>
  );
}
