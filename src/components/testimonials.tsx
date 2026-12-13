import { ArrowUpRight, ExternalLink } from "lucide-react";
import { company } from "@/data/gw";

export default function Testimonials() {
  return (
    <div className="external-review-panel">
      <div className="external-review-copy">
        <span className="eyebrow">Feedback hosted elsewhere</span>
        <h3>Read traveller comments at the original source.</h3>
        <p>
          Reviews should be read on the platform where they were posted. We do not
          reproduce quotes, star ratings or review totals here.
        </p>
      </div>
      <div className="external-review-actions">
        <a href={company.reviews.google} target="_blank" rel="noreferrer">
          Google business profile <ExternalLink size={14} />
        </a>
        <a href={company.reviews.tripadvisor} target="_blank" rel="noreferrer">
          Tripadvisor profile <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
