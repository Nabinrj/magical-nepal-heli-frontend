import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, services } from "@/data/gw";

export const metadata = {
  title: "Our Services",
  description: "Trekking, mountaineering, hiking, wildlife and sightseeing services across Nepal and the Himalaya.",
};

const extras = [
  { title: "Flight booking", text: "Domestic and international flight reservations, including mountain flights.", href: "/flight" },
  { title: "Car rental", text: "Private vehicles, airport transfers and comfortable road transport.", href: "/car-rental" },
  { title: "B2B partnerships", text: "Agent rates, group handling and reliable ground support for partners.", href: "/b2b-partner" },
];

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Our services"
        title={<>Everything for a <em>great journey.</em></>}
        description="From high Himalayan treks to cultural tours and wildlife safaris, we arrange the details so you can focus on the experience."
        image={company.about.images[1]}
        imageAlt="Himalayan travel services"
        crumbs={[{ label: "Our services" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">What we arrange</span>
              <h2>Adventure, culture and <em>comfort.</em></h2>
            </div>
            <p>Each service is delivered by experienced guides and a team that knows Nepal intimately.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <div key={service.slug} className="service-card">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 720px) 100vw, 33vw" />
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-section gw-section--paper">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">More than treks</span>
              <h2>Support services for a <em>smooth trip.</em></h2>
            </div>
          </div>
          <div className="info-grid">
            {extras.map((item, index) => (
              <Link href={item.href} className="info-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="gw-link" style={{ marginTop: 14 }}>Learn more <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-cta">
        <div className="page-container gw-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Get started</span>
            <h2>Tell us what you need. <br /><em>We&apos;ll arrange it.</em></h2>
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
