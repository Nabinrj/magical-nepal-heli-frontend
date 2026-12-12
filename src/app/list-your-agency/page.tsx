import InnerHero from "@/components/inner-hero";
import { ArrowUpRight, Building2, FileText, Info } from "lucide-react";
import { editorialImages, platformFacts } from "@/data/platform";

export const metadata = {
  title: "List Your Agency",
  description: "Information for helicopter and travel companies interested in a Nepal Heli Services directory listing.",
};

export default function ListAgencyPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="FOR COMPANIES"
        title="Make your company easier to discover."
        description="The parent Nepal Heli Services website invites helicopter operators, travel agencies, and aviation-related companies to apply for a directory listing."
        image={editorialImages.helicopterOnMountain}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">DIRECTORY LISTINGS</span>
            <h2>Clear company information<br /><em>helps travellers compare.</em></h2>
            <p>The main website currently says a basic directory listing is free. Terms and application requirements can change; confirm them with Nepal Heli Services before submitting company details.</p>
          </div>
          <div className="listing-steps">
            <article className="listing-step"><span>01 / PREPARE</span><h2>Company details</h2><p>Prepare the correct business name, contact channels, location, and accurate service descriptions.</p></article>
            <article className="listing-step"><span>02 / SUBMIT</span><h2>Request a listing</h2><p>Contact the platform to ask for the current submission process and any required documentation.</p></article>
            <article className="listing-step"><span>03 / MAINTAIN</span><h2>Keep details current</h2><p>Review the information periodically and update changes directly with the directory team.</p></article>
          </div>
          <div className="company-actions">
            <a href={"mailto:" + platformFacts.email + "?subject=Company%20directory%20listing"} className="button button-dark">Email the directory team <ArrowUpRight size={15} /></a>
            <a href="https://nepalheliservices.com/list-your-agency" target="_blank" rel="noreferrer" className="dark-text-link"><FileText size={15} /> Read the published listing page</a>
          </div>
          <div className="note-box"><Info size={15} style={{ verticalAlign: "middle", marginRight: 8 }} />A directory listing is not an endorsement, accreditation, safety check, or verification by Nepal Heli Services.</div>
        </div>
      </section>
    </main>
  );
}
