import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { EditorialImage } from "@/data/platform";

type InnerHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: EditorialImage;
};

export default function InnerHero({ eyebrow, title, description, image }: InnerHeroProps) {
  return (
    <section className="inner-hero">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="inner-hero-image" />
      <div className="inner-hero-overlay" />
      <div className="page-container inner-hero-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={12} /><span>{eyebrow}</span>
        </nav>
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
