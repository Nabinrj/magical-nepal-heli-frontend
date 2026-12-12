import Image from "next/image";
import InnerHero from "@/components/inner-hero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { destinations, editorialImages } from "@/data/platform";

export const metadata = {
  title: "Pilgrimage Tours",
  description: "Editorial guides to pilgrimage destinations in Nepal's Himalayas.",
};

export default function PilgrimagePage() {
  const items = destinations.filter((item) => item.category === "Pilgrimage guide");
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="PILGRIMAGE TOURS"
        title="Sacred places. Deep-rooted stories."
        description="Explore editorial coverage of Nepal's Himalayan pilgrimage destinations and the travel questions readers should research."
        image={editorialImages.mountainAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">PILGRIMAGE DESTINATIONS</span>
            <h2>Understand the place<br /><em>before planning the journey.</em></h2>
            <p>These destination pages are informational. They do not confirm helicopter access, landing permissions, or current tour availability.</p>
          </div>
          <div className="destination-list">
            {items.map((item) => (
              <article className="destination-card" key={item.slug}>
                <Link href={"/destinations/" + item.slug} className="destination-card-image">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <div className="destination-card-body">
                  <span className="destination-card-meta">{item.region}</span>
                  <h2>{item.name}</h2>
                  <p>{item.summary}</p>
                  <Link href={"/destinations/" + item.slug} className="destination-card-link">Explore the guide <ArrowUpRight size={14} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
