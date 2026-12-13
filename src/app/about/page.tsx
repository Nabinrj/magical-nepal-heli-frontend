import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, companyStats, whyChooseUs } from "@/data/gw";

export const metadata = {
  title: "About Us",
  description:
    "Galaxy World Travels Services is a Kathmandu-based travel company with 26 years of experience crafting treks, tours, expeditions and Himalayan adventures.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About us"
        title={<>Dream, explore and <em>discover.</em></>}
        description={company.about.headline}
        image={company.about.images[0]}
        imageAlt="Galaxy World Travels Services team and travellers"
        crumbs={[{ label: "About us" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container about-grid">
          <div className="about-visual" style={{ overflow: "hidden", borderRadius: 10 }}>
            <Image src={company.about.images[1]} alt="Himalayan journey with Galaxy World Travels" fill sizes="(max-width: 820px) 100vw, 40vw" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">Who we are</span>
            <h2>A leading travel company <em>in Nepal.</em></h2>
            {company.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <Link href="/our-services" className="dark-text-link" style={{ marginTop: 8 }}>
              Explore our services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">What guides us</span>
              <h2>Travel that is <em>personal and responsible.</em></h2>
            </div>
            <p>Our values shape every itinerary, from the first email to the final descent.</p>
          </div>
          <div className="info-grid">
            {company.about.values.map((value, index) => (
              <div className="info-card" key={value.title}>
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--ink">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow eyebrow-light">By the numbers</span>
              <h2>{company.yearsOfExperience} years of <em>Himalayan journeys.</em></h2>
            </div>
            <p>Experience you can rely on, with the personal touch of a local team.</p>
          </div>
          <div className="why-grid">
            {companyStats.map((stat) => (
              <div className="why-card" key={stat.label}>
                <span>{stat.value}</span>
                <h3>{stat.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Why choose us</span>
              <h2>Details handled. <em>Memories made.</em></h2>
            </div>
          </div>
          <div className="info-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
            {whyChooseUs.map((item) => (
              <div className="info-card" key={item.title} style={{ display: "flex", gap: 14 }}>
                <Check size={18} style={{ flex: "0 0 auto", color: "var(--blue)", marginTop: 3 }} />
                <div>
                  <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-cta">
        <div className="page-container gw-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Say hello</span>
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
