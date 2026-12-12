import InnerHero from "@/components/inner-hero";
import { guideCategories, editorialImages } from "@/data/platform";
import { BookOpen, MountainSnow, ShieldCheck, Wallet, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Travel Guides",
  description: "Travel, cost, safety, and destination guides for helicopter journeys in Nepal.",
};

const grouped = [
  { id: "travel", title: "Travel guide", text: "Seasonality, preparation, itinerary planning, and questions to raise before contacting a travel company.", icon: BookOpen, href: "https://nepalheliservices.com/blog/best-time-for-helicopter-tours-nepal" },
  { id: "cost", title: "Cost guide", text: "Understand the factors that influence quotations, the difference between shared and private arrangements, and what inclusions to compare.", icon: Wallet, href: "https://nepalheliservices.com/blog/everest-helicopter-tour-cost-2026" },
  { id: "safety", title: "Safety & regulations", text: "Read general information about weather, passenger preparation, licensing questions, and the importance of confirming details with operators.", icon: ShieldCheck, href: "https://nepalheliservices.com/blog" },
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
            <p>Use these guides as background information. Operational and regulatory details change; confirm the current requirements with the relevant authorities and operator.</p>
          </div>
          <div className="topic-grid">
            {grouped.map((item) => {
              const Icon = item.icon;
              return (
                <article className="topic-card" key={item.id} id={item.id}>
                  <Icon size={25} strokeWidth={1.5} />
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                  <a className="destination-card-link" href={item.href} target="_blank" rel="noreferrer">Explore articles <ArrowUpRight size={14} /></a>
                </article>
              );
            })}
          </div>
          <div style={{ marginTop: 35 }}>
            <Link href="/destinations" className="dark-text-link"><MountainSnow size={17} /> Browse destination guides</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
