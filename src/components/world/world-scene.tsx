"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "motion/react";

const hash = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

function useTerrainGeometry() {
  return useMemo(() => {
    const geometry = new THREE.PlaneGeometry(120, 120, 90, 90);
    geometry.rotateX(-Math.PI / 2);
    const position = geometry.attributes.position as THREE.BufferAttribute;
    const colors: number[] = [];
    const low = new THREE.Color("#2b4a5d");
    const rock = new THREE.Color("#6c8a99");
    const snow = new THREE.Color("#eef3f2");

    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const z = position.getZ(i);
      const distance = Math.hypot(x, z);
      const falloff = Math.max(0, 1 - distance / 60);
      const height =
        (Math.sin(x * 0.16) * 1.4 +
          Math.cos(z * 0.14) * 1.2 +
          Math.sin((x + z) * 0.085) * 2.4 +
          Math.cos((x - z) * 0.06) * 2 +
          Math.sin(x * 0.045 + z * 0.05) * 3.4) *
        falloff;

      position.setY(i, height);

      const normalized = Math.min(1, Math.max(0, height / 4.4));
      const color = low
        .clone()
        .lerp(rock, Math.min(1, normalized * 1.7))
        .lerp(snow, Math.max(0, normalized - 0.58) * 2.4);
      colors.push(color.r, color.g, color.b);
    }

    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

function Terrain() {
  const geometry = useTerrainGeometry();

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={[0, -3.4, -10]}>
      <meshStandardMaterial vertexColors flatShading roughness={0.96} metalness={0.02} />
    </mesh>
  );
}

function Snow({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 800;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (hash(i * 3 + 1) - 0.5) * 56;
      array[i * 3 + 1] = hash(i * 3 + 2) * 24 + 1;
      array[i * 3 + 2] = (hash(i * 3 + 3) - 0.5) * 52;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (!animate || !ref.current) return;
    const attribute = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < attribute.count; i += 1) {
      const x = attribute.getX(i) + Math.sin(time * 0.4 + i) * 0.003;
      let y = attribute.getY(i) - 0.018;
      if (y < 0) y = 24;
      attribute.setX(i, x);
      attribute.setY(i, y);
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f4f8f8" size={0.06} sizeAttenuation transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

function CameraRig({ progress, animate }: { progress: MotionValue<number>; animate: boolean }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const initialized = useRef(false);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  /* eslint-disable react-hooks/immutability -- React Three Fiber owns the camera render loop; per-frame camera mutation is its intended API. */
  useFrame(() => {
    const progressValue = animate ? progress.get() : 0;
    const time = animate ? performance.now() / 1000 : 0;

    const targetX = pointer.current.x * 0.9 + Math.sin(time * 0.12) * 0.3;
    const targetY = 6.4 - progressValue * 2.4 - pointer.current.y * 0.4 + Math.sin(time * 0.2) * 0.08;
    const targetZ = 26 - progressValue * 9;

    if (!animate || !initialized.current) {
      camera.position.set(targetX, targetY, targetZ);
      camera.lookAt(0, 1.4 - progressValue * 0.8, -24);
      initialized.current = true;
      return;
    }

    camera.position.x += (targetX - camera.position.x) * 0.045;
    camera.position.y += (targetY - camera.position.y) * 0.045;
    camera.position.z += (targetZ - camera.position.z) * 0.045;
    camera.lookAt(0, 1.4 - progressValue * 0.8, -24);
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}

export default function WorldScene({
  progress,
  animate,
}: {
  progress: MotionValue<number>;
  animate: boolean;
}) {
  return (
    <>
      <fog attach="fog" args={["#b89b7e", 26, 98]} />
      <ambientLight intensity={0.72} color="#cfe0ee" />
      <hemisphereLight args={["#cfe3f2", "#463a30", 0.7]} />
      <directionalLight position={[-16, 12, -6]} intensity={2.4} color="#ffd6a6" />
      <directionalLight position={[10, 6, 8]} intensity={0.5} color="#9fc4dd" />
      <Terrain />
      <Snow animate={animate} />
      <CameraRig progress={progress} animate={animate} />
    </>
  );
}
