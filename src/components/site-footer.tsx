import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { company, legalPages } from "@/data/gw";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Destinations", "/destinations"],
      ["Holiday packages", "/packages"],
      ["Activities", "/activities"],
      ["Our services", "/our-services"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Blog", "/blog"],
      ["B2B partner", "/b2b-partner"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Plan with us",
    links: [
      ["Plan your trip", "/plan-your-trip"],
      ["Flight booking", "/flight"],
      ["Car rental", "/car-rental"],
      ["FAQs", "/frequently-asked-question"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer gw-footer">
      <div className="page-container gw-footer-top">
        <div className="gw-footer-brand">
          <Link href="/" className="footer-brand-logo" aria-label={`${company.name} home`}>
            <Image src={company.footerLogo} alt={company.name} width={230} height={60} className="footer-logo-image" />
          </Link>
          <p>{company.intro}</p>
          <ul className="gw-footer-contact">
            <li><MapPin size={15} /> {company.address}</li>
            <li><Phone size={15} /> {company.phones.join(" · ")}</li>
            <li><Mail size={15} /> <a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
          {(company.socials.facebook || company.socials.instagram || company.socials.youtube) && (
            <div className="gw-footer-socials">
              {company.socials.facebook && <a href={company.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a>}
              {company.socials.instagram && <a href={company.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>}
              {company.socials.youtube && <a href={company.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={16} /></a>}
            </div>
          )}
        </div>

        {footerGroups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </div>
        ))}

        <div className="gw-footer-cta">
          <span className="eyebrow eyebrow-light">Start planning</span>
          <h3>Ready for your next Himalayan adventure?</h3>
          <Link href="/plan-your-trip" className="gw-footer-cta-link">
            Build my trip <ArrowUpRight size={16} />
          </Link>
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="gw-footer-whatsapp">
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="page-container footer-bottom gw-footer-bottom">
        <span>© {new Date().getFullYear()} {company.legalName}</span>
        <div className="gw-footer-legal">
          {legalPages.map((page) => (
            <Link key={page.slug} href={`/page/${page.slug}`}>{page.title}</Link>
          ))}
        </div>
        <span>{company.tagline} · Thamel, Kathmandu, Nepal</span>
      </div>
    </footer>
  );
}
