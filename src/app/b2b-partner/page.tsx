import Link from "next/link";
import { ArrowUpRight, Handshake, Headset, Percent, Users } from "lucide-react";
import PageHero from "@/components/page-hero";
import InquiryForm from "@/components/inquiry-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "B2B Partner",
  description: "Partner with Galaxy World Travels Services for agent rates, group handling and reliable ground support in Nepal.",
};

const benefits = [
  { icon: Percent, title: "Agent rates", text: "Competitive net rates and transparent quotations for travel partners." },
  { icon: Users, title: "Group handling", text: "Experienced coordination for group tours, treks and incentive trips." },
  { icon: Headset, title: "Ground support", text: "Local operations, guides, permits and transfers managed end to end." },
  { icon: Handshake, title: "Long-term partnership", text: "A dependable local team that answers quickly and keeps its word." },
];

export default function B2BPartnerPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="B2B partner"
        title={<>Grow with a <em>local partner.</em></>}
        description="We work with agencies and tour operators worldwide to deliver reliable Himalayan travel experiences."
        image={company.about.images[0]}
        imageAlt="Travel partnership in Nepal"
        crumbs={[{ label: "B2B partner" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Why partner with us</span>
              <h2>Local knowledge, <em>reliable delivery.</em></h2>
            </div>
            <p>26 years of operating experience and a team that understands what travel partners need.</p>
          </div>
          <div className="info-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div className="info-card" key={item.title} style={{ display: "flex", gap: 14 }}>
                  <span className="gw-activity-icon" style={{ marginBottom: 0, flex: "0 0 auto" }}><Icon size={20} /></span>
                  <div>
                    <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container contact-grid">
          <div>
            <span className="eyebrow">Let&apos;s talk</span>
            <h2 style={{ margin: "14px 0 14px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.02 }}>
              Become a <em style={{ color: "var(--blue)", fontStyle: "normal" }}>partner.</em>
            </h2>
            <p style={{ maxWidth: 460, color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Send your company details and the destinations you are interested in. We will reply with our
              partner information, rates and availability.
            </p>
            <Link href="/contact" className="dark-text-link" style={{ marginTop: 10 }}>
              General contact <ArrowUpRight size={15} />
            </Link>
          </div>
          <InquiryForm heading="Partner enquiry" intro="Tell us about your agency and the trips you would like to arrange." subject="B2B partnership enquiry" />
        </div>
      </section>
    </main>
  );
}
