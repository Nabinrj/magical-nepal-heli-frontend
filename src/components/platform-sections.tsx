"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  MountainSnow,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { editorialImages, featuredArticles, guideCategories, destinations } from "@/data/platform";
import ScrollStory from "@/components/scroll-story";

const HelicopterScene = dynamic(() => import("@/components/helicopter-scene"), {
  ssr: false,
  loading: () => <div className="aircraft-canvas-fallback">Preparing the illustrative 3D aircraft view…</div>,
});

const AmbientScene = dynamic(() => import("@/components/ambient-scene"), {
  ssr: false,
  loading: () => null,
});

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

const iconFor = {
  mountain: MountainSnow,
  book: BookOpen,
  wallet: Wallet,
  shield: ShieldCheck,
  pilgrimage: Sparkles,
  trek: Compass,
  directory: TrendingUp,
};

const galleryShots = [
  { image: editorialImages.hero, label: "First light over the high Himalaya" },
  { image: editorialImages.helicopterFlight, label: "A mountain flight above the snowline" },
  { image: editorialImages.annapurnaAerial, label: "Forested ridges of the Annapurna region" },
  { image: editorialImages.mountainAerial, label: "Aerial view across the range" },
  { image: editorialImages.helicopterOnMountain, label: "A helicopter on a rocky slope" },
];

export function HomeIntro() {
  return (
    <section className="manifesto-section section-pad">
      <div className="page-container manifesto-grid">
        <Reveal>
          <div className="section-kicker"><span>02</span> THE LANDSCAPE IS ONLY THE BEGINNING</div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="manifesto-copy">
            <p className="eyebrow">A GUIDE TO HIMALAYAN AVIATION</p>
            <h2>Big landscapes.<br /><em>Better-informed journeys.</em></h2>
            <p className="manifesto-body">
              A helicopter journey begins long before take-off. Start with the region,
              understand the practical details, and use independent information to
              decide which company to contact.
            </p>
            <Link href="/guides" className="dark-text-link">Explore the travel guides <ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>
      </div>
      <div className="manifesto-stamp" aria-hidden="true">NEPAL / THE HIMALAYAS / NEPAL / THE HIMALAYAS /</div>
    </section>
  );
}

export function CategorySection() {
  return (
    <section className="category-section section-pad" id="guides">
      <AmbientScene />
      <div className="page-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE THE PLATFORM</p>
              <h2>Everything starts<br /><em>with a question.</em></h2>
            </div>
            <p className="section-heading-aside">
              From destination inspiration to practical planning, explore the subjects
              that help make a Himalayan journey easier to understand.
            </p>
          </div>
        </Reveal>
        <div className="category-grid">
          {guideCategories.map((category, index) => {
            const Icon = iconFor[category.icon];
            return (
              <Reveal key={category.slug} delay={index * 0.045}>
                <Link href={category.href} className="category-card">
                  <div className="category-card-top">
                    <span>{category.eyebrow}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <span className="category-arrow"><ArrowUpRight size={17} /></span>
                </Link>
              </Reveal>
          );
          })}
        </div>
      </div>
    </section>
  );
}

