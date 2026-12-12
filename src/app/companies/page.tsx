import InnerHero from "@/components/inner-hero";
import { editorialImages, platformFacts } from "@/data/platform";
import { ArrowUpRight, Building2, Info } from "lucide-react";

export const metadata = {
  title: "Companies & Operators",
  description: "Explore the independent helicopter and travel company directory for Nepal.",
};

export default function CompaniesPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="COMPANIES & OPERATORS"
        title="Find the right people to ask."
        description="Explore company information and make direct enquiries with listed businesses. Nepal Heli Services is an information and discovery platform, not an operator or booking agent."
        image={editorialImages.helicopterOnMountain}
      />
      <section className="section-pad interior-section">
        <div className="page-container company-grid">
          <div className="interior-intro">
            <span className="eyebrow">INDEPENDENT DIRECTORY</span>
            <h2>Explore the directory.<br /><em>Verify before you decide.</em></h2>
          </div>
          <div className="company-card">
            <Building2 size={29} color="#1769e8" strokeWidth={1.4} />
            <h2>Companies are listed for information.</h2>
            <p>
              The directory on the main Nepal Heli Services website presents company
              information, contact details, and the services or destinations described
              by each listing. Listings are not ranked, scored, accredited, or endorsed.
            </p>
            <p>
              The platform states that it does not independently verify listed agencies.
              Before making arrangements, contact the company and check its current
              licences, insurance, operating permissions, services, and terms.
            </p>
            <a className="button button-dark" href={platformFacts.directoryUrl} target="_blank" rel="noreferrer">
              Open the company directory <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="page-container">
          <div className="note-box"><Info size={16} style={{ verticalAlign: "middle", marginRight: 8 }} />Directory listings reflect information supplied by companies. They should not be interpreted as a safety certification or recommendation.</div>
        </div>
      </section>
    </main>
  );
}
