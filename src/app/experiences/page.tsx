import Link from "next/link";
import Image from "next/image";
import InnerPageHero from "@/components/inner-page-hero";
import { ArrowUpRight, Compass } from "lucide-react";
import { regions } from "@/data/regions";

export const metadata = {
  title: "Experiences",
  description: "Explore ideas for experiencing Nepal's Himalayan landscapes.",
};

export default function ExperiencesPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="EXPERIENCES"
        title="Find the perspective that feels right for you."
        description="Explore a few destination-led starting points. Confirm the company's current services, routes, aircraft, and operating arrangements before making plans."
        image="https://images.unsplash.com/photo-1548588627-f978862b85e1?auto=format&fit=crop&w=2200&q=88"
        imageAlt="Himalayan peaks in Nepal"
      />
      <section className="section-pad interior-content-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">A PLACE TO BEGIN</span>
            <h2>Start with the landscape. <em>Then confirm the details.</em></h2>
            <p>
              The experience categories below are content placeholders for the final
              approved tour catalogue. They must be replaced with the exact helicopter
              services and package descriptions supplied by the client.
            </p>
          </div>
          <div className="experience-list">
            {regions.map((region, index) => (
              <article className="experience-row" key={region.slug}>
                <div className="experience-row-image">
                  <Image src={region.image} alt={region.imageAlt} fill sizes="(max-width: 760px) 100vw, 38vw" />
                </div>
                <div className="experience-row-copy">
                  <span className="experience-row-number">0{index + 1} / REGION INSPIRATION</span>
                  <h3>{region.name}</h3>
                  <p>{region.description}</p>
                  <Link href={`/destinations/${region.slug}`} className="card-link">Explore destination <ArrowUpRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="detail-fact experience-disclaimer">
            <Compass size={19} />
            <span>These are destination ideas, not confirmed bookable packages or scheduled flights.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
