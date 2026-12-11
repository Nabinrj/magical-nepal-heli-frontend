import Link from "next/link";
import { ArrowUpRight, MountainSnow } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/" aria-label="Nepal Heli Services home">
            <span className="brand-mark" aria-hidden="true">
              <MountainSnow size={25} strokeWidth={1.45} />
            </span>
            <span className="brand-copy">
              <strong>NEPAL HELI</strong>
              <small>SERVICES</small>
            </span>
          </Link>
          <p>
            A considered way to discover Nepal’s extraordinary mountain landscapes.
            Speak with the team to explore the experiences currently available.
          </p>
        </div>

        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <a href="/experiences">Experiences</a>
          <a href="/destinations">Destinations</a>
          <a href="/#aircraft">Aircraft visualisation</a>
          <a href="/gallery">Gallery</a>
        </div>

        <div className="footer-column">
          <span className="footer-label">Information</span>
          <a href="/about">Our approach</a>
          <a href="/faq">FAQs</a>
          <a href="/contact">Contact</a>
          <span className="footer-muted">Contact details to be confirmed</span>
        </div>

        <div className="footer-contact">
          <span className="footer-label">Start a conversation</span>
          <a className="footer-contact-link" href="#enquiry">
            Make an enquiry <ArrowUpRight size={17} />
          </a>
          <span className="footer-muted">No booking is confirmed through this preview.</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nepal Heli Services</span>
        <span>Himalayan aviation experiences</span>
        <a href="/#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
