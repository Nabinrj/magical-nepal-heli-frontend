"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Points } from "three";
import { useReducedMotion } from "motion/react";

type Tone = "blue" | "deep";

const TONES: Record<Tone, string> = {
  blue: "#1769e8",
  deep: "#0d3c70",
};

function Peak({
  position,
  scale,
  color,
  opacity,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  opacity: number;
}) {
  return (
    <mesh position={position} scale={scale}>
      <coneGeometry args={[1, 1.6, 5, 4]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}

const hash = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

function Snow({ color, animate }: { color: string; animate: boolean }) {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    const count = 360;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (hash(i * 3 + 1) - 0.5) * 16;
      array[i * 3 + 1] = (hash(i * 3 + 2) - 0.5) * 9;
      array[i * 3 + 2] = (hash(i * 3 + 3) - 0.5) * 7;
    }
    return array;
  }, []);

  useFrame((state, delta) => {
    if (!animate || !ref.current) return;
    ref.current.rotation.y += delta * 0.02;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.045} sizeAttenuation transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

function Range({ tone, animate }: { tone: string; animate: boolean }) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!animate || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.07;
    group.current.rotation.x = 0.06 + Math.sin(t * 0.3) * 0.03;
    group.current.position.y = -0.5 + Math.sin(t * 0.4) * 0.08;
  });

  return (
    <group ref={group} rotation={[0.06, 0, -0.05]}>
      <Peak position={[0, -0.15, 0]} scale={[2.7, 3.2, 2.7]} color={tone} opacity={0.34} />
      <Peak position={[-2.5, -0.55, 0.5]} scale={[1.7, 2.1, 1.7]} color={tone} opacity={0.22} />
      <Peak position={[2.4, -0.7, -0.6]} scale={[1.9, 2.4, 1.9]} color={tone} opacity={0.22} />
      <Peak position={[1.1, -0.9, 1.6]} scale={[1.2, 1.5, 1.2]} color={tone} opacity={0.16} />
      <Snow color={tone} animate={animate} />
    </group>
  );
}

export default function AmbientScene({ tone = "blue" }: { tone?: Tone }) {
  const reduceMotion = useReducedMotion() ?? false;
  const animate = !reduceMotion;
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const color = TONES[tone];

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "240px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="ambient-scene" aria-hidden="true">
      {visible && (
        <Canvas
          camera={{ position: [0, 0.35, 6.4], fov: 42 }}
          dpr={[1, 1.4]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          frameloop={animate ? "always" : "demand"}
          fallback={null}
        >
          <Range tone={color} animate={animate} />
        </Canvas>
      )}
    </div>
  );
}
