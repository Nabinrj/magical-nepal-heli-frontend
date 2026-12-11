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
          <Link href="/experiences">Experiences</Link>
          <Link href="/destinations">Destinations</Link>
          <Link href="/#aircraft">Aircraft visualisation</Link>
          <Link href="/gallery">Gallery</Link>
        </div>

        <div className="footer-column">
          <span className="footer-label">Information</span>
          <Link href="/about">Our approach</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/contact">Contact</Link>
          <span className="footer-muted">Contact details to be confirmed</span>
        </div>

        <div className="footer-contact">
          <span className="footer-label">Start a conversation</span>
          <Link className="footer-contact-link" href="/#enquiry">
            Make an enquiry <ArrowUpRight size={17} />
          </Link>
          <span className="footer-muted">No booking is confirmed through this preview.</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nepal Heli Services</span>
        <span>Himalayan aviation experiences</span>
        <Link href="/#top">Back to top ↑</Link>
      </div>
    </footer>
  );
}
