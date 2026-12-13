import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import InnerHero from "@/components/inner-hero";
import { editorialImages, featuredArticles } from "@/data/platform";

export const metadata = {
  title: "Stories & Travel Guides",
  description:
    "Read destination features, news and practical travel articles about helicopter journeys in Nepal.",
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="STORIES & ARTICLES"
        title="Perspectives from the Himalayan sky."
        description="Browse the latest articles and practical reading from the Nepal Heli Services guide library."
        image={editorialImages.mountainAerial}
      />

      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">THE GUIDE LIBRARY</span>
            <h2>Read deeper.<br /><em>Ask better questions.</em></h2>
            <p>
              Article cards link to their original publication pages. Dates and summaries
              are shown as recorded in the platform&apos;s editorial data.
            </p>
          </div>

          <div className="article-grid nhs-story-grid">
            {featuredArticles.map((article) => (
              <a
                className="article-card"
                key={article.href}
                href={article.href}
                target="_blank"
                rel="noreferrer"
              >
                <div className="article-image">
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                  />
                  <span className="article-category">{article.category}</span>
                </div>
                <div className="article-meta"><span>{article.published}</span><span>{article.readTime}</span></div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="article-link">Read original article <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
