import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Travel FAQs",
  description: "Answers to common questions about comparing Nepal tours, trekking packages, quotations, and travel arrangements.",
};

const questions = [
  {
    q: "How do I choose the right trip?",
    a: "Start with the places and experiences you value, the time you have, your preferred pace, and the activity level you are comfortable with. Compare the itinerary and practical details, not just the headline or photograph.",
  },
  {
    q: "Are the prices on the website final?",
    a: "Prices can change with dates, group size, accommodation, transport, permits, and supplier costs. Request a current written quotation that clearly states the total, currency, validity period, and what is included or excluded.",
  },
  {
    q: "What should a complete package quotation include?",
    a: "Ask for the day-by-day itinerary, accommodation standard, meals, transfers, guide services, entry fees or permits where applicable, optional activities, exclusions, payment schedule, and cancellation or refund conditions.",
  },
  {
    q: "Can an itinerary be adjusted?",
    a: "Ask the travel team whether the route, pace, accommodation, or activities can be adjusted for your dates and group. Any agreed changes should appear in the revised written itinerary and quotation.",
  },
  {
    q: "When is my trip confirmed?",
    a: "Do not treat an enquiry or informal estimate as a booking. A trip is only confirmed when the responsible company provides written confirmation, the agreed itinerary and terms, and clear instructions for any required payment.",
  },
  {
    q: "What should I check before paying?",
    a: "Verify the legal business name and contact channel independently. Confirm the payment beneficiary matches the written documents, understand the cancellation terms, and keep receipts and booking correspondence.",
  },
  {
    q: "Do I need travel insurance?",
    a: "Check insurance requirements and coverage for the actual activities and destinations in your itinerary. Trekking, altitude, medical evacuation, and trip interruption may require specific cover. Confirm directly with your insurer.",
  },
  {
    q: "Where can I get current travel and entry requirements?",
    a: "Entry rules, permits, seasonal access, and local requirements can change. Confirm them with the relevant official authorities and the responsible travel provider for your dates.",
  },
];

export default function FaqPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="The important details, answered clearly."
        description="Understand what to compare, what to ask for in writing, and what to check before making a travel decision."
        image={editorialImages.kathmandu}
      />
      <section className="section-pad interior-section">
        <div className="page-container faq-layout">
          <div className="interior-intro">
            <span className="eyebrow">QUESTIONS & ANSWERS</span>
            <h2>Make an informed<br /><em>travel decision.</em></h2>
            <p>These are general planning answers. Specific prices, services, availability, payment terms, and policies must be confirmed in the current written documents for your trip.</p>
            <Link href="/guides" className="dark-text-link">Read the travel planning checklist <ArrowUpRight size={15} /></Link>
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
