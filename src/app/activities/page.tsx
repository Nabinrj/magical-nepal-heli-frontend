import Link from "next/link";
import PageHero from "@/components/page-hero";
import ActivityIcon from "@/components/activity-icon";
import { activities, company } from "@/data/gw";

export const metadata = {
  title: "Activities",
  description: "Trekking, climbing, culture, safari, wellness, helicopter tours and more across the Himalaya.",
};

export default function ActivitiesPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Activities"
        title={<>However you <em>travel.</em></>}
        description="Trekking, climbing, culture, wildlife, wellness and adventure — choose how you want to experience the Himalaya."
        image={company.about.images[0]}
        imageAlt="Travellers in the Himalaya"
        crumbs={[{ label: "Activities" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Ways to travel</span>
              <h2>Find your kind of <em>journey.</em></h2>
            </div>
            <p>Select an activity to see the trips and experiences we offer across Nepal and beyond.</p>
          </div>
          <div className="gw-activity-grid">
            {activities.map((activity) => (
              <Link key={activity.slug} href={`/activities/${activity.slug}`} className="gw-activity-card">
                <span className="gw-activity-icon"><ActivityIcon icon={activity.icon} /></span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
