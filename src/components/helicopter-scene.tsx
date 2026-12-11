"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import { useReducedMotion } from "motion/react";

function HelicopterModel({ reducedMotion }: { reducedMotion: boolean }) {
  const aircraft = useRef<Group>(null);
  const mainRotor = useRef<Group>(null);
  const tailRotor = useRef<Group>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    if (!reducedMotion) {
      if (mainRotor.current) mainRotor.current.rotation.y = time * 12;
      if (tailRotor.current) tailRotor.current.rotation.x = time * 12;
      if (aircraft.current) {
        aircraft.current.position.y = Math.sin(time * 1.1) * 0.075;
        aircraft.current.rotation.z = Math.sin(time * 0.48) * 0.018;
      }
    }
  });

  return (
    <group ref={aircraft} rotation={[0.08, -0.42, 0]} scale={0.78}>
      {/* Main cabin */}
      <mesh castShadow receiveShadow scale={[1.65, 0.56, 0.76]}>
        <sphereGeometry args={[1, 40, 28]} />
        <meshStandardMaterial color="#e8edf0" metalness={0.42} roughness={0.34} />
      </mesh>

      {/* Forward cabin / nose */}
      <mesh position={[1.35, -0.015, 0]} castShadow scale={[0.72, 0.43, 0.64]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#dce5e8" metalness={0.32} roughness={0.28} />
      </mesh>

      {/* Cockpit glazing */}
      <mesh position={[1.62, 0.12, 0]} scale={[0.49, 0.31, 0.565]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#31566a" metalness={0.52} roughness={0.13} />
      </mesh>

      {/* Cabin windows */}
      {[-1, 1].map((side) => (
        <group key={side} position={[0.05, 0.16, side * 0.71]}>
          {[-0.76, -0.05, 0.62].map((x) => (
            <mesh key={x} position={[x, 0, side * 0.012]}>
              <boxGeometry args={[0.48, 0.285, 0.035]} />
              <meshStandardMaterial color="#294b5d" metalness={0.45} roughness={0.18} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Lower fuselage accent */}
      <mesh position={[-0.08, -0.36, 0]} scale={[1.28, 0.045, 0.69]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#c68b50" metalness={0.52} roughness={0.35} />
      </mesh>

      {/* Tail boom */}
      <mesh position={[-2.35, 0.31, 0]} rotation={[0, 0, -0.13]}>
        <cylinderGeometry args={[0.075, 0.16, 3.35, 16]} />
        <meshStandardMaterial color="#d9e0e3" metalness={0.42} roughness={0.36} />
      </mesh>

      {/* Tail fin */}
      <mesh position={[-3.98, 0.65, 0]} rotation={[0, 0, -0.1]} castShadow>
        <boxGeometry args={[0.19, 0.92, 0.68]} />
        <meshStandardMaterial color="#14283b" metalness={0.38} roughness={0.32} />
      </mesh>
      <mesh position={[-3.78, 0.37, 0]}>
        <boxGeometry args={[0.72, 0.09, 0.92]} />
        <meshStandardMaterial color="#c68b50" metalness={0.45} roughness={0.32} />
      </mesh>

      {/* Main rotor mast */}
      <mesh position={[-0.23, 0.81, 0]}>
        <cylinderGeometry args={[0.065, 0.08, 0.68, 16]} />
        <meshStandardMaterial color="#c68b50" metalness={0.72} roughness={0.22} />
      </mesh>

      {/* Main rotor */}
      <group ref={mainRotor} position={[-0.23, 1.16, 0]}>
        <mesh>
          <boxGeometry args={[0.13, 0.045, 5.7]} />
          <meshStandardMaterial color="#172b3b" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.13, 0.045, 5.7]} />
          <meshStandardMaterial color="#172b3b" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.16, 0.16, 0.17, 24]} />
          <meshStandardMaterial color="#c68b50" metalness={0.7} roughness={0.23} />
        </mesh>
      </group>

      {/* Tail rotor mast and blades */}
      <mesh position={[-4.05, 0.68, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.5, 12]} />
        <meshStandardMaterial color="#c68b50" metalness={0.6} roughness={0.25} />
      </mesh>
      <group ref={tailRotor} position={[-4.05, 0.68, 0.68]}>
        <mesh>
          <boxGeometry args={[0.11, 0.7, 0.055]} />
          <meshStandardMaterial color="#172b3b" metalness={0.42} roughness={0.32} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.11, 0.7, 0.055]} />
          <meshStandardMaterial color="#172b3b" metalness={0.42} roughness={0.32} />
        </mesh>
      </group>

      {/* Landing skids */}
      {[-0.48, 0.48].map((side) => (
        <group key={side}>
          <mesh position={[-0.05, -0.91, side]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 3.45, 12]} />
            <meshStandardMaterial color="#aebbc1" metalness={0.62} roughness={0.25} />
          </mesh>
          {[-1.02, 0.92].map((x) => (
            <mesh key={x} position={[x, -0.65, side * 0.92]} rotation={[0, 0, -0.28]}>
              <cylinderGeometry args={[0.035, 0.035, 0.66, 10]} />
              <meshStandardMaterial color="#aebbc1" metalness={0.6} roughness={0.28} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export default function HelicopterScene() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <div className="helicopter-scene" role="img" aria-label="Illustrative three-dimensional helicopter model">
      <Canvas
        camera={{ position: [5.8, 2.9, 8.4], fov: 34 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback">3D preview is unavailable on this device.</div>}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.15} />
          <directionalLight position={[5, 8, 6]} intensity={2.2} />
          <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#83b5d0" />
          <pointLight position={[0, 1, 4]} intensity={0.6} color="#c68b50" />
          <HelicopterModel reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
      <span className="scene-caption">ILLUSTRATIVE 3D AIRCRAFT MODEL</span>
    </div>
  );
}
