import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import InquiryForm from "@/components/inquiry-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "Car Rental",
  description: "Private cars, jeeps, vans and airport transfers in Kathmandu and across Nepal with Galaxy World Travels Services.",
};

const fleet = [
  { title: "Private car", text: "Comfortable cars for city sightseeing, airport transfers and short road journeys." },
  { title: "Jeep & 4x4", text: "Rugged vehicles for mountain roads, remote villages and off-road routes." },
  { title: "Van & coach", text: "Spacious transport for families, groups and corporate travellers." },
];

export default function CarRentalPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Car rental"
        title={<>Travel <em>your way.</em></>}
        description="Private vehicles with experienced drivers for airport transfers, sightseeing and journeys across Nepal."
        image={company.about.images[1]}
        imageAlt="Road journey in Nepal"
        crumbs={[{ label: "Car rental" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Our fleet</span>
              <h2>Reliable transport, <em>wherever you go.</em></h2>
            </div>
            <p>Clean, well-maintained vehicles and professional drivers who know the roads.</p>
          </div>
          <div className="info-grid">
            {fleet.map((item, index) => (
              <div className="info-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="note-box" style={{ maxWidth: 820 }}>
            Vehicle availability and rates depend on route, duration and season. Tell us your itinerary and we will
            provide a clear quotation.
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container contact-grid">
          <div>
            <span className="eyebrow">Book a vehicle</span>
            <h2 style={{ margin: "14px 0 12px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.02 }}>
              Need a ride? <em style={{ color: "var(--blue)", fontStyle: "normal" }}>We&apos;ll arrange it.</em>
            </h2>
            <p style={{ maxWidth: 440, color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Share your route, dates and group size and we will recommend the right vehicle and driver.
            </p>
            <Link href="/contact" className="dark-text-link" style={{ marginTop: 10 }}>
              Contact us <ArrowUpRight size={15} />
            </Link>
          </div>
          <InquiryForm heading="Request a vehicle" intro="Include your route, dates and number of passengers." subject="Car rental enquiry" />
        </div>
      </section>
    </main>
  );
}
