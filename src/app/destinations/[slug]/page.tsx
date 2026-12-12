import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { destinations, featuredArticles } from "@/data/platform";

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

  const related = featuredArticles.find((article) => article.href === destination.articleUrl) ?? featuredArticles[4];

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
            <h2>Explore the region.<br /><em>Understand the context.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              This page introduces a destination covered by the Nepal Heli Services
              editorial library. It does not confirm that a helicopter service is
              available to this location, or that a landing is permitted.
            </p>
            <p>
              Flight routes, landing arrangements, dates, aircraft, passenger
              configurations, prices, and operating conditions must be confirmed
              directly with the responsible operator or travel company.
            </p>
            {related && (
              <a className="dark-text-link" href={related.href} target="_blank" rel="noreferrer">
                Read the related guide <ArrowUpRight size={15} />
              </a>
            )}
            <div className="note-box">Directory entries are informational. Nepal Heli Services does not operate flights or independently verify or endorse listed companies.</div>
            <Link href="/destinations" className="dark-text-link" style={{ marginTop: 22 }}>
              <ArrowLeft size={15} /> Back to destinations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
