import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import PackageCard from "@/components/package-card";
import Testimonials from "@/components/testimonials";
import TripSearch from "@/components/trip-search";
import ActivityIcon from "@/components/activity-icon";
import {
  activities,
  blogPosts,
  company,
  companyStats,
  destinations,
  packages,
  services,
  whyChooseUs,
} from "@/data/gw";

export default function HomePage() {
  const featured = packages.filter((item) => item.featured).slice(0, 6);
  const topActivities = activities.slice(0, 8);

  return (
    <main id="main-content">
      <section className="gw-hero">
        <Image src={company.heroImage} alt="Himalayan landscape in Nepal" fill priority sizes="100vw" className="gw-hero-media" />
        <div className="gw-hero-overlay" />
        <div className="page-container gw-hero-inner">
          <div className="gw-hero-copy">
            <span className="gw-hero-badge"><MapPin size={13} /> Thamel, Kathmandu · {company.yearsOfExperience} years</span>
            <h1>Wonderful journeys through the <em>Himalaya.</em></h1>
            <p>
              Treks, tours, expeditions and helicopter flights across Nepal and beyond — crafted by
              local experts and guided every step of the way.
            </p>
            <div className="gw-hero-actions">
              <Link href="/packages" className="button button-blue">Explore packages <ArrowRight size={15} /></Link>
              <Link href="/plan-your-trip" className="gw-btn-outline">Plan your trip</Link>
            </div>
          </div>
          <div className="gw-hero-stats">
            {companyStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="page-container">
        <TripSearch />
      </div>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Holiday packages</span>
              <h2>Trips our travellers <em>love most.</em></h2>
            </div>
            <p>Handpicked journeys with transparent itineraries, local guides and flexible departures.</p>
            <Link href="/packages" className="gw-link">View all packages <ArrowUpRight size={15} /></Link>
          </div>
          <div className="package-grid">
            {featured.map((item) => <PackageCard key={item.slug} item={item} />)}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Why Galaxy World Travels</span>
              <h2>Travel with people who <em>know the trail.</em></h2>
            </div>
            <p>{company.about.headline}</p>
          </div>
          <div className="gw-stats">
            {companyStats.map((stat) => (
              <div className="gw-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Destinations</span>
              <h2>Where will you go <em>next?</em></h2>
            </div>
            <p>From Himalayan trails to island escapes, discover the regions we know best.</p>
            <Link href="/destinations" className="gw-link">All destinations <ArrowUpRight size={15} /></Link>
          </div>
          <div className="gw-dest-grid">
            {destinations.slice(0, 3).map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="gw-dest-card">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="gw-dest-card-body">
                  <span className="gw-dest-card-meta">{destination.packages > 0 ? `${destination.packages} packages` : "On request"}</span>
                  <h3>{destination.name}</h3>
                  <p>{destination.summary}</p>
                  <span className="gw-dest-card-link">Discover {destination.name} <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="gw-dest-grid" style={{ marginTop: 18 }}>
            {destinations.slice(3, 6).map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="gw-dest-card">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="gw-dest-card-body">
                  <span className="gw-dest-card-meta">{destination.packages > 0 ? `${destination.packages} packages` : "On request"}</span>
                  <h3>{destination.name}</h3>
                  <p>{destination.summary}</p>
                  <span className="gw-dest-card-link">Discover {destination.name} <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>Adventure, comfort and <em>everything between.</em></h2>
            </div>
            <Link href="/our-services" className="gw-link">Our services <ArrowUpRight size={15} /></Link>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link key={service.slug} href="/our-services" className="service-card">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--ink">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow eyebrow-light">The difference</span>
              <h2>Why travel <em>with us.</em></h2>
            </div>
            <p>Personal service, local knowledge and a genuine commitment to responsible travel.</p>
          </div>
          <div className="why-grid">
            {whyChooseUs.map((item, index) => (
              <div className="why-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Experiences</span>
              <h2>Find your kind of <em>adventure.</em></h2>
            </div>
            <Link href="/activities" className="gw-link">All activities <ArrowUpRight size={15} /></Link>
          </div>
          <div className="gw-activity-grid">
            {topActivities.map((activity) => (
              <Link key={activity.slug} href={`/activities/${activity.slug}`} className="gw-activity-card">
                <span className="gw-activity-icon"><ActivityIcon icon={activity.icon} /></span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Traveller stories</span>
              <h2>Kind words from the <em>trail.</em></h2>
            </div>
            <a href={company.reviews.tripadvisor} target="_blank" rel="noreferrer" className="gw-link">
              <Star size={13} fill="currentColor" /> Read reviews <ArrowUpRight size={15} />
            </a>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Journal</span>
              <h2>Stories &amp; travel <em>guides.</em></h2>
            </div>
            <Link href="/blog" className="gw-link">All articles <ArrowUpRight size={15} /></Link>
          </div>
          <div className="gw-article-grid">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="gw-article-card">
                <div className="gw-article-media">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 720px) 100vw, 33vw" />
                  <span className="gw-article-tag">{post.category}</span>
                </div>
                <div className="gw-article-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="gw-article-link">Read article <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-cta">
        <div className="page-container gw-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Let&apos;s begin</span>
            <h2>Tell us your dream trip. <br /><em>We&apos;ll handle the rest.</em></h2>
          </div>
          <div className="gw-cta-actions">
            <Link href="/plan-your-trip" className="gw-btn-light">Plan your trip <ArrowUpRight size={15} /></Link>
            <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="gw-btn-outline">WhatsApp us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
