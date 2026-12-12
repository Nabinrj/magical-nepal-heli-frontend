import Link from "next/link";
import { ArrowUpRight, MountainSnow } from "lucide-react";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Destinations", "/destinations"],
      ["Travel guides", "/guides"],
      ["Pilgrimage tours", "/pilgrimage-tours"],
      ["Heli trekking", "/heli-trekking"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["Companies & operators", "/companies"],
      ["Latest articles", "/blog"],
      ["FAQs", "/faq"],
      ["Gallery", "/gallery"],
    ],
  },
  {
    title: "For companies",
    links: [
      ["List your agency", "/list-your-agency"],
      ["Guest publishing", "/guest-blog"],
      ["About the platform", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-top">
        <div className="footer-brand-column">
          <Link href="/" className="brand footer-brand" aria-label="Nepal Heli Services home">
            <span className="brand-mark"><MountainSnow size={23} strokeWidth={1.5} /></span>
            <span className="brand-wordmark"><strong>NEPAL HELI</strong><small>SERVICES</small></span>
          </Link>
          <p>
            An independent information and discovery platform for Nepal’s helicopter
            travel landscape, destinations, operators, and practical guides.
          </p>
          <a href="mailto:info@nepalheliservices.com" className="footer-email">info@nepalheliservices.com <ArrowUpRight size={14} /></a>
        </div>

        {footerGroups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </div>
        ))}
      </div>
      <div className="page-container footer-bottom">
        <span>© {new Date().getFullYear()} Nepal Heli Services</span>
        <span>Kathmandu, Nepal</span>
        <span>Independent information. Direct arrangements with listed companies.</span>
      </div>
    </footer>
  );
}
