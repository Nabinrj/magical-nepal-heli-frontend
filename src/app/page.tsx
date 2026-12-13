import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import PackageCard from "@/components/package-card";
import Testimonials from "@/components/testimonials";
import TripSearch from "@/components/trip-search";
import ActivityIcon from "@/components/activity-icon";
import {
  activities,
  blogPosts,
  company,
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
        <Image
          src={company.heroImage}
          alt="Himalayan mountain landscape in Nepal"
          fill
          priority
          sizes="100vw"
          className="gw-hero-media"
        />
        <div className="gw-hero-overlay" aria-hidden="true" />
        <div className="page-container gw-hero-inner">
          <div className="gw-hero-copy">
            <span className="gw-hero-badge"><MapPin size={13} /> THAMEL, KATHMANDU · NEPAL</span>
            <p className="gw-hero-overline">GALAXY WORLD TRAVELS SERVICES</p>
            <h1>Nepal, at your own <em>pace.</em></h1>
            <p>
              From cultural visits and wildlife stays to multi-day Himalayan treks,
              explore trip ideas and start a plan around your dates, interests and comfort.
            </p>
            <div className="gw-hero-actions">
              <Link href="/packages" className="button button-blue">
                Explore journeys <ArrowRight size={15} />
              </Link>
              <Link href="/plan-your-trip" className="gw-btn-outline">
                Plan a trip
              </Link>
            </div>
          </div>
          <div className="gw-hero-bottom">
            <span>DESTINATIONS / TREKKING / CULTURE / NATURE</span>
            <span>27°42&apos; N · KATHMANDU VALLEY</span>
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
              <span className="eyebrow">Explore the collection</span>
              <h2>Journeys worth <em>looking into.</em></h2>
            </div>
            <p>
              Compare the destination, duration and trip outline. Ask for the current
              itinerary and quotation before making a decision.
            </p>
            <Link href="/packages" className="gw-link">All packages <ArrowUpRight size={15} /></Link>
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
              <span className="eyebrow">Places to begin</span>
              <h2>Choose a <em>region.</em></h2>
            </div>
            <p>
              Start with the kind of landscape or culture you want to experience.
              Final route and access details depend on your dates.
            </p>
            <Link href="/destinations" className="gw-link">All destinations <ArrowUpRight size={15} /></Link>
          </div>
          <div className="gw-dest-grid">
            {destinations.slice(0, 3).map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="gw-dest-card">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="gw-dest-card-body">
                  <span className="gw-dest-card-meta">
                    {destination.packages > 0 ? `${destination.packages} listed packages` : "Tailor-made enquiries"}
                  </span>
                  <h3>{destination.name}</h3>
                  <p>{destination.summary}</p>
                  <span className="gw-dest-card-link">Explore the destination <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="gw-dest-grid gw-dest-grid-secondary">
            {destinations.slice(3, 6).map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="gw-dest-card">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="gw-dest-card-body">
                  <span className="gw-dest-card-meta">
                    {destination.packages > 0 ? `${destination.packages} listed packages` : "Tailor-made enquiries"}
                  </span>
                  <h3>{destination.name}</h3>
                  <p>{destination.summary}</p>
                  <span className="gw-dest-card-link">Explore the destination <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="planning-standard">
        <div className="page-container planning-standard-layout">
          <div className="planning-standard-intro">
            <span className="eyebrow">Before you confirm</span>
            <h2>Good planning is <em>specific.</em></h2>
            <p>
              A polished website is not enough. A useful travel decision comes from
              knowing exactly what is being proposed and what the quotation covers.
            </p>
            <Link href="/guides" className="gw-link">Read the planning guide <ArrowUpRight size={15} /></Link>
          </div>
          <div className="planning-standard-list">
            {whyChooseUs.map((item, index) => (
              <article className="planning-standard-item" key={item.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Ways to travel</span>
              <h2>Find an experience that <em>fits.</em></h2>
            </div>
            <p>
              Browse different activities and use them as a starting point for a
              conversation about your itinerary.
            </p>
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

      <section className="gw-section gw-section--paper home-about-section">
        <div className="page-container home-about-grid">
          <div className="home-about-image">
            <Image src={company.about.images[0]} alt="Galaxy World travel team and Himalayan journey" fill sizes="(max-width: 820px) 100vw, 48vw" />
          </div>
          <div className="home-about-copy">
            <span className="eyebrow">A Kathmandu starting point</span>
            <h2>Local context. <em>Clear arrangements.</em></h2>
            <p>{company.about.headline}</p>
            <p>{company.about.paragraphs[0]}</p>
            <Link href="/about" className="gw-link">About Galaxy World <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper review-source-section">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Independent feedback</span>
              <h2>Read traveller feedback <em>at its source.</em></h2>
            </div>
            <p>
              Reviews belong to the platform where they were posted. Open the original
              profiles to see the full context and latest feedback.
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Field notes</span>
              <h2>Ideas for the <em>journey.</em></h2>
            </div>
            <p>
              Destination notes and practical travel articles from the existing
              Galaxy World journal.
            </p>
            <Link href="/blog" className="gw-link">All articles <ArrowUpRight size={15} /></Link>
          </div>
          <div className="gw-article-grid">
            {blogPosts.slice(0, 3).map((post) => (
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
            <span className="eyebrow eyebrow-light">Start with a conversation</span>
            <h2>Tell us what matters <em>to you.</em></h2>
          </div>
          <div className="gw-cta-actions">
            <Link href="/plan-your-trip" className="gw-btn-light">Plan a trip <ArrowUpRight size={15} /></Link>
            <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="gw-btn-outline">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
