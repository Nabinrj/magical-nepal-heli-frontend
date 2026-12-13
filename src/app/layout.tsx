import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Mono, Manrope } from "next/font/google";
import { LazyMotion, domAnimation } from "motion/react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";
import "./search.css";
import "./gw.css";
import "./platform.css";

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
    default: "Nepal Heli Services | Himalayan Aviation Guide",
    template: "%s | Nepal Heli Services",
  },
  description:
    "An independent information and discovery platform for exploring Nepal's helicopter travel landscape, destinations, guides and company directory.",
  applicationName: "Nepal Heli Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nepal Heli Services",
    title: "Nepal Heli Services | Explore the Himalayan Aviation Landscape",
    description:
      "Explore destination stories, practical travel guidance and independent company information for helicopter travel in Nepal.",
  },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c1b2a",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={[cormorant.variable, manrope.variable, dmMono.variable].join(" ")}>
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
