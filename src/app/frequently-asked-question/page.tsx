import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, faqs } from "@/data/gw";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about visas, packing, guides, safety, insurance, dietary needs and booking with Galaxy World Travels Services.",
};

export default function FrequentlyAskedQuestionPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="FAQ"
        title={<>Good questions, <em>clear answers.</em></>}
        description="Everything you need to know before you travel with us. Can't find your answer? Just ask."
        image={company.about.images[1]}
        imageAlt="Himalayan trekking"
        crumbs={[{ label: "FAQ" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>

          <div className="gw-cta" style={{ marginTop: 44, borderRadius: 12 }}>
            <div className="page-container gw-cta-inner">
              <div>
                <span className="eyebrow eyebrow-light">Still curious?</span>
                <h2>Ask us <em>anything.</em></h2>
              </div>
              <div className="gw-cta-actions">
                <Link href="/contact" className="gw-btn-light">Contact us <ArrowUpRight size={15} /></Link>
                <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="gw-btn-outline">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
