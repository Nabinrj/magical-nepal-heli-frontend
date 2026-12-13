import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner-hero";
import { destinations, editorialImages } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Places to Explore in Nepal",
  description: "Discover Nepal destinations for culture, trekking, nature, and adventure with Galaxy World Travels Services.",
};

export default function DestinationsPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="DESTINATIONS"
        title="A country of many different journeys."
        description="From the heritage streets of Kathmandu to Himalayan trails, lakeside towns, and southern lowlands, find the landscapes and experiences that interest you."
        image={editorialImages.mountainAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">EXPLORE NEPAL</span>
            <h2>Find your place.<br /><em>Set your own pace.</em></h2>
            <p>Use these destination introductions to narrow down where you would like to go. Final travel times, access, seasonal conditions, and local arrangements should be checked for your dates before confirming an itinerary.</p>
          </div>
          <div className="destination-list">
            {destinations.map((destination) => (
              <article className="destination-card" key={destination.slug}>
                <Link className="destination-card-image" href={"/destinations/" + destination.slug} aria-label={"Explore " + destination.name}>
                  <Image src={destination.image.src} alt={destination.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <div className="destination-card-body">
                  <span className="destination-card-meta">{destination.category} / {destination.region}</span>
                  <h2>{destination.name}</h2>
                  <p>{destination.summary}</p>
                  <Link href={"/destinations/" + destination.slug} className="destination-card-link">Explore destination <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
          <p className="content-disclaimer">Destination photography is illustrative and does not guarantee a particular view, accommodation, activity, route, or seasonal condition.</p>
        </div>
      </section>
    </main>
  );
}
