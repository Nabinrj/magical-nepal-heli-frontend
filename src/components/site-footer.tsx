import Link from "next/link";
import { ArrowUpRight, Mail, MountainSnow } from "lucide-react";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Destinations", "/destinations"],
      ["Travel guides", "/guides"],
      ["Companies & operators", "/companies"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["Stories & articles", "/blog"],
      ["Himalayan gallery", "/gallery"],
      ["Pilgrimage travel", "/guides#pilgrimage"],
    ],
  },
  {
    title: "Platform",
    links: [
      ["How it works", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="nhs-site-footer">
      <div className="page-container nhs-footer-main">
        <div className="nhs-footer-brand">
          <Link href="/" className="nhs-brand nhs-brand--footer" aria-label="Nepal Heli Services home">
            <span className="nhs-brand-mark" aria-hidden="true">
              <MountainSnow size={25} strokeWidth={1.35} />
            </span>
            <span className="nhs-brand-wordmark">
              <strong>NEPAL HELI SERVICES</strong>
              <small>HIMALAYAN AVIATION GUIDE</small>
            </span>
          </Link>
          <p>
            An independent starting point for exploring Nepal&apos;s helicopter travel
            landscape through destination information, practical guides and company listings.
          </p>
          <a className="nhs-footer-email" href="mailto:info@nepalheliservices.com">
            <Mail size={15} /> info@nepalheliservices.com
          </a>
        </div>

        {footerGroups.map((group) => (
          <div className="nhs-footer-group" key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>
        ))}

        <div className="nhs-footer-note">
          <span className="eyebrow eyebrow-light">A note on the platform</span>
          <h2>Research first.<br /><em>Confirm directly.</em></h2>
          <p>
            Nepal Heli Services is not a helicopter operator, booking agent or safety
            certification body. Listings are informational and are not endorsements.
          </p>
          <Link href="/companies" className="nhs-footer-cta">
            Browse company information <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="page-container nhs-footer-bottom">
        <span>© {new Date().getFullYear()} Nepal Heli Services</span>
        <span>Independent information &amp; discovery · Kathmandu, Nepal</span>
        <a href="https://nepalheliservices.com" target="_blank" rel="noreferrer">
          Main website <ArrowUpRight size={13} />
        </a>
      </div>
    </footer>
  );
}
