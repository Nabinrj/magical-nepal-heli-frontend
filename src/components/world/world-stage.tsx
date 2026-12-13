"use client";

import { Canvas } from "@react-three/fiber";
import { useMotionValue, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const WorldScene = dynamic(() => import("@/components/world/world-scene"), { ssr: false });

export default function WorldStage() {
  const reduceMotion = useReducedMotion() ?? false;
  const progress = useMotionValue(0);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>(".cinematic-hero");
      const journey = document.getElementById("journey");
      if (!hero || !journey) return;

      const start = hero.getBoundingClientRect().top + window.scrollY;
      const end =
        journey.getBoundingClientRect().top + window.scrollY + journey.offsetHeight - window.innerHeight;
      const value = (window.scrollY - start) / Math.max(1, end - start);

      progress.set(Math.min(1, Math.max(0, value)));
      setActive(window.scrollY <= end + window.innerHeight * 0.6);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [progress]);

  return (
    <div className="world-stage" aria-hidden="true">
      <div className="world-sky" />
      <svg className="world-ridge" viewBox="0 0 1440 460" preserveAspectRatio="none">
        <path
          d="M0,330 L120,250 L230,300 L360,180 L470,270 L600,150 L720,260 L850,190 L980,280 L1110,200 L1240,290 L1360,230 L1440,300 L1440,460 L0,460 Z"
          fill="#20465a"
          opacity="0.55"
        />
        <path
          d="M0,380 L150,320 L280,366 L410,280 L540,360 L680,300 L820,378 L960,310 L1100,380 L1240,330 L1380,392 L1440,360 L1440,460 L0,460 Z"
          fill="#153243"
          opacity="0.8"
        />
      </svg>
      {mounted && active && (
        <Canvas
          camera={{ position: [0, 6.4, 26], fov: 42, near: 0.1, far: 160 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          frameloop={reduceMotion ? "demand" : "always"}
          fallback={null}
        >
          <WorldScene progress={progress} animate={!reduceMotion} />
        </Canvas>
      )}
    </div>
  );
}
