"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Compass, MapPin, MountainSnow } from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";
import { aircraftPhoto, regions } from "@/data/regions";

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function IntroSection() {
  return (
    <section className="intro-section section-pad" id="experiences">
      <div className="page-container intro-grid">
        <Reveal>
          <div className="section-index">01 / A DIFFERENT POINT OF VIEW</div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="intro-content">
            <span className="eyebrow">THE NEPAL EXPERIENCE</span>
            <h2>Some places are best understood <em>from above.</em></h2>
            <p>
              Nepal’s Himalayan landscapes are defined by immense scale, changing light,
              and extraordinary contrasts. We help you begin with the right questions:
              where you hope to go, what is currently possible, and which details matter
              for your journey.
            </p>
            <Link className="text-link text-link-dark" href="#enquiry">
              Talk through your plans <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
      <div className="intro-ribbon" aria-hidden="true">
        <span>HIMALAYAS</span><i>✳</i><span>NEPAL</span><i>✳</i><span>NEW PERSPECTIVES</span><i>✳</i>
        <span>HIMALAYAS</span><i>✳</i><span>NEPAL</span><i>✳</i><span>NEW PERSPECTIVES</span>
      </div>
    </section>
  );
}

export function DestinationsSection() {
  return (
    <section className="destinations-section section-pad" id="destinations">
      <div className="page-container">
        <Reveal>
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">EXPLORE THE LANDSCAPE</span>
              <h2>Three regions.<br /><em>Endless perspective.</em></h2>
            </div>
            <p className="section-heading-aside">
              A starting point for exploring Nepal’s mountain regions. Ask the team to
              confirm which destinations and flight arrangements are currently offered.
            </p>
          </div>
        </Reveal>

        <div className="destination-grid">
          {regions.map((region, index) => (
            <Reveal key={region.name} delay={index * 0.08}>
              <article className="destination-card">
                <div className="destination-image-wrap">
                  <Image
                    src={region.image}
                    alt={region.imageAlt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="destination-image"
                    style={{ objectPosition: region.focalPoint }}
                  />
                  <span className="destination-number">0{index + 1}</span>
                  <span className="destination-image-label"><MapPin size={13} /> NEPAL</span>
                </div>
                <div className="destination-info">
                  <div className="destination-eyebrow">{region.eyebrow}</div>
                  <h3>{region.name}</h3>
                  <p>{region.description}</p>
                  <Link href="#enquiry" className="card-link">
                    Ask about this region <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="content-status-note">
          Destination examples only. These cards do not confirm that a flight or tour is available.
        </p>
      </div>
    </section>
  );
}

export function AircraftSection() {
  return (
    <section className="aircraft-section section-pad" id="aircraft">
      <div className="page-container aircraft-grid">
        <Reveal>
          <div className="aircraft-photo">
            <Image
              src={aircraftPhoto.src}
              alt={aircraftPhoto.alt}
              fill
              sizes="(max-width: 900px) 100vw, 52vw"
              className="aircraft-photo-image"
            />
            <div className="photo-caption">
              <span>HIMALAYAN AVIATION</span>
              <span>EDITORIAL PHOTOGRAPH</span>
            </div>
          </div>
          <p className="photo-credit">
            Photo: <a href={aircraftPhoto.source} target="_blank" rel="noreferrer">{aircraftPhoto.credit}</a>.
            This is a licensed illustrative photograph, not confirmation of the company’s fleet.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="aircraft-copy">
            <div className="section-index">02 / THE AIRCRAFT</div>
            <span className="eyebrow">DESIGNED AROUND THE EXPERIENCE</span>
            <h2>Every detail matters <em>when the view is this vast.</em></h2>
            <p>
              Aircraft, crew, routing, weather, and operating conditions all shape a
              helicopter journey. The right details should be confirmed directly with
              the operating team before making plans.
            </p>
            <div className="aircraft-points">
              <div><span>01</span><p><strong>Understand the aircraft</strong><small>Ask for the model and passenger configuration for your proposed flight.</small></p></div>
              <div><span>02</span><p><strong>Clarify the route</strong><small>Confirm the intended route, stops, and operational limitations.</small></p></div>
              <div><span>03</span><p><strong>Plan with current information</strong><small>Weather and operational decisions can affect flight arrangements.</small></p></div>
            </div>
            <Link href="#enquiry" className="text-link text-link-dark">
              Ask a question <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ApproachSection() {
  const steps = [
    { number: "01", title: "Tell us what you are considering", copy: "Share the region, preferred timing, and the kind of experience you have in mind." },
    { number: "02", title: "Clarify what is available", copy: "Confirm current services, route details, operating requirements, and indicative arrangements." },
    { number: "03", title: "Review the details", copy: "Make decisions only after the relevant information and terms have been explained." },
  ];

  return (
    <section className="approach-section section-pad" id="approach">
      <div className="page-container">
        <Reveal>
          <div className="approach-heading">
            <div>
              <span className="eyebrow">A CLEARER WAY TO PLAN</span>
              <h2>Good journeys begin<br /><em>with good information.</em></h2>
            </div>
            <div className="approach-mark"><Compass size={40} strokeWidth={1.1} /></div>
          </div>
        </Reveal>
        <div className="approach-steps">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <article className="approach-step">
                <span className="approach-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                <span className="approach-arrow"><ArrowRight size={18} /></span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EnquirySection() {
  return (
    <section className="enquiry-section section-pad" id="enquiry">
      <div className="page-container enquiry-grid">
        <Reveal>
          <div className="enquiry-intro">
            <span className="eyebrow eyebrow-light">YOUR NEXT STEP</span>
            <h2>Let’s start with <em>your idea.</em></h2>
            <p>
              Share what you are exploring. The live website will need the company’s
              approved contact and enquiry service before customers can submit real requests.
            </p>
            <div className="enquiry-note">
              <MountainSnow size={22} />
              <span>Thoughtful planning begins with accurate information.</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}

export function ClosingSection() {
  return (
    <section className="closing-section">
      <div className="closing-image">
        <Image
          src="https://images.unsplash.com/photo-1548588627-f978862b85e1?auto=format&fit=crop&w=2200&q=88"
          alt="Sunlit snow-covered Himalayan ridges"
          fill
          sizes="100vw"
          className="closing-image-element"
        />
      </div>
      <div className="closing-shade" />
      <div className="closing-content page-container">
        <span className="eyebrow eyebrow-light">NEPAL · THE HIMALAYAS</span>
        <h2>A new perspective<br /><em>is waiting.</em></h2>
        <Link href="#enquiry" className="button button-light">
          Start an enquiry <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
