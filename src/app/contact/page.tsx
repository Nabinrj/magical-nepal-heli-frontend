import InnerHero from "@/components/inner-hero";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { editorialImages, platformFacts } from "@/data/platform";

export const metadata = {
  title: "Contact Nepal Heli Services",
  description: "Contact Nepal Heli Services about the independent information platform and company directory.",
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="CONTACT"
        title="Start a conversation."
        description="For questions about the information platform, directory listings, or editorial contributions, use the published contact details."
        image={editorialImages.helicopterOnMountain}
      />
      <section className="section-pad interior-section">
        <div className="page-container contact-grid">
          <div className="contact-intro">
            <span className="eyebrow">NEPAL HELI SERVICES</span>
            <h2>We’re here to help you find the right information.</h2>
            <p>For an actual helicopter booking, pricing, permits, or flight arrangements, contact the relevant listed operator or travel company directly.</p>
          </div>
          <div className="contact-panel">
            <h2>Platform contact</h2>
            <p>Published contact information on the main Nepal Heli Services website:</p>
            <a className="contact-link" href={"mailto:" + platformFacts.email}><Mail size={17} /> {platformFacts.email} <ArrowUpRight size={14} /></a>
            <div className="contact-link"><MapPin size={17} /> {platformFacts.location}</div>
            <div className="note-box">Nepal Heli Services does not operate aircraft or accept flight bookings. Booking enquiries should go directly to a relevant company listed in the directory.</div>
          </div>
        </div>
      </section>
    </main>
  );
}
