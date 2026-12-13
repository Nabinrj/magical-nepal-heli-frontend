import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner-hero";
import { editorialImages, travelPackages } from "@/data/platform";
import { ArrowUpRight, CalendarDays } from "lucide-react";

type Props = { searchParams?: Promise<{ type?: string }> };

export const metadata = {
  title: "Nepal Tour & Trekking Packages",
  description: "Explore Nepal tour packages and trekking journeys from Galaxy World Travels Services.",
};

export default async function PackagesPage({ searchParams }: Props) {
  const params = searchParams ? await searchParams : {};
  const type = params.type;
  const filtered = type === "tour"
    ? travelPackages.filter((item) => item.category === "Tour")
    : type === "trek"
      ? travelPackages.filter((item) => item.category === "Trekking")
      : travelPackages;

  return (
    <main id="main-content">
      <InnerHero
        eyebrow="TOURS & TREKKING"
        title="Find a journey that feels like yours."
        description="Explore a selection of Nepal tours and trekking journeys. Compare the trip length and destination, then request the current itinerary, inclusions, and quotation."
        image={editorialImages.pokhara}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">THE JOURNEY COLLECTION</span>
            <h2>Choose your pace.<br /><em>Explore your Nepal.</em></h2>
            <p>Package summaries are an introduction, not a substitute for the final itinerary. Exact routes, dates, inclusions, exclusions, and prices must be confirmed in the current written quotation.</p>
          </div>
          <div className="package-filter-row" aria-label="Filter packages">
            <Link className={"package-filter" + (!type ? " is-active" : "")} href="/packages">All journeys</Link>
            <Link className={"package-filter" + (type === "tour" ? " is-active" : "")} href="/packages?type=tour">Nepal tours</Link>
            <Link className={"package-filter" + (type === "trek" ? " is-active" : "")} href="/packages?type=trek">Trekking</Link>
          </div>
          <div className="package-grid">
            {filtered.map((item) => (
              <article className="package-card" key={item.slug}>
                <Link href={"/packages/" + item.slug} className="package-card-image" aria-label={"View " + item.title}>
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="package-category">{item.category}</span>
                </Link>
                <div className="package-card-body">
                  <div className="package-meta">
                    <span><CalendarDays size={14} /> {item.duration}</span>
                    {item.grade && <span>{item.grade}</span>}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="package-card-bottom">
                    <span>{item.destination}</span>
                    <Link href={"/packages/" + item.slug} aria-label={"Explore " + item.title}><ArrowUpRight size={18} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="note-box">Prices are not shown here because quotations can change with travel dates, group size, accommodation choices, transport, permits, and other arrangements. Ask for a current written quote before making a decision.</div>
        </div>
      </section>
    </main>
  );
}
