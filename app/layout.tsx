import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import { getUpcomingEvent } from "./utils/events";
import Footer from "./components/Footer";
import ConsentManager from "./components/ConsentManager";
import JsonLd from "./components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "./data/site-config";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
});

/**
 * Pages stay statically generated, but Vercel re-generates them at most once an hour.
 * That keeps the date-based "upcoming vs past" logic correct without a redeploy.
 */
export const revalidate = 3600;

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sitecore Sofia User Group | Sitecore community meetups in Sofia, Bulgaria",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Sitecore", "Sitecore Sofia", "Sitecore user group", "Sitecore meetup", "Sofia", "Bulgaria", "SitecoreAI", "XM Cloud"],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: "/sofia.jpg", width: 1200, height: 511, alt: "Alexander Nevsky Cathedral in Sofia, Bulgaria" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/sofia.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: "teqRgAWMHjlsdVgeqzIIDqXgcPjNMORgTt7OQLplvR0",
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-sitecore-sofia.png`,
      description: SITE_DESCRIPTION,
      sameAs: SOCIAL_PROFILES,
      areaServed: { "@type": "City", name: "Sofia" },
      address: { "@type": "PostalAddress", addressLocality: "Sofia", addressCountry: "BG" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header hasUpcoming={getUpcomingEvent() !== null} />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <Footer />
        <ConsentManager />
        <Analytics />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
