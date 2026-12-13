import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import PackageCard from "@/components/package-card";
import InquiryForm from "@/components/inquiry-form";
import { activities, destinations, packagesForDestination } from "@/data/gw";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  return {
    title: destination ? destination.name : "Destination",
    description: destination?.summary,
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  const related = packagesForDestination(destination.slug);

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Destination"
        title={<>Discover <em>{destination.name}.</em></>}
        description={destination.summary}
        image={destination.image}
        imageAlt={destination.name}
        crumbs={[{ label: "Destinations", href: "/destinations" }, { label: destination.name }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Why {destination.name}</span>
              <h2>Journeys in <em>{destination.name}.</em></h2>
            </div>
            <p>
              {destination.packages > 0
                ? `Browse ${related.length} itineraries we can tailor to your dates and interests.`
                : "We craft tailor-made journeys here on request. Tell us your dates and we will design an itinerary."}
            </p>
          </div>

          {related.length > 0 ? (
            <div className="package-grid">
              {related.map((item) => <PackageCard key={item.slug} item={item} />)}
            </div>
          ) : (
            <div className="info-grid">
              <div className="info-card">
                <span>01</span>
                <h3>Tailor-made planning</h3>
                <p>Every trip is built around your interests, budget and travel dates.</p>
              </div>
              <div className="info-card">
                <span>02</span>
                <h3>Local expertise</h3>
                <p>Our team arranges guides, permits, transfers and accommodation.</p>
              </div>
              <div className="info-card">
                <span>03</span>
                <h3>On-trip support</h3>
                <p>We stay in touch before, during and after your journey.</p>
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 34 }}>
            {activities.slice(0, 6).map((activity) => (
              <Link key={activity.slug} href={`/activities/${activity.slug}`} className="gw-link" style={{ padding: "8px 14px", border: "1px solid var(--line)", borderRadius: 999, background: "var(--paper)" }}>
                {activity.title} <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container" style={{ display: "grid", gap: 36 }}>
          <div style={{ maxWidth: 720 }}>
            <span className="eyebrow">Plan {destination.name}</span>
            <h2 style={{ margin: "12px 0 10px", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.05 }}>
              Let&apos;s build your {destination.name} itinerary.
            </h2>
            <p style={{ margin: 0, color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Share your travel dates and interests and we will send a tailored proposal.
            </p>
          </div>
          <InquiryForm heading={`Enquire about ${destination.name}`} subject={`${destination.name} enquiry`} />
        </div>
      </section>
    </main>
  );
}
