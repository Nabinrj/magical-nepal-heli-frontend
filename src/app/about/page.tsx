import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, whyChooseUs } from "@/data/gw";

export const metadata = {
  title: "About Galaxy World Travels Services",
  description: "Learn about Galaxy World Travels Services, a Kathmandu-based travel company, and how to review trip arrangements before booking.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About Galaxy World"
        title={<>A Kathmandu base for <em>the journey ahead.</em></>}
        description={company.about.headline}
        image={company.about.images[0]}
        imageAlt="Galaxy World Travels Services travel imagery"
        crumbs={[{ label: "About us" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container about-grid">
          <div className="about-visual about-visual-premium">
            <Image src={company.about.images[1]} alt="A view from a Himalayan journey" fill sizes="(max-width: 820px) 100vw, 40vw" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">Who we are</span>
            <h2>Travel starts with <em>good questions.</em></h2>
            {company.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            <div className="about-contact-line">
              <span>Based in</span>
              <strong>{company.address}</strong>
            </div>
            <Link href="/our-services" className="dark-text-link" style={{ marginTop: 24 }}>
              Explore our services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">How we approach a trip</span>
              <h2>Personal plans. <em>Clear details.</em></h2>
            </div>
            <p>
              A good proposal should give you enough information to compare options
              and decide without pressure.
            </p>
          </div>
          <div className="info-grid about-values-grid">
            {company.about.values.map((value, index) => (
              <article className="info-card" key={value.title}>
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="planning-standard">
        <div className="page-container planning-standard-layout">
          <div className="planning-standard-intro">
            <span className="eyebrow">What to check</span>
            <h2>Details before <em>decisions.</em></h2>
            <p>
              Use these points when you compare a package or prepare to confirm
              an arrangement. Ask for the answers that apply to your own trip.
            </p>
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
        <div className="page-container about-note-row">
          <Check size={18} />
          <p>
            Package information is a starting point. Routes, suppliers, permits,
            accommodation, prices and availability should be confirmed in the
            current written proposal for your dates.
          </p>
        </div>
      </section>

      <section className="gw-cta">
        <div className="page-container gw-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Start with a conversation</span>
            <h2>Your next journey <em>starts here.</em></h2>
          </div>
          <div className="gw-cta-actions">
            <Link href="/plan-your-trip" className="gw-btn-light">Plan your trip <ArrowUpRight size={15} /></Link>
            <Link href="/contact" className="gw-btn-outline">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
