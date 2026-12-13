import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/page-hero";
import InquiryForm from "@/components/inquiry-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "Contact Us",
  description: "Contact Galaxy World Travels Services in Thamel, Kathmandu by phone, WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s start <em>planning.</em></>}
        description="Questions about a trip, a custom itinerary or a partnership? Use the contact details below or prepare an email enquiry."
        image={company.about.images[0]}
        imageAlt="Kathmandu, Nepal"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container contact-grid">
          <div>
            <span className="eyebrow">Reach us</span>
            <h2 style={{ margin: "14px 0 10px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.02 }}>
              We&apos;re here to help.
            </h2>
            <p style={{ maxWidth: 460, margin: "0 0 26px", color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Call, message or email us — whichever is easiest. For faster replies, share your travel
              dates and group size.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <span className="contact-card-icon"><MapPin size={18} /></span>
                <div>
                  <h3>Visit us</h3>
                  <p>{company.address}</p>
                  <a href={company.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps →</a>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon"><Phone size={18} /></span>
                <div>
                  <h3>Call us</h3>
                  {company.phones.map((phone) => (
                    <p key={phone}><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p>
                  ))}
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon"><Mail size={18} /></span>
                <div>
                  <h3>Email us</h3>
                  <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
                </div>
              </div>
              <div className="contact-card">
                <span className="contact-card-icon"><MessageCircle size={18} /></span>
                <div>
                  <h3>WhatsApp</h3>
                  <p><a href={company.whatsappUrl} target="_blank" rel="noreferrer">Chat with us · {company.whatsapp}</a></p>
                </div>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                title="Galaxy World Travels Services location"
                src="https://www.google.com/maps?q=Thamel,Kathmandu,Nepal&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div>
            <InquiryForm heading="Send us a message" intro="Fill in the details. Your email app will open with the enquiry prepared for you to review and send." subject="Website enquiry" />
            <p style={{ margin: "16px 0 0", color: "#8a959b", fontSize: 10, lineHeight: 1.7 }}>
              Prefer a direct contact route? Message us on{" "}
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer" style={{ color: "var(--blue)" }}>WhatsApp</a>{" "}
              or review our <Link href="/frequently-asked-question" style={{ color: "var(--blue)" }}>FAQs</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
