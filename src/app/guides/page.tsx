import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";
import { ArrowUpRight, CalendarDays, ClipboardCheck, CreditCard, FileText, Luggage, MapPinned, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Travel Planning Guides",
  description: "Practical planning guidance for Nepal tours, trekking, and travel with Galaxy World Travels Services.",
};

const checks = [
  { title: "Itinerary and travel time", text: "Check each overnight stop, transfer method, realistic travel time, and what happens if a connection or road journey is delayed.", icon: MapPinned },
  { title: "Dates and seasonal conditions", text: "Confirm the best available travel window for your destinations and ask how weather or access changes may affect the plan.", icon: CalendarDays },
  { title: "Inclusions and exclusions", text: "Ask for a written list covering accommodation, meals, transport, guide services, entry fees, permits, and optional activities.", icon: ClipboardCheck },
  { title: "Payment and cancellation terms", text: "Read the payment schedule, cancellation and refund conditions, amendment fees, and the legal business details on the quotation.", icon: CreditCard },
  { title: "Insurance and personal preparation", text: "Check what travel insurance you need and whether the trip's altitude, activity level, and facilities suit your circumstances.", icon: ShieldCheck },
  { title: "Documents and packing", text: "Confirm current entry requirements and activity-specific equipment with the relevant authorities and travel provider before departure.", icon: Luggage },
];

export default function GuidesPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="TRAVEL PLANNING"
        title="Good journeys begin with good questions."
        description="A useful trip plan should make the important details visible before you commit: route, time, inclusions, current costs, and the terms that apply."
        image={editorialImages.pokhara}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">BEFORE YOU CONFIRM</span>
            <h2>Clarity is part<br /><em>of the experience.</em></h2>
            <p>Use this checklist when comparing journeys or reviewing a quotation. It is general planning guidance, not a substitute for current advice from the relevant authorities, insurer, or service provider.</p>
          </div>
          <div className="topic-grid">
            {checks.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="topic-card" key={item.title}>
                  <Icon size={25} strokeWidth={1.5} />
                  <span className="destination-card-meta">0{index + 1} / CHECK</span>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
          <div className="note-box">Do not pay based only on a social-media message or an informal estimate. Confirm the responsible business, final itinerary, full quotation, payment beneficiary, and applicable terms through an independently verified company contact channel.</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 30 }}>
            <Link href="/packages" className="dark-text-link">Compare journeys <ArrowUpRight size={15} /></Link>
            <Link href="/faq" className="dark-text-link"><FileText size={15} /> Read common questions</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
