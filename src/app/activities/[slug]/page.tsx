import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import PackageCard from "@/components/package-card";
import InquiryForm from "@/components/inquiry-form";
import ActivityIcon from "@/components/activity-icon";
import { activities, company, packagesByActivity } from "@/data/gw";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return activities.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  return {
    title: activity ? activity.title : "Activity",
    description: activity?.description,
  };
}

export default async function ActivityDetailPage({ params }: Props) {
  const { slug } = await params;
  const activity = activities.find((item) => item.slug === slug);
  if (!activity) notFound();

  const related = packagesByActivity(activity.slug);
  const heroImage = related[0]?.image ?? company.about.images[1];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Activity"
        title={activity.title}
        description={activity.description}
        image={heroImage}
        imageAlt={activity.title}
        crumbs={[{ label: "Activities", href: "/activities" }, { label: activity.title }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 30 }}>
            <span className="gw-activity-icon" style={{ marginBottom: 0 }}><ActivityIcon icon={activity.icon} size={22} /></span>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>How it works</span>
          </div>

          {related.length > 0 ? (
            <>
              <div className="gw-section-head">
                <div>
                  <h2>Trip options for <em>{activity.title.toLowerCase()}.</em></h2>
                </div>
                <Link href="/packages" className="gw-link">All packages <ArrowUpRight size={15} /></Link>
              </div>
              <div className="package-grid">
                {related.map((item) => <PackageCard key={item.slug} item={item} />)}
              </div>
            </>
          ) : (
            <>
              <div className="info-grid">
                <div className="info-card">
                  <span>01</span>
                  <h3>Custom itinerary</h3>
                  <p>We design this experience around your dates, group and comfort level.</p>
                </div>
                <div className="info-card">
                  <span>02</span>
                  <h3>Local guides</h3>
                  <p>Experienced, licensed guides lead every journey and handle logistics.</p>
                </div>
                <div className="info-card">
                  <span>03</span>
                  <h3>Full support</h3>
                  <p>Permits, transfers and accommodation are arranged by our team.</p>
                </div>
              </div>
              <div style={{ marginTop: 30 }}>
                <Link href="/packages" className="gw-link">Browse ready-made trips <ArrowUpRight size={15} /></Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container" style={{ display: "grid", gap: 36 }}>
          <div style={{ maxWidth: 720 }}>
            <span className="eyebrow">Enquire</span>
            <h2 style={{ margin: "12px 0 10px", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.05 }}>
              Plan a {activity.title.toLowerCase()} journey.
            </h2>
          </div>
          <InquiryForm heading={`Enquire · ${activity.title}`} subject={`${activity.title} enquiry`} />
        </div>
      </section>
    </main>
  );
}
