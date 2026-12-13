import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, destinations } from "@/data/gw";

export const metadata = {
  title: "Destinations",
  description: "Explore Nepal, Bhutan, Tibet, the Maldives, South India and Kailash with Galaxy World Travels Services.",
};

export default function DestinationsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Destinations"
        title={<>The world, one <em>journey</em> at a time.</>}
        description="From the high Himalaya to island shores and sacred plateaus, discover the places we know and love."
        image={company.heroImage}
        imageAlt="Himalayan landscape"
        crumbs={[{ label: "Destinations" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Where we travel</span>
              <h2>Choose your <em>horizon.</em></h2>
            </div>
            <p>Each destination page collects the trips, activities and inspiration to help you plan.</p>
          </div>

          <div className="gw-dest-grid">
            {destinations.map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="gw-dest-card">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="gw-dest-card-body">
                  <span className="gw-dest-card-meta">{destination.packages > 0 ? `${destination.packages} packages` : "Tailor-made"}</span>
                  <h3>{destination.name}</h3>
                  <p>{destination.summary}</p>
                  <span className="gw-dest-card-link">Explore {destination.name} <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
