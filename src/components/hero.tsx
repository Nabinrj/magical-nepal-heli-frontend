import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { editorialImages } from "@/data/platform";

export default function Hero() {
  return (
    <section className="cinematic-hero" id="top">
      <div className="hero-image-wrap">
        <Image
          src={editorialImages.hero.src}
          alt={editorialImages.hero.alt}
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-nav-ambient" aria-hidden="true" />

      <div className="hero-stage">
        <div className="hero-stack">
          <p className="hero-eyebrow">
            NEPAL HELI SERVICES · INDEPENDENT AVIATION GUIDE
          </p>

          <h1 className="hero-headline">
            <span className="hero-headline-line hero-headline-line-ivory">
              See the Himalaya.
            </span>
            <span className="hero-headline-line hero-headline-line-gold">
              Understand the journey.
            </span>
          </h1>

          <p className="hero-description">
            Explore Nepal&apos;s helicopter travel landscape through destination stories,
            practical guides and independent company information.
            <span className="hero-description-line">
              Start with context. Confirm every flight and arrangement directly with the operator.
            </span>
          </p>

          <div className="nhs-hero-actions">
            <Link href="/destinations" className="hero-cta">
              <span className="hero-cta-arc" aria-hidden="true" />
              <span className="hero-cta-shimmer" aria-hidden="true" />
              <span className="hero-cta-label">Explore destinations</span>
              <ArrowUpRight className="hero-cta-arrow" size={16} aria-hidden="true" />
            </Link>
            <Link href="/guides" className="nhs-hero-secondary">
              Read the travel guides
            </Link>
          </div>
        </div>
      </div>

      <a href="#journey" className="hero-scroll-cue">
        <span>Scroll to explore</span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 3v10M3.5 8.5L8 13l4.5-4.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
