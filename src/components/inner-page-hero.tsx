import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type InnerPageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export default function InnerPageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: InnerPageHeroProps) {
  return (
    <section className="inner-page-hero">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="inner-page-hero-image" />
      <div className="inner-page-hero-overlay" />
      <div className="page-container inner-page-hero-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={13} /><span>{eyebrow}</span>
        </nav>
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
