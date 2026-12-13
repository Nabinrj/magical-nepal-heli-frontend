import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  crumbs?: { label: string; href?: string }[];
};

export default function PageHero({ eyebrow, title, description, image, imageAlt, crumbs }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" />
      <div className="page-container page-hero-inner">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs?.map((crumb) => (
            <span key={crumb.label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <ChevronRight size={12} />
              {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
          {!crumbs && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <ChevronRight size={12} /><span>{eyebrow}</span>
            </span>
          )}
        </nav>
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
