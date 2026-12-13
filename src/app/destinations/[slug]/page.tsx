import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { destinations, travelPackages } from "@/data/platform";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  return {
    title: destination ? destination.name : "Destination guide",
    description: destination?.summary,
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  const relatedPackages = travelPackages.filter((item) =>
    (item.destination + " " + item.title + " " + item.summary).toLowerCase().includes(
      destination.name.split(" ")[0].toLowerCase(),
    ),
  ).slice(0, 3);

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={destination.category.toUpperCase()}
        title={destination.name + "."}
        description={destination.summary}
        image={destination.image}
      />
      <section className="section-pad interior-section">
        <div className="page-container destination-detail-layout">
          <div className="interior-intro">
            <span className="eyebrow">{destination.region.toUpperCase()}</span>
            <h2>Make space for<br /><em>the experience.</em></h2>
            <p>Every destination has its own rhythm. The right itinerary depends on how much time you have, the season, your interests, and how you prefer to travel.</p>
          </div>
          <div className="about-copy">
            <p>{destination.summary}</p>
            <p>Before confirming a visit, ask for the proposed route, realistic transfer times, accommodation details, included activities, and any permits or entry fees that may apply to your chosen dates.</p>
            <p>Weather, road access, trail conditions, opening schedules, and local requirements can change. The final arrangements should be confirmed in a current written itinerary.</p>
            <div className="note-box">Photography is illustrative. A destination page is not a guarantee of access, a specific activity, or a confirmed service.</div>
            <Link href="/packages" className="dark-text-link" style={{ marginTop: 22 }}>Browse tour and trekking packages <ArrowUpRight size={15} /></Link>
            <Link href="/destinations" className="dark-text-link" style={{ marginTop: 18 }}><ArrowLeft size={15} /> Back to destinations</Link>
          </div>
        </div>
        {relatedPackages.length > 0 && (
          <div className="page-container" style={{ marginTop: 70 }}>
            <div className="interior-intro">
              <span className="eyebrow">RELATED JOURNEYS</span>
              <h2>Explore trips connected<br /><em>to this region.</em></h2>
            </div>
            <div className="topic-grid">
              {relatedPackages.map((item) => (
                <Link className="topic-card" href={"/packages/" + item.slug} key={item.slug}>
                  <span className="destination-card-meta">{item.duration} · {item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <span className="destination-card-link">View trip details <ArrowUpRight size={14} /></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
