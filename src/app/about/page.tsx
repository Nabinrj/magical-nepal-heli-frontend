import Link from "next/link";
import { ArrowUpRight, BookOpen, Building2, Compass, ShieldCheck } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";

export const metadata = {
  title: "About the Platform",
  description:
    "Learn how Nepal Heli Services helps visitors research destinations, understand helicopter travel and find company information.",
};

const principles = [
  {
    icon: BookOpen,
    title: "Information before promotion",
    text: "We organise destination coverage and practical background so visitors can understand the questions to ask.",
  },
  {
    icon: Compass,
    title: "Explore with context",
    text: "Regional guides provide a starting point for learning about Nepal's mountain landscapes and travel considerations.",
  },
  {
    icon: Building2,
    title: "Neutral company discovery",
    text: "Directory entries help visitors find company information. Listings are not rankings, endorsements or accreditation.",
  },
  {
    icon: ShieldCheck,
    title: "Verify directly",
    text: "Current licences, insurance, routes, landing permissions, pricing and availability must be confirmed with the relevant operator.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="ABOUT THE PLATFORM"
        title="A clearer starting point for Himalayan aviation research."
        description="Nepal Heli Services brings destination information, practical guides and company discovery together in one place."
        image={editorialImages.mountainAerial}
      />

      <section className="section-pad interior-section">
        <div className="page-container nhs-about-intro">
          <div className="interior-intro">
            <span className="eyebrow">WHAT WE ARE</span>
            <h2>Independent information.<br /><em>Informed decisions.</em></h2>
          </div>
          <div className="nhs-about-copy">
            <p>
              Nepal Heli Services is an information and discovery platform focused on
              helicopter travel in Nepal. It helps visitors research destinations,
              understand practical considerations and find company information.
            </p>
            <p>
              The platform is not a helicopter operator, does not operate aircraft,
              and does not confirm flights or bookings. A listing is informational and
              should never be read as a recommendation, safety verification or certification.
            </p>
            <Link href="/companies" className="button button-dark">
              Explore company information <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad nhs-principles-section">
        <div className="page-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HOW TO USE THE PLATFORM</p>
              <h2>Research. Compare.<br /><em>Confirm directly.</em></h2>
            </div>
            <p className="section-heading-aside">
              Use the information here to prepare better questions. Confirm operational
              and commercial details with the responsible company before making arrangements.
            </p>
          </div>
          <div className="nhs-principles-grid">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="nhs-principle-card" key={item.title}>
                  <span className="nhs-principle-number">0{index + 1}</span>
                  <Icon size={24} strokeWidth={1.4} />
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
