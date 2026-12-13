import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/page-hero";
import InquiryForm from "@/components/inquiry-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "Plan Your Trip",
  description: "Share your dates and interests to start discussing a tailor-made Nepal itinerary.",
};

const steps = [
  { title: "Tell us your idea", text: "Share your dates, group size, interests and budget. A rough idea is enough to start." },
  { title: "Review a proposal", text: "Ask for a proposed itinerary with the route, accommodation, transport, inclusions and exclusions made clear." },
  { title: "Resolve the details", text: "Check the dates, route, group size, current quotation, supplier arrangements and any special requests." },
  { title: "Confirm in writing", text: "Proceed only after you have reviewed the final itinerary, payment beneficiary and applicable booking terms." },
];

export default function PlanYourTripPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Plan your trip"
        title={<>Your journey, <em>your way.</em></>}
        description="Tell us what you have in mind. Use the details to start a conversation about dates, interests, pace and budget."
        image={company.heroImage}
        imageAlt="Himalayan journey"
        crumbs={[{ label: "Plan your trip" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container contact-grid">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 style={{ margin: "14px 0 22px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.02 }}>
              From idea to <em style={{ color: "var(--blue)", fontStyle: "normal" }}>itinerary.</em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, borderRadius: 10, overflow: "hidden", background: "var(--line)" }}>
              {steps.map((step, index) => (
                <div key={step.title} style={{ padding: "20px 22px", background: "var(--paper)" }}>
                  <span style={{ color: "var(--blue)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 500, letterSpacing: ".1em" }}>0{index + 1}</span>
                  <h3 style={{ margin: "8px 0 5px", color: "var(--ink)", fontSize: 15, fontWeight: 800 }}>{step.title}</h3>
                  <p style={{ margin: 0, color: "var(--slate)", fontSize: 11, lineHeight: 1.8 }}>{step.text}</p>
                </div>
              ))}
            </div>

            <div className="contact-card" style={{ marginTop: 18 }}>
              <span className="contact-card-icon"><MessageCircle size={18} /></span>
              <div>
                <h3>Prefer to chat?</h3>
                <p><a href={company.whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp · {company.whatsapp}</a></p>
              </div>
            </div>
            <div className="contact-card" style={{ marginTop: 12 }}>
              <span className="contact-card-icon"><Phone size={18} /></span>
              <div>
                <h3>Call our team</h3>
                {company.phones.map((phone) => (
                  <p key={phone}><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p>
                ))}
              </div>
            </div>
          </div>

          <div>
            <InquiryForm
              heading="Design my trip"
              intro="Share the outline of your trip. Your email app will open with the details ready for you to review before sending."
              subject="Tailor-made trip request"
            />
            <p style={{ margin: "16px 0 0", color: "#8a959b", fontSize: 10, lineHeight: 1.7 }}>
              Looking for a ready-made option? <Link href="/packages" style={{ color: "var(--blue)" }}>Browse our packages <ArrowUpRight size={11} style={{ display: "inline", verticalAlign: "middle" }} /></Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
