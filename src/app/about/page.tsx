import InnerPageHero from "@/components/inner-page-hero";
import { ArrowUpRight, Compass, MountainSnow, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Our Approach",
  description: "Learn about the principles behind planning a considered Himalayan helicopter experience.",
};

const principles = [
  {
    icon: Compass,
    title: "Clarity before commitment",
    text: "Understand the proposed route, timing, inclusions, conditions, and limitations before making a decision.",
  },
  {
    icon: MountainSnow,
    title: "Respect for the landscape",
    text: "Himalayan environments are extraordinary and sensitive. Travel decisions should be informed by current operating guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Verified information",
    text: "Aircraft, crew, operating credentials, and flight arrangements should be confirmed directly with the responsible operator.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="OUR APPROACH"
        title="A better journey begins with better questions."
        description="Explore the principles that should guide every conversation about a Himalayan helicopter experience."
        image="https://images.unsplash.com/photo-1548588627-f978862b85e1?auto=format&fit=crop&w=2200&q=88"
        imageAlt="Himalayan mountain landscape near Ghandruk, Nepal"
      />
      <section className="section-pad interior-content-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">A THOUGHTFUL START</span>
            <h2>Mountain travel deserves <em>careful planning.</em></h2>
            <p>
              The purpose of this page is to explain the standards of information and
              communication the website should represent. The company profile, history,
              operational role, credentials, and approved brand story must be provided
              by Nepal Heli Services before this page is published as a factual company biography.
            </p>
          </div>
          <div className="principle-grid">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="principle-card" key={item.title}>
                  <span className="principle-index">0{index + 1}</span>
                  <Icon size={25} strokeWidth={1.4} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
          <div className="interior-cta">
            <div><span className="eyebrow">HAVE A QUESTION?</span><h2>Start with a conversation.</h2></div>
            <Link href="/contact" className="button button-dark">Make an enquiry <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
