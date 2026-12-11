import InnerPageHero from "@/components/inner-page-hero";
import EnquiryForm from "@/components/enquiry-form";

export const metadata = {
  title: "Contact and Enquiries",
  description: "Start a conversation about a possible helicopter experience in Nepal.",
};

export default function ContactPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="CONTACT"
        title="Tell us where your curiosity is taking you."
        description="Share the region or type of journey you are considering. The company’s verified contact details and live enquiry service must be connected before launch."
        image="https://images.unsplash.com/photo-1604153352266-ac3a5fc876a5?auto=format&fit=crop&w=2200&q=88"
        imageAlt="Himalayan mountain valley beneath a blue sky"
      />
      <section className="section-pad interior-content-section">
        <div className="page-container contact-page-grid">
          <div className="contact-page-copy">
            <span className="eyebrow">MAKE AN ENQUIRY</span>
            <h2>Begin with a few <em>simple details.</em></h2>
            <p>
              The enquiry form is a frontend demonstration. It currently does not transmit
              information, create a reservation, or contact the company.
            </p>
            <div className="detail-fact">
              <span>Before launch, add the approved business email, phone number, WhatsApp contact, address, and privacy notice.</span>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
