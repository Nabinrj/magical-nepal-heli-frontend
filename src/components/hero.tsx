"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const HelicopterScene = dynamic(() => import("@/components/helicopter-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-label="Loading 3D aircraft visualisation" />,
});

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top">
      <div className="hero-background">
        <Image
          src="https://images.unsplash.com/photo-1603787663416-88d33de66699?auto=format&fit=crop&w=2400&q=88"
          alt="Snow-covered Himalayan peaks beneath a clear mountain sky"
          fill
          priority
          sizes="100vw"
          className="hero-background-image"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="hero-content page-container">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow eyebrow-light">
            <span className="eyebrow-line" />
            HIMALAYAN AVIATION · NEPAL
          </div>
          <h1>
            The Himalayas,
            <em>from a different perspective.</em>
          </h1>
          <p className="hero-description">
            Discover the extraordinary scale of Nepal’s mountain landscapes.
            Start a conversation about the helicopter experiences available for your journey.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" href="#destinations">
              Explore destinations <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link text-link-light" href="#enquiry">
              Plan an enquiry <MoveUpRight size={16} />
            </Link>
          </div>
          <div className="hero-footnote">
            <span className="hero-footnote-dot" />
            Tailored information starts with a conversation
          </div>
        </motion.div>

        <div className="hero-aircraft" aria-hidden="false">
          <div className="aircraft-orbit orbit-one" />
          <div className="aircraft-orbit orbit-two" />
          <HelicopterScene />
          <div className="aircraft-index">
            <span>01 / 03</span>
            <span>ILLUSTRATIVE AIRCRAFT VISUAL</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom page-container">
        <span className="hero-bottom-note">A considered way to see Nepal</span>
        <a href="#experiences" className="scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
        <span className="hero-coordinate">HIMALAYAS · NEPAL</span>
      </div>
    </section>
  );
}
