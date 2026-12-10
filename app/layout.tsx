import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import { getUpcomingEvent } from "./utils/events";
import Footer from "./components/Footer";
import ConsentManager from "./components/ConsentManager";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Sitecore Sofia User Group",
  description: "Join our community of Sitecore developers, architects, and enthusiasts in Sofia, Bulgaria.",
  metadataBase: new URL('https://sitecore-sofia.vercel.app'),
  openGraph: {
    title: "Sitecore Sofia User Group",
    description: "Join our community of Sitecore developers, architects, and enthusiasts in Sofia, Bulgaria.",
    url: 'https://sitecore-sofia.vercel.app',
    siteName: 'Sitecore Sofia User Group',
    images: [
      {
        url: '/sofia.jpg',
        width: 1200,
        height: 630,
        alt: 'Sitecore Sofia User Group'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sitecore Sofia User Group',
    description: 'Join our community of Sitecore developers, architects, and enthusiasts in Sofia, Bulgaria.',
    images: ['/sofia.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "teqRgAWMHjlsdVgeqzIIDqXgcPjNMORgTt7OQLplvR0",
  },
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
      </body>
    </html>
  );
}
