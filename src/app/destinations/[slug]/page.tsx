import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { regions } from "@/data/regions";

type DestinationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return regions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({ params }: DestinationPageProps) {
  const { slug } = await params;
  const region = regions.find((item) => item.slug === slug);

  return {
    title: region ? region.name : "Destination",
    description: region?.description,
  };
}

export default async function DestinationDetailPage({ params }: DestinationPageProps) {
  const { slug } = await params;
  const region = regions.find((item) => item.slug === slug);

  if (!region) notFound();

  return (
    <main>
      <section className="destination-detail-hero">
        <Image src={region.image} alt={region.imageAlt} fill priority sizes="100vw" className="destination-detail-image" />
        <div className="destination-detail-overlay" />
        <div className="page-container destination-detail-content">
          <Link href="/destinations" className="back-link"><ArrowLeft size={15} /> All destinations</Link>
          <span className="eyebrow eyebrow-light">{region.eyebrow}</span>
          <h1>{region.name}</h1>
          <p>{region.description}</p>
          <Link href="/contact" className="button button-light">Ask about this region <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="section-pad interior-content-section">
        <div className="page-container destination-detail-grid">
          <div>
            <span className="eyebrow">REGION OVERVIEW</span>
            <h2>Discover the landscape <em>before you plan.</em></h2>
          </div>
          <div className="destination-detail-copy">
            <p>
              This page is an editorial introduction to the {region.name}. It is not a
              published flight itinerary or a confirmation that helicopter services are
              available to every location in this region.
            </p>
            <p>
              Routes, operating areas, landing arrangements, timings, aircraft, and
              conditions depend on the responsible operator and must be confirmed for
              the specific date and journey.
            </p>
            <div className="detail-fact">
              <MapPin size={18} />
              <span>Location information and any proposed flight route should be verified before publication.</span>
            </div>
            <Link href="/contact" className="text-link text-link-dark">Discuss a possible journey <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
