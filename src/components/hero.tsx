import Image from "next/image";
import Link from "next/link";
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
            Nepal Heli Services · Private Journeys · Rare Expeditions
          </p>

          <h1 className="hero-headline">
            <span className="hero-headline-line hero-headline-line-ivory">
              Travel Beyond
            </span>
            <span className="hero-headline-line hero-headline-line-gold">
              The Ordinary.
            </span>
          </h1>

          <p className="hero-description">
            Private journeys shaped around remarkable places
            <span className="hero-description-line">
              rare Himalayan encounters and the quiet spaces between them.
            </span>
          </p>

          <Link href="/destinations" className="hero-cta">
            <span className="hero-cta-arc" aria-hidden="true" />
            <span className="hero-cta-shimmer" aria-hidden="true" />
            <span className="hero-cta-label">Discover Our Journeys</span>
            <svg className="hero-cta-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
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
