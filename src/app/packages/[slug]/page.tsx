import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, MapPin, Mountain, X } from "lucide-react";
import PageHero from "@/components/page-hero";
import PackageCard from "@/components/package-card";
import InquiryForm from "@/components/inquiry-form";
import { activities, formatPrice, getPackage, packages } from "@/data/gw";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getPackage(slug);
  return {
    title: item ? item.title : "Trip",
    description: item?.summary,
  };
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getPackage(slug);
  if (!item) notFound();

  const activity = activities.find((entry) => entry.slug === item.activity);
  const related = packages
    .filter((entry) => entry.activity === item.activity && entry.slug !== item.slug)
    .slice(0, 3);

  const info = item.tripInfo ?? [
    { label: "Destination", value: item.country },
    { label: "Duration", value: `${item.days} Days` },
    { label: "Activity", value: activity?.title ?? "Tour" },
    { label: "Trip Difficulty", value: "Moderate" },
    { label: "Accommodation", value: "Hotel & teahouse" },
    { label: "Best Time", value: "Mar–May / Sep–Nov" },
  ];

  return (
    <main id="main-content">
      <PageHero
        eyebrow={activity?.title ?? "Holiday package"}
        title={item.title}
        description={item.summary}
        image={item.image}
        imageAlt={item.title}
        crumbs={[
          { label: "Holiday Packages", href: "/packages" },
          { label: item.country, href: "/destinations" },
        ]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container trip-layout">
          <div className="trip-main">
            <div className="trip-info-grid">
              {info.map((entry) => (
                <div className="trip-info-item" key={entry.label}>
                  <span>{entry.label}</span>
                  <strong>{entry.value}</strong>
                </div>
              ))}
            </div>

            <h2>Overview</h2>
            {(item.overview ?? [item.summary]).map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}

            {item.highlights && (
              <>
                <h2>Trip highlights</h2>
                <ul className="trip-highlights">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </>
            )}

            {item.itinerary && (
              <>
                <h2>Day-by-day itinerary</h2>
                <ol className="itinerary">
                  {item.itinerary.map((day, index) => (
                    <li className="itinerary-day" key={day.day}>
                      <span className="itinerary-num">{String(index + 1).padStart(2, "0")}</span>
                      <div className="itinerary-body">
                        <h3>{day.day}: {day.title}</h3>
                        <p>{day.description}</p>
                        {day.altitude && (
                          <span className="itinerary-alt"><Mountain size={12} /> {day.altitude}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {(item.inclusions || item.exclusions) && (
              <>
                <h2>What&apos;s included</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
                  {item.inclusions && (
                    <div className="sidebar-card">
                      <h3 style={{ color: "var(--blue-deep)" }}>Included</h3>
                      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                        {item.inclusions.map((line) => (
                          <li key={line} style={{ display: "flex", gap: 9, padding: "7px 0", color: "var(--charcoal)", fontSize: 11, lineHeight: 1.7 }}>
                            <Check size={14} style={{ flex: "0 0 auto", marginTop: 2, color: "#1f8a52" }} /> {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {item.exclusions && (
                    <div className="sidebar-card">
                      <h3 style={{ color: "#a4402f" }}>Not included</h3>
                      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                        {item.exclusions.map((line) => (
                          <li key={line} style={{ display: "flex", gap: 9, padding: "7px 0", color: "var(--charcoal)", fontSize: 11, lineHeight: 1.7 }}>
                            <X size={14} style={{ flex: "0 0 auto", marginTop: 2, color: "#c25a45" }} /> {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            )}

            {item.packing && (
              <>
                <h2>Suggested packing list</h2>
                <ul>
                  {item.packing.map((line) => <li key={line}>{line}</li>)}
                </ul>
              </>
            )}

            {item.routeMap && (
              <>
                <h2>Route map</h2>
                <div style={{ position: "relative", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 10, background: "#e6ecef" }}>
                  <Image src={item.routeMap} alt={`${item.title} route map`} fill sizes="(max-width: 900px) 100vw, 800px" style={{ objectFit: "contain" }} />
                </div>
              </>
            )}

            <div className="note-box">
              Itineraries, prices and availability are confirmed directly with our team at the time of
              booking. Mountain weather, permits and local conditions may require small adjustments.
            </div>
          </div>

          <aside className="trip-sidebar">
            <div className="price-box">
              <span className="price-box-label">From</span>
              <strong className={"price-box-price" + (item.price === null ? " is-request" : "")}>
                {formatPrice(item.price)}
              </strong>
              <span className="price-box-sub">per person · twin sharing</span>
              <div className="price-box-actions">
                <Link href="/plan-your-trip" className="gw-btn-light">Plan this trip <ArrowUpRight size={14} /></Link>
                <Link href="/contact" className="gw-btn-outline">Ask a question</Link>
              </div>
              <div className="price-box-meta">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Clock size={12} /> {item.days} days</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><MapPin size={12} /> {item.country}</span>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>Trip at a glance</h3>
              <ul className="sidebar-list">
                {info.slice(0, 5).map((entry) => (
                  <li key={entry.label}><span>{entry.label}</span><strong>{entry.value}</strong></li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Need help deciding?</h3>
              <p className="sidebar-help">Speak with a local specialist and we will tailor this trip around your dates and budget.</p>
              <Link href="/contact" className="gw-link">Talk to us <ArrowUpRight size={14} /></Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container" style={{ display: "grid", gap: 40, gridTemplateColumns: "minmax(0, 1fr)" }}>
          <div style={{ maxWidth: 760 }}>
            <span className="eyebrow">Enquire</span>
            <h2 style={{ margin: "12px 0 10px", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1.05 }}>
              Interested in the {item.title}?
            </h2>
            <p style={{ margin: 0, color: "var(--slate)", fontSize: 12, lineHeight: 1.9 }}>
              Send your preferred dates and group size and we will reply with availability, a detailed
              itinerary and a clear quotation.
            </p>
          </div>
          <InquiryForm heading="Request this trip" subject={item.title} intro="We usually reply within one working day." />
        </div>
      </section>

      {related.length > 0 && (
        <section className="gw-section gw-section--cream">
          <div className="page-container">
            <div className="gw-section-head">
              <div>
                <span className="eyebrow">You may also like</span>
                <h2>Similar <em>journeys.</em></h2>
              </div>
              <Link href="/packages" className="gw-link">All packages <ArrowUpRight size={15} /></Link>
            </div>
            <div className="package-grid">
              {related.map((entry) => <PackageCard key={entry.slug} item={entry} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
