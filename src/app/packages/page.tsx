import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import PackageCard from "@/components/package-card";
import {
  activities,
  company,
  destinations,
  packageCategories,
  packages,
  type GwPackageCategory,
} from "@/data/gw";

export const metadata = {
  title: "Holiday Packages",
  description:
    "Browse trekking, tour, safari, pilgrimage and helicopter packages across Nepal, Bhutan and Tibet.",
};

type Props = {
  searchParams: Promise<{
    destination?: string;
    activity?: string;
    duration?: string;
    category?: string;
  }>;
};

function inDuration(days: number, bucket?: string) {
  if (!bucket) return true;
  if (bucket === "1-5") return days <= 5;
  if (bucket === "6-10") return days >= 6 && days <= 10;
  if (bucket === "11-15") return days >= 11 && days <= 15;
  if (bucket === "16+") return days >= 16;
  return true;
}

export default async function PackagesPage({ searchParams }: Props) {
  const { destination, activity, duration, category } = await searchParams;

  let results = packages;
  if (destination) {
    const match = destinations.find((item) => item.slug === destination);
    results = results.filter((item) =>
      destination === "nepal" ? item.country === "Nepal" : match ? item.country === match.name : true,
    );
  }
  if (activity) results = results.filter((item) => item.activity === activity);
  if (duration) results = results.filter((item) => inDuration(item.days, duration));
  if (category) results = results.filter((item) => item.category === (category as GwPackageCategory));

  const activeActivity = activities.find((item) => item.slug === activity);
  const activeDestination = destinations.find((item) => item.slug === destination);

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Holiday packages"
        title={<>Find your next <em>journey.</em></>}
        description="Use these itineraries as starting points. Request a current quotation for your dates and group, with inclusions and exclusions confirmed in writing."
        image={company.heroImage}
        imageAlt="Himalayan mountains in Nepal"
        crumbs={[{ label: "Holiday Packages" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="filter-bar" role="navigation" aria-label="Filter by category">
            <Link href="/packages" data-active={!category}>All trips</Link>
            {packageCategories.map((item) => (
              <Link
                key={item}
                href={`/packages?category=${encodeURIComponent(item)}`}
                data-active={category === item}
              >
                {item}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 28 }}>
            <p style={{ margin: 0, color: "var(--slate)", fontSize: 11 }}>
              <strong style={{ color: "var(--ink)" }}>{results.length}</strong> trips
              {activeDestination ? ` in ${activeDestination.name}` : ""}
              {activeActivity ? ` · ${activeActivity.title}` : ""}
              {duration ? ` · ${duration} days` : ""}
            </p>
            {(destination || activity || duration || category) && (
              <Link href="/packages" className="gw-link">Clear filters <ArrowUpRight size={14} /></Link>
            )}
          </div>

          {results.length > 0 ? (
            <div className="package-grid">
              {results.map((item) => <PackageCard key={item.slug} item={item} />)}
            </div>
          ) : (
            <div className="inquiry-card" style={{ maxWidth: 620 }}>
              <h3>No trips match those filters yet</h3>
              <p>Trip availability changes with the season. Send us your dates and we will craft a custom itinerary.</p>
              <Link href="/plan-your-trip" className="form-submit" style={{ textDecoration: "none" }}>
                Plan a custom trip <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
