import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { destinations, editorialImages } from "@/data/platform";

export const metadata = {
  title: "Himalayan Destinations",
  description:
    "Explore destination guides for Nepal's Himalayan regions and learn the context behind helicopter travel.",
};

export default function DestinationsPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="DESTINATION GUIDES"
        title="Start with the place. Understand the journey."
        description="Explore the landscapes, regions and travel context behind Nepal's Himalayan aviation experiences."
        image={editorialImages.hero}
      />

      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">THE HIMALAYAN LANDSCAPE</span>
            <h2>Every region has<br /><em>its own story.</em></h2>
            <p>
              Browse regional introductions before comparing companies or asking about
              current flight arrangements. Images are editorial and do not confirm a route,
              landing site or service.
            </p>
          </div>

          <div className="destination-list">
            {destinations.map((destination) => (
              <article className="destination-card" key={destination.slug}>
                <Link
                  className="destination-card-image"
                  href={\`/destinations/\${destination.slug}\`}
                  aria-label={\`Explore \${destination.name}\`}
                >
                  <Image
                    src={destination.image.src}
                    alt={destination.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                </Link>
                <div className="destination-card-body">
                  <span className="destination-card-meta">{destination.region} · {destination.category}</span>
                  <h2>{destination.name}</h2>
                  <p>{destination.summary}</p>
                  <Link className="destination-card-link" href={\`/destinations/\${destination.slug}\`}>
                    Read destination guide <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="note-box">
            Destination coverage is informational. Contact the relevant operator directly to
            confirm whether a service is currently offered and what permissions or conditions apply.
          </div>
        </div>
      </section>
    </main>
  );
}
