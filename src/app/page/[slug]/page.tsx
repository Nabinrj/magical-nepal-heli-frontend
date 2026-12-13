import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import { company, getLegalPage, legalPages } from "@/data/gw";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  return { title: page ? page.title : "Information", description: page?.intro };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Legal & policies"
        title={page.title}
        description={page.intro}
        image={company.about.images[1]}
        imageAlt="Nepal"
        crumbs={[{ label: page.title }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container article-layout">
          <article className="prose">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </div>
            ))}
            <p>
              Questions about this policy? <Link href="/contact">Contact our team</Link> or email{" "}
              <a href={`mailto:${company.email}`}>{company.email}</a>.
            </p>
          </article>

          <aside className="article-aside">
            <div className="sidebar-card">
              <h3>Policies</h3>
              <ul className="sidebar-list">
                {legalPages.map((item) => (
                  <li key={item.slug} style={{ display: "block" }}>
                    <Link href={`/page/${item.slug}`} style={{ color: item.slug === slug ? "var(--blue)" : "var(--ink)", fontWeight: 700 }}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sidebar-card">
              <h3>Need help?</h3>
              <p className="sidebar-help">Our team is happy to clarify anything before you book.</p>
              <Link href="/contact" className="gw-link">Contact us <ArrowUpRight size={13} /></Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
