import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";
import { ArrowUpRight, BookOpen, MountainSnow, ShieldCheck, Wallet, Sparkles, Compass } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Travel Guides",
  description: "Destination, preparation, cost and safety guides for researching helicopter travel in Nepal.",
};

const grouped = [
  {
    id: "travel",
    title: "Travel preparation",
    text: "Seasonality, trip preparation, itinerary planning and questions to raise before contacting a company.",
    icon: BookOpen,
  },
  {
    id: "cost",
    title: "Costs & quotations",
    text: "Understand the factors that influence quotations, group arrangements and the inclusions worth comparing.",
    icon: Wallet,
  },
  {
    id: "safety",
    title: "Safety & regulations",
    text: "Read general information about weather, passenger preparation, licensing questions and regulatory context.",
    icon: ShieldCheck,
  },
  {
    id: "pilgrimage",
    title: "Pilgrimage journeys",
    text: "Explore Himalayan pilgrimage destinations, travel traditions and the practical questions to confirm for a visit.",
    icon: Sparkles,
  },
  {
    id: "heli-trekking",
    title: "Heli-trekking",
    text: "Understand trek-and-fly concepts, mountain logistics and the difference between a destination guide and a confirmed service.",
    icon: Compass,
  },
];

export default function GuidesPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="TRAVEL GUIDES"
        title="Better questions make better journeys."
        description="A practical library for understanding Himalayan helicopter travel, from destination research and costs to preparation and regulation."
        image={editorialImages.helicopterFlight}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">KNOW BEFORE YOU GO</span>
            <h2>Start informed.<br /><em>Then speak to the operator.</em></h2>
            <p>
              Use these guides as background information. Operational and regulatory
              details change; confirm current requirements with the relevant authorities
              and the operator responsible for your trip.
            </p>
          </div>
          <div className="topic-grid nhs-guide-grid">
            {grouped.map((item) => {
              const Icon = item.icon;
              return (
                <article className="topic-card" key={item.id} id={item.id}>
                  <Icon size={25} strokeWidth={1.5} />
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                  <a className="destination-card-link" href="https://nepalheliservices.com/blog" target="_blank" rel="noreferrer">
                    Explore related articles <ArrowUpRight size={14} />
                  </a>
                </article>
              );
            })}
          </div>
          <div style={{ marginTop: 35 }}>
            <Link href="/destinations" className="dark-text-link">
              <MountainSnow size={17} /> Browse destination guides
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
