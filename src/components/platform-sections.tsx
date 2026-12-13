"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPinned,
  MessageCircle,
} from "lucide-react";
import { editorialImages, featuredArticles, guideCategories, travelPackages } from "@/data/platform";
import type { ReactNode } from "react";

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const categoryIcons = [Compass, MapPinned, CheckCircle2, FileCheck2, CalendarDays, MessageCircle];

export function HomeIntro() {
  return (
    <section className="manifesto-section section-pad">
      <div className="page-container manifesto-grid">
        <Reveal>
          <div className="section-kicker"><span>02</span> THE VALUE IS IN THE DETAILS</div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="manifesto-copy">
            <p className="eyebrow">GALAXY WORLD TRAVELS SERVICES</p>
            <h2>A good journey starts<br /><em>with clear information.</em></h2>
            <p className="manifesto-body">
              The best trip is not just a list of places. It is a plan that makes sense
              for your interests, time, travel style, and budget. Explore the options,
              ask the important questions, and understand the details before you confirm.
            </p>
            <Link href="/about" className="dark-text-link">Get to know Galaxy World <ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>
      </div>
      <div className="manifesto-stamp" aria-hidden="true">DISCOVER NEPAL / FIND YOUR PACE / TRAVEL WITH CLARITY /</div>
    </section>
  );
}

export function TravelCategories() {
  return (
    <section className="category-section section-pad" id="travel-styles">
      <div className="page-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">CHOOSE YOUR KIND OF JOURNEY</p>
              <h2>Different ways<br /><em>to see Nepal.</em></h2>
            </div>
            <p className="section-heading-aside">
              From cultural city breaks to multi-day trekking, start with the experience
              that interests you most and explore the details.
            </p>
          </div>
        </Reveal>
        <div className="category-grid">
          {guideCategories.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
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

export function FeaturedPackages() {
  const featured = travelPackages.filter((item) => item.featured).slice(0, 6);
  return (
    <section className="packages-section section-pad" id="featured-packages">
      <div className="page-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">START WITH A JOURNEY</p>
              <h2>Featured <em>trips.</em></h2>
            </div>
            <div className="section-heading-actions">
              <p className="section-heading-aside">Explore the trip length, destination, and travel style. Request the latest itinerary and quotation before making a decision.</p>
              <Link href="/packages" className="dark-text-link">View all packages <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </Reveal>
        <div className="package-grid">
          {featured.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.04}>
              <article className="package-card">
                <Link href={"/packages/" + item.slug} className="package-card-image" aria-label={"View " + item.title}>
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="package-category">{item.category}</span>
                </Link>
                <div className="package-card-body">
                  <div className="package-meta">
                    <span><CalendarDays size={14} /> {item.duration}</span>
                    {item.grade && <span>{item.grade}</span>}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="package-card-bottom">
                    <span>{item.destination}</span>
                    <Link href={"/packages/" + item.slug} aria-label={"Explore " + item.title}><ArrowUpRight size={18} /></Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  const points = [
    ["A clear itinerary", "Understand the route, trip length, pace, and key stops before agreeing to travel."],
    ["Inclusions and exclusions", "Know what the quotation covers and what you may need to arrange separately."],
    ["Current prices and availability", "Confirm dates, current pricing, and availability directly before making payment."],
    ["Written terms", "Review payment, cancellation, refund, and change conditions before you confirm."],
  ];
  return (
    <section className="trust-section">
      <div className="trust-visual">
        <Image src={editorialImages.pokhara.src} alt={editorialImages.pokhara.alt} fill sizes="(max-width: 820px) 100vw, 50vw" />
        <div className="trust-visual-caption"><span>TRAVEL WITH A CLEARER PICTURE</span><span>NEPAL</span></div>
      </div>
      <div className="trust-copy">
        <p className="eyebrow eyebrow-blue">CONFIDENCE COMES FROM CLARITY</p>
        <h2>Know what you are saying yes to.</h2>
        <p className="trust-intro">
          A trustworthy travel decision needs more than attractive photographs.
          Before you confirm any trip, make sure the important details are clear and
          documented.
        </p>
        <div className="trust-list">
          {points.map(([title, description], index) => (
            <div className="trust-point" key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
        <Link href="/guides" className="dark-text-link">Read our planning checklist <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}

export function EditorialSection() {
  return (
    <section className="editorial-section section-pad" id="stories">
      <div className="page-container">
        <Reveal>
          <div className="editorial-heading">
            <div>
              <p className="eyebrow">IDEAS FOR THE ROAD AHEAD</p>
              <h2>Stories to help<br /><em>you explore.</em></h2>
            </div>
            <Link href="/blog" className="dark-text-link">Visit the travel journal <ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>
        <div className="article-grid">
          {featuredArticles.slice(0, 3).map((article, index) => (
            <Reveal key={article.title} delay={index * 0.08}>
              <Link href="/blog" className="article-card">
                <div className="article-image">
                  <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="article-category">{article.category}</span>
                </div>
                <div className="article-meta"><span>{article.published}</span><span>{article.readTime}</span></div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="article-link">Explore the journal <ArrowUpRight size={15} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingSection() {
  return (
    <section className="closing-vision">
      <Image src={editorialImages.hero.src} alt={editorialImages.hero.alt} fill sizes="100vw" className="closing-vision-image" />
      <div className="closing-vision-overlay" />
      <div className="page-container closing-vision-copy">
        <p className="eyebrow eyebrow-light">YOUR NEXT JOURNEY STARTS HERE</p>
        <h2>Let&apos;s plan something<br /><em>worth remembering.</em></h2>
        <p>Share the places you have in mind, the time you have, and the kind of experience you are looking for.</p>
        <div className="closing-actions">
          <Link href="/contact" className="button button-blue">Start an enquiry <ArrowUpRight size={16} /></Link>
          <Link href="/packages" className="closing-text-link">Explore available trips <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
