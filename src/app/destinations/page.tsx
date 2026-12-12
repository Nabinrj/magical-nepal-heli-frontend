import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner-hero";
import { destinations, editorialImages } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Himalayan Destinations",
  description: "Explore Nepal Heli Services destination guides and Himalayan travel stories.",
};

export default function DestinationsPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="DESTINATIONS"
        title="The landscape is the story."
        description="Explore destination coverage from Nepal's Himalayan regions. These are editorial guides, not confirmations of available flights or landing permissions."
        image={editorialImages.mountainAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">EXPLORE NEPAL</span>
            <h2>From familiar peaks<br /><em>to quieter valleys.</em></h2>
            <p>Explore the places currently covered by the guide library. For actual flight arrangements, routes, and operating conditions, contact an appropriate company directly.</p>
          </div>
          <div className="destination-list">
            {destinations.map((destination) => (
              <article className="destination-card" key={destination.slug}>
                <Link className="destination-card-image" href={"/destinations/" + destination.slug} aria-label={"Read about " + destination.name}>
                  <Image src={destination.image.src} alt={destination.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <div className="destination-card-body">
                  <span className="destination-card-meta">{destination.category} / {destination.region}</span>
                  <h2>{destination.name}</h2>
                  <p>{destination.summary}</p>
                  <Link href={"/destinations/" + destination.slug} className="destination-card-link">Explore the guide <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
          <p className="content-disclaimer">Photography is editorial and illustrative. An image does not represent a confirmed flight route, landing location, operator, or service.</p>
        </div>
      </section>
    </main>
  );
}
