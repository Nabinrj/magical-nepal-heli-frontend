import InnerPageHero from "@/components/inner-page-hero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "General questions to help prepare an enquiry about a helicopter experience in Nepal.",
};

const questions = [
  {
    question: "Are the destinations shown on this website currently available by helicopter?",
    answer: "The destination pages are editorial examples, not a live availability list. Contact the company to confirm which services, routes, and dates can currently be arranged.",
  },
  {
    question: "Where can I find the price of a helicopter experience?",
    answer: "Prices have not been added to this frontend because current package rates and inclusions need to be supplied and approved by the company. Request a current quotation for the exact service and group details.",
  },
  {
    question: "Can I choose my flight date?",
    answer: "A preferred date can be included in an enquiry, but it is not a confirmed reservation. Availability and operating conditions must be checked by the responsible operator.",
  },
  {
    question: "Which aircraft will be used?",
    answer: "The aircraft shown in the 3D scene is illustrative. The actual aircraft type, configuration, and passenger arrangements must be confirmed by the operating company for the proposed flight.",
  },
  {
    question: "Do weather and operating conditions affect a flight?",
    answer: "Helicopter operations in mountainous environments are affected by weather and operational considerations. Follow the responsible operator's current guidance and confirmation.",
  },
  {
    question: "Does submitting the form make a booking?",
    answer: "No. This frontend preview does not transmit form data or create bookings. A secure enquiry service and clear booking terms must be integrated before launch.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="TRAVEL INFORMATION"
        title="Good information makes planning clearer."
        description="Find answers to common questions before discussing a possible Himalayan helicopter experience."
        image="https://images.unsplash.com/photo-1603787663416-88d33de66699?auto=format&fit=crop&w=2200&q=88"
        imageAlt="Snow-covered Himalayan peaks"
      />
      <section className="section-pad interior-content-section">
        <div className="page-container faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">QUESTIONS & ANSWERS</span>
            <h2>What you should <em>know first.</em></h2>
            <p>Operational details can change. Always rely on current information confirmed by the responsible operator.</p>
            <Link href="/contact" className="text-link text-link-dark">Ask a specific question <ArrowUpRight size={16} /></Link>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary><span className="faq-index">0{index + 1}</span><span>{item.question}</span><span className="faq-toggle">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
