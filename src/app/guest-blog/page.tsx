import InnerHero from "@/components/inner-hero";
import { ArrowUpRight, FileText } from "lucide-react";
import { editorialImages, platformFacts } from "@/data/platform";

export const metadata = {
  title: "Guest Publishing",
  description: "Information about editorial contributions to Nepal Heli Services.",
};

export default function GuestBlogPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="CONTRIBUTE"
        title="Share useful knowledge with Himalayan travellers."
        description="The public platform invites original contributions from helicopter agencies, operators, and travel professionals."
        image={editorialImages.mountainAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container company-grid">
          <div className="interior-intro">
            <span className="eyebrow">EDITORIAL CONTRIBUTIONS</span>
            <h2>Useful stories.<br /><em>Clear attribution.</em></h2>
          </div>
          <div className="company-card">
            <FileText size={28} color="#1769e8" strokeWidth={1.5} />
            <h2>Contribute an original article.</h2>
            <p>
              The parent website describes guest publishing as a separate commercial
              service with its own requirements and fees. Ask the editorial team for
              current guidelines, disclosure rules, pricing, and publication terms.
            </p>
            <p>Submissions should be original, factual, relevant to Himalayan aviation or travel, and properly sourced.</p>
            <a className="button button-dark" href={"mailto:" + platformFacts.email + "?subject=Guest%20article%20enquiry"}>
              Contact the editorial team <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