export function DestinationShowcase() {
  const featured = destinations.slice(0, 6);

  return (
    <section className="destination-showcase section-pad" id="destinations">
      <AmbientScene tone="deep" />
      <div className="page-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">DESTINATIONS ACROSS THE HIMALAYA</p>
              <h2>Where the mountains<br /><em>meet the sky.</em></h2>
            </div>
            <p className="section-heading-aside">
              Regional starting points for understanding Nepal&apos;s helicopter
              travel landscape—landscape context first, operator questions next.
            </p>
          </div>
        </Reveal>
        <div className="destination-showcase-grid">
          {featured.map((destination, index) => (
            <Reveal key={destination.slug} delay={index * 0.05}>
              <Link href={`/destinations/${destination.slug}`} className="destination-tile">
                <div className="destination-tile-image">
                  <Image src={destination.image.src} alt={destination.image.alt} fill sizes="(max-width: 820px) 100vw, 33vw" />
                </div>
                <div className="destination-tile-body">
                  <span className="destination-tile-region">{destination.region}</span>
                  <h3>{destination.name}</h3>
                  <span className="destination-tile-link">Destination guide <ArrowUpRight size={15} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="destination-showcase-footer">
            <Link href="/destinations" className="dark-text-link">View all destinations <ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AircraftShowcase() {
  const aircraftSection = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: aircraftSection,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [42, -42]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.72, 1, 1, 0.8]);

  return (
    <section className="aircraft-feature section-pad" id="aircraft" ref={aircraftSection}>
      <div className="page-container aircraft-feature-layout">
        <Reveal>
          <div className="aircraft-feature-copy">
            <p className="eyebrow eyebrow-blue">A CLOSER LOOK AT THE EXPERIENCE</p>
            <h2>Understand the machine.<br /><em>Respect the mountain.</em></h2>
            <p>
              Aircraft type, passenger configuration, operating limitations, and
              route conditions vary by operator and flight. Use this illustrative
              3D view as a visual introduction—not as a representation of a
              specific company&apos;s fleet.
            </p>
            <Link href="/guides#safety" className="dark-text-link">Explore preparation and safety guides <ArrowUpRight size={16} /></Link>
            <div className="aircraft-caption">
              <span>3D VISUALISATION</span>
              <span>ILLUSTRATIVE MODEL · NOT AN OPERATOR AIRCRAFT</span>
            </div>
          </div>
        </Reveal>
        <m.div
          className="aircraft-feature-visual"
          style={reduceMotion ? undefined : { y: visualY, opacity: visualOpacity }}
        >
          <div className="aircraft-visual-orbit orbit-a" />
          <div className="aircraft-visual-orbit orbit-b" />
          <div className="aircraft-visual-label">HIMALAYAN AVIATION / 3D STUDY</div>
          <HelicopterScene progress={scrollYProgress} />
          <div className="aircraft-visual-footer">
            <span>SCROLL-LINKED MODEL</span><span>ILLUSTRATIVE · DESKTOP / TOUCH</span>
          </div>
        </m.div>
      </div>
    </section>
  );
}

export function EditorialSection() {
  return (
    <section className="editorial-section section-pad" id="stories">
      <AmbientScene />
      <div className="page-container">
        <Reveal>
          <div className="editorial-heading">
            <div>
              <p className="eyebrow">THE LATEST FROM THE GUIDE LIBRARY</p>
              <h2>Stories from<br /><em>above the ordinary.</em></h2>
            </div>
            <a href="https://nepalheliservices.com/blog" target="_blank" rel="noreferrer" className="dark-text-link">
              Visit all articles <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <div className="article-grid">
          {featuredArticles.slice(0, 3).map((article, index) => (
            <Reveal key={article.href} delay={index * 0.08}>
              <a href={article.href} className="article-card" target="_blank" rel="noreferrer">
                <div className="article-image">
                  <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="article-category">{article.category}</span>
                </div>
                <div className="article-meta"><span>{article.published}</span><span>{article.readTime}</span></div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="article-link">Read the story <ArrowUpRight size={15} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryStrip() {
  return (
    <section className="gallery-strip" id="gallery">
      <div className="page-container">
        <Reveal>
          <div className="gallery-strip-heading">
            <div>
              <p className="eyebrow eyebrow-light">THE VIEW FROM ABOVE</p>
              <h2>Nepal,<br /><em>seen from altitude.</em></h2>
            </div>
            <Link href="/gallery" className="closing-text-link">Open the gallery <ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="gallery-strip-grid">
            {galleryShots.map((shot, index) => (
              <figure key={shot.label} className={"gallery-strip-tile" + (index === 0 ? " is-feature" : "")}>
                <Image src={shot.image.src} alt={shot.image.alt} fill sizes="(max-width: 820px) 100vw, 33vw" />
                <figcaption>{shot.label}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
        <p className="gallery-strip-note">
          Editorial photography. Images are placeholders and do not represent a specific operator, route, or aircraft.
        </p>
      </div>
    </section>
  );
}

export function DirectorySection() {
  return (
    <section className="directory-section">
      <div className="directory-image">
        <Image src={editorialImages.helicopterOnMountain.src} alt={editorialImages.helicopterOnMountain.alt} fill sizes="50vw" />
      </div>
      <div className="directory-copy">
        <p className="eyebrow eyebrow-blue">COMPANIES & OPERATORS</p>
        <h2>Find the right people<br /><em>to ask the right questions.</em></h2>
        <p>
          Explore the independent directory to find company information and contact
          details. Listings are informational entries, not rankings, accreditation,
          safety verification, or endorsements.
        </p>
        <a href="https://nepalheliservices.com/companies" target="_blank" rel="noreferrer" className="button button-dark">
          Explore the directory <ArrowUpRight size={16} />
        </a>
        <span className="directory-note">Always confirm licences, insurance, current services, and flight arrangements directly with the company.</span>
      </div>
    </section>
  );
}

export function ClosingSection() {
  return (
    <section className="closing-vision">
      <Image src={editorialImages.mountainAerial.src} alt={editorialImages.mountainAerial.alt} fill sizes="100vw" className="closing-vision-image" />
      <div className="closing-vision-overlay" />
      <div className="page-container closing-vision-copy">
        <p className="eyebrow eyebrow-light">NEPAL HELI SERVICES</p>
        <h2>Better information.<br /><em>More meaningful journeys.</em></h2>
        <p>An independent starting point for exploring Nepal&apos;s helicopter travel landscape.</p>
        <div className="closing-actions">
          <Link href="/guides" className="button button-blue">Explore the guides <ArrowUpRight size={16} /></Link>
          <Link href="/about" className="closing-text-link">How the platform works <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  return <ScrollStory />;
}
