import InnerHero from "@/components/inner-hero";
import Link from "next/link";
import { ArrowUpRight, MountainSnow, Sparkles } from "lucide-react";
import { editorialImages } from "@/data/platform";

export const metadata = {
  title: "Himalayan Travel Experiences",
  description: "Explore pilgrimage travel and heli-trekking guides published by Nepal Heli Services.",
};

export default function ExperiencesPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="EXPERIENCES"
        title="Explore the many ways into the Himalayas."
        description="Browse editorial coverage of pilgrimage travel and heli-trekking ideas. The site provides information, not flight bookings."
        image={editorialImages.annapurnaAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="topic-grid">
            <Link href="/pilgrimage-tours" className="topic-card">
              <Sparkles size={27} color="#1769e8" strokeWidth={1.4} />
              <h2>Pilgrimage tours</h2>
              <p>Explore articles about sacred Himalayan destinations, pilgrimage calendars, and travel context.</p>
              <span className="destination-card-link">Explore pilgrimage guides <ArrowUpRight size={14} /></span>
            </Link>
            <Link href="/heli-trekking" className="topic-card">
              <MountainSnow size={27} color="#1769e8" strokeWidth={1.4} />
              <h2>Heli trekking</h2>
              <p>Read about trek-and-fly journeys, helicopter-supported itineraries, and mountain logistics.</p>
              <span className="destination-card-link">Explore heli-trekking guides <ArrowUpRight size={14} /></span>
            </Link>
          </div>
          <p className="content-disclaimer">Specific operators, routes, landing arrangements, costs, and current availability must be confirmed directly with the relevant company.</p>
        </div>
      </section>
    </main>
  );
}
