import Image from "next/image";
import Link from "next/link";
import InnerPageHero from "@/components/inner-page-hero";
import { ArrowUpRight, MapPin } from "lucide-react";
import { regions } from "@/data/regions";

export const metadata = {
  title: "Himalayan Destinations",
  description: "Explore regions across Nepal's Himalayan landscape.",
};

export default function DestinationsPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="DESTINATIONS"
        title="Explore the places that shape the Himalayas."
        description="A visual introduction to Nepal's mountain regions. Ask the team to verify whether a flight experience is currently available for your preferred destination."
        image="https://images.unsplash.com/photo-1603787663416-88d33de66699?auto=format&fit=crop&w=2200&q=88"
        imageAlt="Snow-covered Himalayan mountain peaks"
      />
      <section className="section-pad interior-content-section">
        <div className="page-container">
          <div className="destination-grid">
            {regions.map((region, index) => (
              <article className="destination-card" key={region.slug}>
                <Link href={`/destinations/${region.slug}`} className="destination-image-wrap destination-card-link" aria-label={`Explore ${region.name}`}>
                  <Image src={region.image} alt={region.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" className="destination-image" />
                  <span className="destination-number">0{index + 1}</span>
                  <span className="destination-image-label"><MapPin size={13} /> NEPAL</span>
                </Link>
                <div className="destination-info">
                  <div className="destination-eyebrow">{region.eyebrow}</div>
                  <h3>{region.name}</h3>
                  <p>{region.description}</p>
                  <Link href={`/destinations/${region.slug}`} className="card-link">Explore region <ArrowUpRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
          <p className="content-status-note">Destination descriptions are editorial examples. They do not confirm flight routes, landing permissions, or service availability.</p>
        </div>
      </section>
    </main>
  );
}
