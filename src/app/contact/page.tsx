import InnerHero from "@/components/inner-hero";
import TripEnquiryForm from "@/components/trip-enquiry-form";
import { editorialImages, travelPackages } from "@/data/platform";

export const metadata = {
  title: "Contact Galaxy World Travels Services",
  description: "Send a travel enquiry to Galaxy World Travels Services.",
};

type Props = { searchParams?: Promise<{ trip?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const params = searchParams ? await searchParams : {};
  const selectedPackage = travelPackages.find((item) => item.slug === params.trip)?.title ?? "";

  return (
    <main id="main-content">
      <InnerHero
        eyebrow="START A CONVERSATION"
        title="Tell us what kind of journey you have in mind."
        description="Share your destination ideas, dates, group size, and travel preferences. Use the form preview to organize your enquiry."
        image={editorialImages.kathmandu}
      />
      <section className="section-pad interior-section">
        <div className="page-container contact-grid">
          <div className="contact-intro">
            <span className="eyebrow">PLAN WITH CLARITY</span>
            <h2>Good travel planning begins with a useful conversation.</h2>
            <p>Tell us what matters to you: where you want to go, how long you have, who is travelling, and what kind of experience you prefer.</p>
            <p>Before you confirm any trip, ask for a written itinerary, current quotation, inclusions and exclusions, payment schedule, and cancellation terms.</p>
            <div className="note-box">The current frontend preview does not publish direct phone or email details because the public website displays placeholder contact information. The client must provide approved contact channels before launch.</div>
          </div>
          <div className="contact-panel">
            <h2>Travel enquiry</h2>
            <p>Complete the fields below to preview the enquiry flow.</p>
            <TripEnquiryForm defaultTrip={selectedPackage} />
          </div>
        </div>
      </section>
    </main>
  );
}
