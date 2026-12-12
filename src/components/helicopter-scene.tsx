"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import type { MotionValue } from "motion/react";
import { useReducedMotion } from "motion/react";

function Mountain({ position, scale, color, capColor }: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  capColor: string;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <coneGeometry args={[1.2, 3.2, 5, 1]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.05, 0]} scale={[0.45, 0.38, 0.45]}>
        <coneGeometry args={[1.18, 1.1, 5, 1]} />
        <meshStandardMaterial color={capColor} roughness={0.9} />
      </mesh>
    </group>
  );
}

function HimalayanBackdrop() {
  return (
    <group>
      <color attach="background" args={["#a8c7de"]} />
      <fog attach="fog" args={["#a8c7de", 10, 26]} />
      <Mountain position={[-7, -1.6, -7]} scale={[2.8, 2.7, 1.8]} color="#698da3" capColor="#eaf2f4" />
      <Mountain position={[-3.6, -1.5, -7.5]} scale={[2.2, 3.2, 1.4]} color="#7f9fb1" capColor="#f4f7f7" />
      <Mountain position={[0.2, -1.7, -8]} scale={[3.1, 3.7, 1.6]} color="#7796a8" capColor="#f7f8f6" />
      <Mountain position={[4.5, -1.8, -7.3]} scale={[2.3, 2.9, 1.6]} color="#64869a" capColor="#eaf1f4" />
      <Mountain position={[8, -1.9, -8.2]} scale={[2.8, 3.4, 1.8]} color="#7897aa" capColor="#f7f8f6" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, -2]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#afc6d1" roughness={1} />
      </mesh>
    </group>
  );
}

