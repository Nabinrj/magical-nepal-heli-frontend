import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { blogPosts, company } from "@/data/gw";

export const metadata = {
  title: "Blog",
  description: "Travel guides, tips and Himalayan stories from Galaxy World Travels Services.",
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Blog"
        title={<>Stories from <em>the trail.</em></>}
        description="Practical guides, destination inspiration and honest advice for travelling in Nepal and the Himalaya."
        image={blogPosts[0].image}
        imageAlt="Himalayan travel"
        crumbs={[{ label: "Blog" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="gw-section-head">
            <div>
              <span className="eyebrow">Latest articles</span>
              <h2>Read, plan, <em>go.</em></h2>
            </div>
            <p>New guides and stories from our team in Kathmandu.</p>
          </div>

          <div className="gw-article-grid">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="gw-article-card">
                <div className="gw-article-media">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 720px) 100vw, 33vw" />
                  <span className="gw-article-tag">{post.category}</span>
                </div>
                <div className="gw-article-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="gw-article-link">Read article <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gw-cta">
        <div className="page-container gw-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Inspired?</span>
            <h2>Turn reading into <em>travelling.</em></h2>
          </div>
          <div className="gw-cta-actions">
            <Link href="/packages" className="gw-btn-light">Browse packages <ArrowUpRight size={15} /></Link>
            <Link href="/contact" className="gw-btn-outline">Talk to us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
