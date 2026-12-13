"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { editorialImages } from "@/data/platform";

const steps = [
  {
    number: "01",
    kicker: "DISCOVER",
    title: "Find the places that speak to you.",
    body: "Start with the kind of journey you want: historic cities, mountain scenery, lakeside stays, wildlife, or a mix of experiences.",
    image: editorialImages.kathmandu,
    imageLabel: "Culture and heritage in Kathmandu",
  },
  {
    number: "02",
    kicker: "PLAN",
    title: "Understand the details before you decide.",
    body: "Review the route, duration, travel pace, inclusions, exclusions, and practical requirements before confirming a trip.",
    image: editorialImages.pokhara,
    imageLabel: "A slower moment beside Phewa Lake",
  },
  {
    number: "03",
    kicker: "EXPERIENCE",
    title: "Travel with a clearer picture.",
    body: "Keep your itinerary and agreed arrangements together, and know who to contact when you need an update.",
    image: editorialImages.chitwan,
    imageLabel: "Nature and wildlife in Chitwan",
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageOne = useTransform(scrollYProgress, [0, 0.22, 0.31, 0.36], [1, 1, 0, 0]);
  const imageTwo = useTransform(scrollYProgress, [0.25, 0.36, 0.62, 0.72], [0, 1, 1, 0]);
  const imageThree = useTransform(scrollYProgress, [0.62, 0.73, 1], [0, 1, 1]);
  const textOne = useTransform(scrollYProgress, [0, 0.2, 0.29, 0.34], [1, 1, 0, 0]);
  const textTwo = useTransform(scrollYProgress, [0.27, 0.36, 0.61, 0.69], [0, 1, 1, 0]);
  const textThree = useTransform(scrollYProgress, [0.64, 0.73, 1], [0, 1, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section className="journey-scroll" id="journey" ref={sectionRef} aria-label="Discover, plan, and experience">
      <div className="journey-sticky">
        <div className="page-container journey-layout">
          <div className="journey-copy">
            <div className="section-kicker"><span>01</span> A THOUGHTFUL WAY TO TRAVEL</div>
            <div className="journey-text-stack">
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textOne }}>
                <span className="step-label">01 / DISCOVER</span>
                <h2>Find the places<br /><em>that speak to you.</em></h2>
                <p>{steps[0].body}</p>
              </motion.article>
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textTwo }}>
                <span className="step-label">02 / PLAN</span>
                <h2>Know the details<br /><em>before you decide.</em></h2>
                <p>{steps[1].body}</p>
              </motion.article>
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textThree }}>
                <span className="step-label">03 / EXPERIENCE</span>
                <h2>Travel with a<br /><em>clearer picture.</em></h2>
                <p>{steps[2].body}</p>
              </motion.article>
            </div>
            <div className="journey-footer">
              <span>IDEAS / DETAILS / EXPERIENCES</span>
              <motion.div className="journey-progress-track">
                <motion.span style={{ scaleX: reduceMotion ? 1 : scrollYProgress }} />
              </motion.div>
            </div>
          </div>
          <div className="journey-visual">
            <motion.div className="journey-image-layer" style={reduceMotion ? undefined : { opacity: imageOne, scale: imageScale }}>
              <Image src={steps[0].image.src} alt={steps[0].image.alt} fill sizes="(max-width: 900px) 100vw, 52vw" />
              <span className="journey-image-label">{steps[0].imageLabel}</span>
            </motion.div>
            <motion.div className="journey-image-layer" style={reduceMotion ? undefined : { opacity: imageTwo, scale: imageScale }}>
              <Image src={steps[1].image.src} alt={steps[1].image.alt} fill sizes="(max-width: 900px) 100vw, 52vw" />
              <span className="journey-image-label">{steps[1].imageLabel}</span>
            </motion.div>
            <motion.div className="journey-image-layer" style={reduceMotion ? undefined : { opacity: imageThree, scale: imageScale }}>
              <Image src={steps[2].image.src} alt={steps[2].image.alt} fill sizes="(max-width: 900px) 100vw, 52vw" />
              <span className="journey-image-label">{steps[2].imageLabel}</span>
            </motion.div>
            <div className="journey-image-index"><span>GALAXY WORLD</span><span>TRAVEL STORIES</span></div>
          </div>
        </div>
      </div>
      <div className="journey-mobile page-container">
        {steps.map((step) => (
          <article className="journey-mobile-step" key={step.number}>
            <div className="journey-mobile-image">
              <Image src={step.image.src} alt={step.image.alt} fill sizes="100vw" />
              <span>{step.number} / {step.kicker}</span>
            </div>
            <div className="journey-mobile-copy">
              <span className="step-label">{step.number} / {step.kicker}</span>
              <h2>{step.title}</h2>
              <p>{step.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
