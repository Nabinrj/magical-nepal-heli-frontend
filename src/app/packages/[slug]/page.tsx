import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner-hero";
import TripEnquiryForm from "@/components/trip-enquiry-form";
import { editorialImages, travelPackages } from "@/data/platform";
import { ArrowLeft, CalendarDays, MapPin, Mountain } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return travelPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = travelPackages.find((entry) => entry.slug === slug);
  return {
    title: item ? item.title : "Travel package",
    description: item?.summary,
  };
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = travelPackages.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={item.category.toUpperCase()}
        title={item.title + "."}
        description={item.summary}
        image={item.image}
      />
      <section className="section-pad interior-section">
        <div className="page-container package-detail-layout">
          <div>
            <div className="package-facts">
              <div className="package-fact"><span>Duration</span><strong><CalendarDays size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />{item.duration}</strong></div>
              <div className="package-fact"><span>Destination</span><strong><MapPin size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />{item.destination}</strong></div>
              <div className="package-fact"><span>Trip style</span><strong><Mountain size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />{item.category}</strong></div>
            </div>
            <span className="eyebrow">A CLEAR STARTING POINT</span>
            <h2 className="package-section-title">Understand the trip before you confirm.</h2>
            <p className="package-detail-copy">{item.summary} The final day-by-day route, accommodation standard, transport, meals, permits, guide arrangements, and activity details should be supplied with the current itinerary for your dates.</p>

            <h2 className="package-section-title">What to review in your quotation</h2>
            <p className="package-detail-copy">Ask for the complete itinerary and check the trip duration, travel days, accommodation, meals, local transport, guide services, entry or permit fees, and any optional activities. The written quotation should clearly separate what is included from what is not included.</p>

            <h2 className="package-section-title">Before making payment</h2>
            <p className="package-detail-copy">Confirm the total current price, payment schedule, cancellation and refund conditions, change policy, group size, and the company's approved payment details directly. Keep the final itinerary and booking confirmation for your records.</p>

            <div className="note-box">This page is a frontend presentation of the package. It does not confirm live availability, a reservation, a final itinerary, or a price. Those details must be confirmed by Galaxy World Travels Services in writing.</div>
            <Link href="/packages" className="dark-text-link" style={{ marginTop: 26 }}><ArrowLeft size={15} /> Back to all journeys</Link>
          </div>
          <aside className="package-enquiry-panel" id="enquiry">
            <span>MAKE AN ENQUIRY</span>
            <h2>Interested in this journey?</h2>
            <p>Share your travel dates and priorities. Request an updated itinerary and written quotation before deciding.</p>
            <Link href={"/contact?trip=" + item.slug} className="button button-dark">Ask about this trip <span aria-hidden="true">↗</span></Link>
            <small>No booking or payment is taken on this preview page.</small>
          </aside>
        </div>
      </section>
    </main>
  );
}
