import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sphere,
  Torus,
  Environment,
} from "@react-three/drei";

import { Suspense, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/* =================================
   CHROME SCULPTURE
================================= */

function Sculpture({ reduceMotion }) {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return;

    const smoothDelta = Math.min(delta, 0.05);

    group.current.rotation.y += smoothDelta * 0.13;

    const targetX = state.pointer.y * 0.12;
    const targetZ = -state.pointer.x * 0.08;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      smoothDelta
    );

    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      targetZ,
      3,
      smoothDelta
    );
  });

  return (
    <group ref={group}>
      <Float
        speed={reduceMotion ? 0 : 1}
        rotationIntensity={reduceMotion ? 0 : 0.2}
        floatIntensity={reduceMotion ? 0 : 0.3}
      >
        {/* MAIN LIQUID CHROME SPHERE */}

        <Sphere args={[1, 96, 96]} scale={1.05}>
          <meshPhysicalMaterial
            color="#DDE1E8"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={2}
          />
        </Sphere>

        {/* OUTER SILVER RING */}

        <Torus
          args={[1.42, 0.025, 20, 160]}
          rotation={[1.1, 0.2, 0.3]}
        >
          <meshPhysicalMaterial
            color="#FFFFFF"
            metalness={1}
            roughness={0.06}
            clearcoat={1}
            envMapIntensity={2}
          />
        </Torus>

        {/* SECOND CHROME RING */}

        <Torus
          args={[1.62, 0.014, 16, 160]}
          rotation={[0.4, 1.15, 0.1]}
        >
          <meshPhysicalMaterial
            color="#AEB7C4"
            metalness={1}
            roughness={0.1}
            envMapIntensity={2}
          />
        </Torus>

        {/* RED METALLIC RING */}

        <Torus
          args={[1.22, 0.022, 16, 128]}
          rotation={[0.7, 0.3, 1.2]}
        >
          <meshPhysicalMaterial
            color="#E63946"
            metalness={0.9}
            roughness={0.12}
            emissive="#9E1425"
            emissiveIntensity={0.25}
          />
        </Torus>

        {/* GOLD INNER RING */}

        <Torus
          args={[0.87, 0.016, 16, 128]}
          rotation={[1.2, 0.7, 0.4]}
        >
          <meshPhysicalMaterial
            color="#C9A45B"
            metalness={1}
            roughness={0.12}
            envMapIntensity={2}
          />
        </Torus>

        {/* RED DETAIL */}

        <Sphere
          args={[0.075, 32, 32]}
          position={[0.82, 0.55, 0.35]}
        >
          <meshStandardMaterial
            color="#FF3548"
            emissive="#E63946"
            emissiveIntensity={1}
            metalness={0.6}
            roughness={0.15}
          />
        </Sphere>
      </Float>
    </group>
  );
}

/* =================================
   LIGHTING & ENVIRONMENT
================================= */

function SceneContent() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Environment preset="studio" />

      <Sculpture reduceMotion={reduceMotion} />

      <ambientLight intensity={0.5} />

      {/* WHITE REFLECTIONS */}

      <pointLight
        position={[3, 4, 4]}
        intensity={35}
        color="#FFFFFF"
      />

      {/* RED REFLECTIONS */}

      <pointLight
        position={[3, -2, 2]}
        intensity={20}
        color="#E63946"
      />

      {/* GOLD REFLECTIONS */}

      <pointLight
        position={[-4, 2, 3]}
        intensity={22}
        color="#E8CC8D"
      />

      {/* COOL SILVER LIGHT */}

      <pointLight
        position={[-3, 1, -4]}
        intensity={30}
        color="#BFC4CC"
      />
    </>
  );
}

/* =================================
   MAIN CANVAS
================================= */

export default function Scene3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 4.8],
        fov: 42,
      }}
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      fallback={
        <div className="scene-fallback">
          3D EXPERIENCE UNAVAILABLE
        </div>
      }
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}