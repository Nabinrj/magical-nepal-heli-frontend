import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import InquiryForm from "@/components/inquiry-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "Flight Booking",
  description: "Domestic and international flight booking, including Himalayan mountain flights, arranged by Galaxy World Travels Services.",
};

const options = [
  { title: "Domestic flights", text: "Kathmandu to Lukla, Pokhara, Bharatpur, Nepalgunj and beyond, with trusted domestic carriers." },
  { title: "Mountain flights", text: "Scenic Everest and Himalaya mountain flights for a close-up view of the world's highest peaks." },
  { title: "International tickets", text: "Competitive fares on major airlines for arrivals and departures from Kathmandu." },
];

export default function FlightPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Flight"
        title={<>Take to the <em>skies.</em></>}
        description="We arrange domestic, international and scenic mountain flights as part of your journey."
        image={company.heroImage}
        imageAlt="Himalayan mountain flight"
        crumbs={[{ label: "Flight" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Flight services</span>
              <h2>Book your <em>flights.</em></h2>
            </div>
            <p>Tell us your route and dates and we will find a suitable option with clear pricing.</p>
          </div>
          <div className="info-grid">
            {options.map((item, index) => (
              <div className="info-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="note-box" style={{ maxWidth: 820 }}>
            Flight availability, fares and schedules change frequently and are confirmed at the time of booking.
            Mountain flights are weather dependent and may be rescheduled.
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container contact-grid">
          <div>
            <span className="eyebrow">Flight enquiry</span>
            <h2 style={{ margin: "14px 0 12px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.02 }}>
              Where are you <em style={{ color: "var(--blue)", fontStyle: "normal" }}>flying?</em>
            </h2>
            <p style={{ maxWidth: 440, color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Share your route, travel dates and number of passengers. Our team will reply with options and fares.
            </p>
            <Link href="/packages" className="dark-text-link" style={{ marginTop: 10 }}>
              Browse trips <ArrowUpRight size={15} />
            </Link>
          </div>
          <InquiryForm heading="Request a flight" intro="Include your route and dates in the message for a faster quotation." subject="Flight booking enquiry" />
        </div>
      </section>
    </main>
  );
}
