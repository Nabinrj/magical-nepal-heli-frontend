import Image from "next/image";
import Link from "next/link";
import InnerHero from "@/components/inner-hero";
import { editorialImages, featuredArticles } from "@/data/platform";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Travel Journal",
  description: "Travel ideas, destination features, and trekking inspiration from Galaxy World Travels Services.",
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="TRAVEL JOURNAL"
        title="A little inspiration for the road ahead."
        description="Explore destination ideas, trekking features, and stories that can help you shape a Nepal journey around the experiences you value."
        image={editorialImages.annapurnaAerial}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">FROM THE JOURNAL ARCHIVE</span>
            <h2>Read widely.<br /><em>Explore thoughtfully.</em></h2>
            <p>These article titles and publication dates are carried over from the existing Galaxy World travel content. Older articles should be reviewed for current prices, access conditions, permits, and seasonal information before being relied on for trip planning.</p>
          </div>
          <div className="article-list">
            {featuredArticles.map((article) => (
              <article className="article-list-card" key={article.title}>
                <div className="article-list-image">
                  <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 700px) 35vw, 150px" />
                </div>
                <div className="article-list-copy">
                  <small>{article.category} · {article.published}</small>
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                  <a href={article.href} target="_blank" rel="noreferrer" className="destination-card-link">Read the original article <ArrowUpRight size={13} /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="content-disclaimer">The journal preview does not reproduce full articles. Article dates are shown as recorded in the existing content source and have not been refreshed.</p>
        </div>
      </section>
    </main>
  );
}
