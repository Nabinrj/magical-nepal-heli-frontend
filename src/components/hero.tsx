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
          <span>NEPAL / HIMALAYAS</span>
          <span>INDEPENDENT TRAVEL INFORMATION</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> THE HIMALAYAN AVIATION GUIDE</p>
          <h1>
            The Himalayas.
            <span>From a different</span>
            <em>perspective.</em>
          </h1>
          <p className="hero-summary">
            Discover destinations, understand the details, and explore Nepal’s helicopter
            travel landscape through independent guides and company information.
          </p>
          <div className="hero-actions">
            <Link className="button button-blue" href="/destinations">
              Explore destinations <MoveUpRight size={16} />
            </Link>
            <Link className="hero-secondary-link" href="/companies">
              Discover companies <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-side-note">
          <span className="hero-side-line" />
          <span>THE MOUNTAINS, SEEN DIFFERENTLY</span>
        </div>
        <div className="hero-bottomline">
          <span>01 — DESTINATIONS · GUIDES · DIRECTORY</span>
          <a href="#journey" className="scroll-cue">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>27°42′N / 85°19′E</span>
        </div>
      </div>
    </section>
  );
}
