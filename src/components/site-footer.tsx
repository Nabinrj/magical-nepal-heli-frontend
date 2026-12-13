import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Destinations", "/destinations"],
      ["Tour packages", "/packages"],
      ["Trekking journeys", "/packages?type=trek"],
      ["Travel styles", "/guides"],
    ],
  },
  {
    title: "Plan",
    links: [
      ["How to plan", "/guides"],
      ["Travel journal", "/blog"],
      ["Frequently asked questions", "/faq"],
      ["Photo gallery", "/gallery"],
    ],
  },
  {
    title: "Galaxy World",
    links: [
      ["About us", "/about"],
      ["Contact", "/contact"],
      ["Travel FAQs", "/faq"],
      ["Get in touch", "/contact"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-top">
        <div className="footer-brand-column">
          <Link href="/" className="brand footer-brand" aria-label="Galaxy World Travels Services home">
            <span className="brand-mark"><Orbit size={23} strokeWidth={1.5} /></span>
            <span className="brand-wordmark"><strong>GALAXY WORLD</strong><small>TRAVELS SERVICES</small></span>
          </Link>
          <p>
            Discover Nepal through thoughtfully planned tours, trekking journeys,
            cultural experiences, and places worth taking your time for.
          </p>
          <Link href="/contact" className="footer-email">Talk to our travel team <ArrowUpRight size={14} /></Link>
        </div>

        {footerGroups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href], index) => <Link key={group.title + index} href={href}>{label}</Link>)}
          </div>
        ))}
      </div>
      <div className="page-container footer-bottom">
        <span>© {new Date().getFullYear()} Galaxy World Travels Services</span>
        <span>Kathmandu, Nepal</span>
        <span>Review itinerary, inclusions, current prices, and terms before confirming.</span>
      </div>
    </footer>
  );
}
