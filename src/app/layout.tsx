import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";
import "./search.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://magical.nepalheliservices.com"),
  title: {
    default: "Galaxy World Travels Services | Nepal Tours & Treks",
    template: "%s | Galaxy World Travels Services",
  },
  description:
    "Explore Nepal tours, Himalayan trekking journeys, cultural experiences, and wildlife holidays with Galaxy World Travels Services.",
  applicationName: "Galaxy World Travels Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Galaxy World Travels Services",
    title: "Galaxy World Travels Services | Discover Nepal",
    description:
      "Explore destinations, compare travel experiences, and plan a journey through Nepal.",
  },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1e9",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
