"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { editorialImages } from "@/data/platform";

const steps = [
  {
    number: "01",
    kicker: "DISCOVER",
    title: "Find the place that moves you.",
    body: "Explore destination stories across Nepal, from the Khumbu and Annapurna to quieter corners of the Himalayan landscape.",
    image: editorialImages.hero,
    imageLabel: "Himalayan peaks at first light",
  },
  {
    number: "02",
    kicker: "UNDERSTAND",
    title: "Know what matters before you go.",
    body: "Read practical guides about seasons, costs, preparation, weather, and the questions worth asking before contacting an operator.",
    image: editorialImages.helicopterFlight,
    imageLabel: "A helicopter above the mountain landscape",
  },
  {
    number: "03",
    kicker: "EXPLORE",
    title: "Make informed connections.",
    body: "Explore neutral directory information and contact listed companies directly to confirm their licences, services, prices, and current arrangements.",
    image: editorialImages.helicopterOnMountain,
    imageLabel: "Helicopter photographed in Nepal",
  },
];

export default function ScrollStory() {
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
  const textOneY = useTransform(scrollYProgress, [0, 0.3], [0, -12]);
  const textTwoY = useTransform(scrollYProgress, [0.28, 0.7], [22, -8]);
  const textThreeY = useTransform(scrollYProgress, [0.65, 1], [22, 0]);

  return (
    <section className="journey-scroll" id="journey" ref={sectionRef} aria-label="Discover, understand, and explore">
      <div className="journey-sticky">
        <div className="page-container journey-layout">
          <div className="journey-copy">
            <div className="section-kicker"><span>01</span> A CLEARER WAY TO EXPLORE</div>
            <div className="journey-text-stack">
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textOne, y: textOneY }}>
                <span className="step-label">01 / DISCOVER</span>
                <h2>Find the place<br /><em>that moves you.</em></h2>
                <p>{steps[0].body}</p>
              </motion.article>
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textTwo, y: textTwoY }}>
                <span className="step-label">02 / UNDERSTAND</span>
                <h2>Know what matters<br /><em>before you go.</em></h2>
                <p>{steps[1].body}</p>
              </motion.article>
              <motion.article className="journey-step" style={reduceMotion ? undefined : { opacity: textThree, y: textThreeY }}>
                <span className="step-label">03 / EXPLORE</span>
                <h2>Make informed<br /><em>connections.</em></h2>
                <p>{steps[2].body}</p>
              </motion.article>
            </div>
            <div className="journey-footer">
              <span>DESTINATIONS / KNOWLEDGE / DISCOVERY</span>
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
            <div className="journey-image-index"><span>NEPAL</span><span>HIMALAYAN REGION</span></div>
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
