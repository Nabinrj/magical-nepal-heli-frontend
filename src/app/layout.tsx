import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://magical.nepalheliservices.com"),
  title: {
    default: "Nepal Heli Services | Discover the Himalayas from Above",
    template: "%s | Nepal Heli Services",
  },
  description:
    "Explore Nepal’s extraordinary Himalayan landscapes and start a conversation about helicopter experiences currently available.",
  applicationName: "Nepal Heli Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nepal Heli Services",
    title: "Nepal Heli Services | Discover the Himalayas from Above",
    description:
      "A considered way to explore Nepal’s remarkable mountain landscapes.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14283B",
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
