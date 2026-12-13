import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Mono, Manrope } from "next/font/google";
import { LazyMotion, domAnimation } from "motion/react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";
import "./search.css";
import "./gw.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://magical.nepalheliservices.com"),
  title: {
    default: "Galaxy World Travels Services | Trekking & Tours in Nepal",
    template: "%s | Galaxy World Travels Services",
  },
  description:
    "Trekking, tours, expeditions, helicopter flights and holiday packages across Nepal, Bhutan, Tibet and beyond — crafted by Galaxy World Travels Services, Thamel, Kathmandu.",
  applicationName: "Galaxy World Travels Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Galaxy World Travels Services",
    title: "Galaxy World Travels Services | Travel & Tour Company In Nepal",
    description:
      "Handcrafted treks, tours and Himalayan adventures with 26 years of experience. Plan your journey with Galaxy World Travels Services.",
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
      <body className={`${cormorant.variable} ${manrope.variable} ${dmMono.variable}`}>
        <LazyMotion features={domAnimation} strict>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LazyMotion>
      </body>
    </html>
  );
}
