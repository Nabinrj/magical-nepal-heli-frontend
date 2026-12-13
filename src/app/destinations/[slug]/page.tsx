import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import InnerHero from "@/components/inner-hero";
import { destinations, editorialImages } from "@/data/platform";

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

  return (
    <main id="main-content">
      <InnerHero
        eyebrow={destination.category.toUpperCase()}
        title={destination.name}
        description={destination.summary}
        image={destination.image}
      />

      <section className="section-pad interior-section">
        <div className="page-container nhs-destination-detail">
          <div className="nhs-destination-detail-image">
            <Image
              src={destination.image.src}
              alt={destination.image.alt}
              fill
              sizes="(max-width: 820px) 100vw, 48vw"
            />
            <span>{destination.region.toUpperCase()}</span>
          </div>
          <div className="nhs-destination-detail-copy">
            <span className="eyebrow">REGIONAL CONTEXT</span>
            <h2>Understand the place<br /><em>before the plan.</em></h2>
            <p>{destination.summary}</p>
            <p>
              This page is a starting point for research, not a flight offer. Routes,
              aircraft, landing access, weather limitations and availability vary by
              operator and date. Confirm all current details directly with the responsible company.
            </p>
            <div className="nhs-destination-actions">
              <Link href="/guides" className="button button-blue">Read travel guides <ArrowUpRight size={15} /></Link>
              <Link href="/companies" className="dark-text-link">Browse company information <ArrowUpRight size={15} /></Link>
            </div>
            <Link href="/destinations" className="nhs-back-link"><ArrowLeft size={14} /> All destinations</Link>
          </div>
          <div className="note-box nhs-destination-note">
            <Image
              src={editorialImages.mountainAerial.src}
              alt={editorialImages.mountainAerial.alt}
              fill
              sizes="100vw"
            />
            <span>
              Editorial imagery only. A photograph does not establish that a flight,
              route or landing is available.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
