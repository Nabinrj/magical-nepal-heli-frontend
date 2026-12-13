import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";
import { ArrowUpRight, CheckCircle2, Compass, FileText } from "lucide-react";

export const metadata = {
  title: "About Galaxy World Travels Services",
  description: "Learn about the travel experience and planning approach presented by Galaxy World Travels Services.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="ABOUT GALAXY WORLD"
        title="Travel should feel inspiring. The details should feel clear."
        description="Galaxy World Travels Services brings together Nepal tour ideas, trekking journeys, cultural experiences, and travel planning information."
        image={editorialImages.hero}
      />
      <section className="section-pad interior-section">
        <div className="page-container about-grid">
          <div className="about-visual">
            <Image src={editorialImages.pokhara.src} alt={editorialImages.pokhara.alt} fill sizes="(max-width: 820px) 100vw, 44vw" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">THE GALAXY WORLD APPROACH</span>
            <h2>More than a list of places.<br /><em>A journey with context.</em></h2>
            <p>
              A good trip brings together the places you want to see and the practical
              details that make the experience work: realistic travel time, a suitable
              pace, clear inclusions, and an itinerary that reflects your priorities.
            </p>
            <p>
              The Galaxy World website presents a range of Nepal tour and trekking
              ideas. Use the package pages as a starting point, then request a current,
              written itinerary and quotation that reflect your dates and group.
            </p>
            <p>
              We do not use unverified awards, customer counts, safety claims, or
              testimonials to create an impression of credibility. Company details,
              service arrangements, and applicable terms should be confirmed directly
              before any booking or payment.
            </p>
            <div className="company-proof-list">
              <div className="company-proof-item"><strong><CheckCircle2 size={15} style={{ verticalAlign: "middle", marginRight: 7 }} />Clear trip details</strong><span>Review duration, route, inclusions, exclusions, and the latest quotation.</span></div>
              <div className="company-proof-item"><strong><FileText size={15} style={{ verticalAlign: "middle", marginRight: 7 }} />Written arrangements</strong><span>Keep the final itinerary, payment terms, and confirmation for your records.</span></div>
              <div className="company-proof-item"><strong><Compass size={15} style={{ verticalAlign: "middle", marginRight: 7 }} />A range of experiences</strong><span>Explore tours, trekking, culture, nature, and multi-stop journeys.</span></div>
              <div className="company-proof-item"><strong><ArrowUpRight size={15} style={{ verticalAlign: "middle", marginRight: 7 }} />Direct questions</strong><span>Ask for clarification before agreeing to any travel arrangement.</span></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 26 }}>
              <Link href="/packages" className="dark-text-link">Explore journeys <ArrowUpRight size={15} /></Link>
              <Link href="/contact" className="dark-text-link">Make an enquiry <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
