import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import PageHero from "@/components/page-hero";
import { blogPosts, company, getBlogPost } from "@/data/gw";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  return {
    title: post ? post.title : "Article",
    description: post?.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const more = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main id="main-content">
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        image={post.image}
        imageAlt={post.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container article-layout">
          <article>
            <div className="gw-article-meta" style={{ marginTop: 0, marginBottom: 24 }}>
              <span>{post.author}</span>
              <span>{post.date}</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Clock size={12} /> {post.readTime}</span>
            </div>
            <div className="article-figure">
              <Image src={post.image} alt={post.title} fill sizes="(max-width: 900px) 100vw, 760px" />
            </div>
            <div className="prose">
              {post.body.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
              <p>
                Planning a trip? <Link href="/packages">Browse our holiday packages</Link> or{" "}
                <Link href="/plan-your-trip">tell us your dates</Link> and we will design an itinerary for you.
              </p>
            </div>
          </article>

          <aside className="article-aside">
            <div className="sidebar-card">
              <h3>About the author</h3>
              <p className="sidebar-help">{company.name} is a Kathmandu-based travel company with {company.yearsOfExperience} years of experience crafting Himalayan journeys.</p>
              <Link href="/about" className="gw-link">About us <ArrowUpRight size={13} /></Link>
            </div>

            <div className="price-box">
              <span className="price-box-label">Ready to travel?</span>
              <strong className="price-box-price" style={{ fontSize: 22 }}>Let&apos;s plan it.</strong>
              <span className="price-box-sub">Tailor-made itineraries, honest advice.</span>
              <div className="price-box-actions">
                <Link href="/plan-your-trip" className="gw-btn-light">Plan your trip <ArrowUpRight size={14} /></Link>
              </div>
            </div>

            {more.length > 0 && (
              <div className="sidebar-card">
                <h3>More reading</h3>
                <ul className="sidebar-list" style={{ gap: 0 }}>
                  {more.map((item) => (
                    <li key={item.slug} style={{ display: "block" }}>
                      <Link href={`/blog/${item.slug}`} style={{ color: "var(--ink)", fontWeight: 700 }}>
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
