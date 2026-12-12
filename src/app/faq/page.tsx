import InnerHero from "@/components/inner-hero";
import { editorialImages, platformFacts } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "Frequently asked questions about Nepal Heli Services as an independent information and discovery platform.",
};

const questions = [
  {
    q: "What is Nepal Heli Services?",
    a: "It is an independent information and discovery platform covering helicopter tours, flights, destinations, travel news, practical guides, and a directory of helicopter and travel agencies.",
  },
  {
    q: "Is Nepal Heli Services a helicopter operator?",
    a: "No. The public website states that Nepal Heli Services does not operate aircraft, employ pilots, or own helicopters.",
  },
  {
    q: "Can I book a helicopter tour through this website?",
    a: "No. This platform provides information and a directory. Bookings, pricing, permits, and flight arrangements are handled directly by separate listed agencies and operators.",
  },
  {
    q: "Are listed agencies verified or endorsed?",
    a: "The public FAQ states that the directory is neutral and informational. Nepal Heli Services does not run an independent verification, accreditation, or trust programme. Readers should confirm licences, insurance, safety records, and services directly with each company.",
  },
  {
    q: "Can a company list its business?",
    a: "The public website invites helicopter operators, travel agencies, and aviation-related companies to apply for a directory listing. Check the current listing terms directly with Nepal Heli Services.",
  },
  {
    q: "Is a basic company listing free?",
    a: "The parent website currently says a basic directory listing is free and guest publishing is a separate commercial service. Confirm the current terms before relying on them.",
  },
];

export default function FaqPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="The important details, clearly explained."
        description="Understand what the platform does, how the directory works, and where to go for actual flight arrangements."
        image={editorialImages.hero}
      />
      <section className="section-pad interior-section">
        <div className="page-container faq-layout">
          <div className="interior-intro">
            <span className="eyebrow">QUESTIONS & ANSWERS</span>
            <h2>Know what the platform does.</h2>
            <p>These answers summarize the publicly stated information on the main Nepal Heli Services website. Check the source for the latest terms.</p>
            <a href={platformFacts.faqUrl} target="_blank" rel="noreferrer" className="dark-text-link">Open the published FAQ <ArrowUpRight size={14} /></a>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.q}>
                <summary><span>0{index + 1}</span>{item.q}<span>+</span></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
