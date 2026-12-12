import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";
import "./search.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://magical.nepalheliservices.com"),
  title: {
    default: "Nepal Heli Services | Independent Himalayan Aviation Guide",
    template: "%s | Nepal Heli Services",
  },
  description:
    "Explore Nepal's helicopter travel landscape through destination stories, travel guides, cost information, safety resources, and an independent company directory.",
  applicationName: "Nepal Heli Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nepal Heli Services",
    title: "Nepal Heli Services | Independent Himalayan Aviation Guide",
    description:
      "Destination stories, practical guides, and independent company information for helicopter travel in Nepal.",
  },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f0e8",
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
