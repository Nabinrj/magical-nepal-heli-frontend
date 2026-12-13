import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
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
      <div className="hero-overlay" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="page-container hero-inner">
        <div className="hero-topline">
          <span>NEPAL · CULTURE · NATURE · ADVENTURE</span>
          <span>GALAXY WORLD TRAVELS SERVICES</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> JOURNEYS MADE AROUND YOU</p>
          <h1>
            See the world.
            <span>Feel every</span>
            <em>moment.</em>
          </h1>
          <p className="hero-summary">
            Discover Nepal through its mountain trails, living heritage, quiet lakes,
            and wild landscapes. Start with an idea; shape a journey that fits you.
          </p>
          <div className="hero-actions">
            <Link className="button button-blue" href="/packages">
              Explore journeys <MoveUpRight size={16} />
            </Link>
            <Link className="hero-secondary-link" href="/contact">
              Plan your trip <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-side-note">
          <span className="hero-side-line" />
          <span>THE JOURNEY IS YOURS TO SHAPE</span>
        </div>
        <div className="hero-bottomline">
          <span>01 — DISCOVER · PLAN · EXPERIENCE</span>
          <a href="#journey" className="scroll-cue">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>KATHMANDU · NEPAL</span>
        </div>
      </div>
    </section>
  );
}
