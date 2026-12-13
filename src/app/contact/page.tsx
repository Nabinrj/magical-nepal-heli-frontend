import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";

export const metadata = {
  title: "Contact Nepal Heli Services",
  description:
    "Contact the Nepal Heli Services information platform with website, editorial or directory enquiries.",
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="CONTACT THE PLATFORM"
        title="Questions about the information? Get in touch."
        description="For website, editorial or directory-related enquiries, contact the platform team. For flights and bookings, contact the relevant operator directly."
        image={editorialImages.helicopterFlight}
      />

      <section className="section-pad interior-section">
        <div className="page-container nhs-contact-layout">
          <div className="interior-intro">
            <span className="eyebrow">PLATFORM ENQUIRIES</span>
            <h2>Let&apos;s keep the information <em>useful.</em></h2>
            <p>
              Send corrections, editorial feedback or questions about a company listing.
              Include the page URL and the details you believe need attention.
            </p>
          </div>

          <div className="nhs-contact-card">
            <span className="nhs-contact-icon"><Mail size={23} /></span>
            <span className="eyebrow">EMAIL</span>
            <h2>Contact the platform team</h2>
            <a href="mailto:info@nepalheliservices.com" className="nhs-contact-email">
              info@nepalheliservices.com
            </a>
            <p>
              This inbox is for platform and website enquiries. Nepal Heli Services
              does not arrange or confirm helicopter flights.
            </p>
            <a href="mailto:info@nepalheliservices.com?subject=Website%20or%20directory%20enquiry" className="button button-dark">
              Write an email <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="page-container nhs-operator-note">
          <MapPin size={19} />
          <p>
            Looking for flight arrangements? Browse the neutral company directory and
            verify the current services, licences, insurance and terms directly with
            the company you contact.
          </p>
          <Link href="/companies" className="dark-text-link">Browse the directory <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
}
