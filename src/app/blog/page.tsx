import Image from "next/image";
import InnerHero from "@/components/inner-hero";
import { editorialImages, featuredArticles } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "News & Articles",
  description: "The latest helicopter travel stories, guides, cost information, and updates from Nepal Heli Services.",
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="NEWS & ARTICLES"
        title="Stories from above the ordinary."
        description="Explore published destination features, practical travel guides, cost explainers, and Himalayan aviation updates."
        image={editorialImages.mountainAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">THE GUIDE LIBRARY</span>
            <h2>Read widely.<br /><em>Plan with context.</em></h2>
            <p>Article dates and titles below reflect the public Nepal Heli Services article index checked during this update. Follow the source links to read the full articles on the main website.</p>
          </div>
          <div className="article-list">
            {featuredArticles.map((article) => (
              <a href={article.href} className="article-list-card" key={article.href} target="_blank" rel="noreferrer">
                <div className="article-list-image">
                  <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 700px) 35vw, 150px" />
                </div>
                <div className="article-list-copy">
                  <small>{article.category} · {article.published}</small>
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                  <span className="destination-card-link">Read article <ArrowUpRight size={13} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
