import Image from "next/image";
import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";
import { ArrowUpRight, BookOpen, Compass, Info } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Nepal Heli Services",
  description: "Learn how Nepal Heli Services presents independent helicopter travel information and company discovery.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="ABOUT THE PLATFORM"
        title="A clearer view of Himalayan helicopter travel."
        description="Nepal Heli Services brings destination information, travel guides, practical resources, and company discovery together in one place."
        image={editorialImages.hero}
      />
      <section className="section-pad interior-section">
        <div className="page-container about-grid">
          <div className="about-visual">
            <Image src={editorialImages.helicopterFlight.src} alt={editorialImages.helicopterFlight.alt} fill sizes="(max-width: 820px) 100vw, 44vw" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">INDEPENDENT INFORMATION & DISCOVERY</span>
            <h2>Not the operator.<br /><em>Your starting point.</em></h2>
            <p>
              Nepal Heli Services describes itself as an independent information
              platform covering helicopter tours, flights, destinations, operators,
              travel news, and practical guides across Nepal.
            </p>
            <p>
              The platform does not own helicopters, employ pilots, operate flights,
              or directly process bookings. Flight arrangements, pricing, permits,
              and operational decisions are handled by separate agencies and operators.
            </p>
            <p>
              Its purpose is to help readers understand the landscape, explore useful
              information, and find companies they can contact directly.
            </p>
            <div className="note-box"><Info size={15} style={{ verticalAlign: "middle", marginRight: 8 }} />Directory entries are neutral informational listings, not independently verified endorsements or accreditation.</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 24 }}>
              <Link href="/guides" className="dark-text-link"><BookOpen size={16} /> Read the guides</Link>
              <Link href="/companies" className="dark-text-link"><Compass size={16} /> Explore the directory <ArrowUpRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
