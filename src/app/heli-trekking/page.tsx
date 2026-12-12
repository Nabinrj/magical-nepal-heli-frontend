import InnerHero from "@/components/inner-hero";
import { ArrowUpRight, MountainSnow } from "lucide-react";
import { editorialImages } from "@/data/platform";

export const metadata = {
  title: "Heli Trekking in Nepal",
  description: "Explore heli-trekking and trek-and-fly information for Nepal.",
};

export default function HeliTrekkingPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="HELI TREKKING"
        title="The trek up. The flight down."
        description="Explore the idea of combining mountain trekking with helicopter-supported travel, with practical information about routes, logistics, and planning."
        image={editorialImages.helicopterFlight}
      />
      <section className="section-pad interior-section">
        <div className="page-container about-grid">
          <div className="interior-intro">
            <span className="eyebrow">TREK & FLY</span>
            <h2>More ways to experience<br /><em>the mountain landscape.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              Nepal Heli Services publishes information about heli-trekking concepts,
              helicopter-supported itineraries, and the logistics that support treks
              in remote mountain regions.
            </p>
            <p>
              The public guide library includes subjects such as helicopter returns
              from Everest Base Camp, short treks with helicopter returns, and the
              role of helicopters in trek logistics.
            </p>
            <p>
              This is editorial information, not a trek package or transport offer.
              Ask the relevant trekking company and licensed aviation operator to
              confirm routes, permits, availability, passenger conditions, and costs.
            </p>
            <a href="https://nepalheliservices.com/heli-trekking" target="_blank" rel="noreferrer" className="dark-text-link">
              Read the heli-trekking library <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="page-container note-box"><MountainSnow size={16} style={{ verticalAlign: "middle", marginRight: 8 }} />Flight and trekking arrangements are made separately with the relevant companies.</div>
      </section>
    </main>
  );
}