function HelicopterModel({ reducedMotion, progress }: {
  reducedMotion: boolean;
  progress?: MotionValue<number>;
}) {
  const aircraft = useRef<Group>(null);
  const mainRotor = useRef<Group>(null);
  const tailRotor = useRef<Group>(null);
  const { camera } = useThree();
  const cameraRef = useRef(camera);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    const scroll = Math.max(0, Math.min(1, progress?.get() ?? 0.5));

    if (aircraft.current) {
      if (reducedMotion) {
        aircraft.current.position.set(0, 0, 0);
        aircraft.current.rotation.set(0.08, -0.42, 0);
      } else {
        aircraft.current.position.x = (scroll - 0.5) * 0.72;
        aircraft.current.position.y = Math.sin(scroll * Math.PI) * 0.2 + Math.sin(time * 0.9) * 0.035;
        aircraft.current.rotation.y = -0.42 + (scroll - 0.5) * 0.32;
        aircraft.current.rotation.z = Math.sin(time * 0.42) * 0.012;
      }
    }

    if (!reducedMotion) {
      if (mainRotor.current) mainRotor.current.rotation.y = time * 13;
      if (tailRotor.current) tailRotor.current.rotation.x = time * 13;
      cameraRef.current.position.x = 5.8 + (scroll - 0.5) * 1.25;
      cameraRef.current.position.y = 2.9 + Math.sin(scroll * Math.PI) * 0.38;
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={aircraft} rotation={[0.08, -0.42, 0]} scale={0.72}>
      <mesh castShadow receiveShadow scale={[1.65, 0.56, 0.76]}>
        <sphereGeometry args={[1, 40, 28]} />
        <meshStandardMaterial color="#e8edf0" metalness={0.36} roughness={0.31} />
      </mesh>
      <mesh position={[1.35, -0.015, 0]} castShadow scale={[0.72, 0.43, 0.64]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#dce5e8" metalness={0.3} roughness={0.29} />
      </mesh>
      <mesh position={[1.62, 0.12, 0]} scale={[0.49, 0.31, 0.565]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#31566a" metalness={0.48} roughness={0.16} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0.05, 0.16, side * 0.71]}>
          {[-0.76, -0.05, 0.62].map((x) => (
            <mesh key={x} position={[x, 0, side * 0.012]}>
              <boxGeometry args={[0.48, 0.285, 0.035]} />
              <meshStandardMaterial color="#294b5d" metalness={0.4} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[-0.08, -0.36, 0]} scale={[1.28, 0.045, 0.69]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#1769e8" metalness={0.38} roughness={0.35} />
      </mesh>
      <mesh position={[-2.35, 0.31, 0]} rotation={[0, 0, -0.13]}>
        <cylinderGeometry args={[0.075, 0.16, 3.35, 16]} />
        <meshStandardMaterial color="#d9e0e3" metalness={0.38} roughness={0.36} />
      </mesh>
      <mesh position={[-3.98, 0.65, 0]} rotation={[0, 0, -0.1]} castShadow>
        <boxGeometry args={[0.19, 0.92, 0.68]} />
        <meshStandardMaterial color="#14283b" metalness={0.35} roughness={0.32} />
      </mesh>
      <mesh position={[-3.78, 0.37, 0]}>
        <boxGeometry args={[0.72, 0.09, 0.92]} />
        <meshStandardMaterial color="#1769e8" metalness={0.42} roughness={0.32} />
      </mesh>
      <mesh position={[-0.23, 0.81, 0]}>
        <cylinderGeometry args={[0.065, 0.08, 0.68, 16]} />
        <meshStandardMaterial color="#c68b50" metalness={0.65} roughness={0.25} />
      </mesh>
      <group ref={mainRotor} position={[-0.23, 1.16, 0]}>
        <mesh><boxGeometry args={[0.13, 0.045, 5.7]} /><meshStandardMaterial color="#172b3b" metalness={0.45} roughness={0.3} /></mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}><boxGeometry args={[0.13, 0.045, 5.7]} /><meshStandardMaterial color="#172b3b" metalness={0.45} roughness={0.3} /></mesh>
        <mesh><cylinderGeometry args={[0.16, 0.16, 0.17, 24]} /><meshStandardMaterial color="#c68b50" metalness={0.65} roughness={0.24} /></mesh>
      </group>
      <mesh position={[-4.05, 0.68, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.5, 12]} />
        <meshStandardMaterial color="#c68b50" metalness={0.55} roughness={0.28} />
      </mesh>
      <group ref={tailRotor} position={[-4.05, 0.68, 0.68]}>
        <mesh><boxGeometry args={[0.11, 0.7, 0.055]} /><meshStandardMaterial color="#172b3b" metalness={0.4} roughness={0.32} /></mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}><boxGeometry args={[0.11, 0.7, 0.055]} /><meshStandardMaterial color="#172b3b" metalness={0.4} roughness={0.32} /></mesh>
      </group>
      {[-0.48, 0.48].map((side) => (
        <group key={side}>
          <mesh position={[-0.05, -0.91, side]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 3.45, 12]} />
            <meshStandardMaterial color="#aebbc1" metalness={0.58} roughness={0.28} />
          </mesh>
          {[-1.02, 0.92].map((x) => (
            <mesh key={x} position={[x, -0.65, side * 0.92]} rotation={[0, 0, -0.28]}>
              <cylinderGeometry args={[0.035, 0.035, 0.66, 10]} />
              <meshStandardMaterial color="#aebbc1" metalness={0.56} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export default function HelicopterScene({ progress }: { progress?: MotionValue<number> }) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <div className="helicopter-scene" role="img" aria-label="Illustrative three-dimensional helicopter model against stylised Himalayan terrain">
      <Canvas
        camera={{ position: [5.8, 2.9, 8.4], fov: 34 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback">3D preview is unavailable on this device.</div>}
      >
        <Suspense fallback={null}>
          <HimalayanBackdrop />
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 8, 6]} intensity={2.1} castShadow />
          <directionalLight position={[-5, 3, -4]} intensity={0.8} color="#dcecf6" />
          <pointLight position={[0, 1, 4]} intensity={0.55} color="#d79a72" />
          <HelicopterModel reducedMotion={reducedMotion} progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
