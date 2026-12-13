"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Html, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const COBALT = "#2b44ff";

function Orbit({ radius, tilt, speed, label, color, phase }: { radius: number; tilt: [number, number, number]; speed: number; label: string; color: string; phase: number }) {
  const sat = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase;
    sat.current?.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
  });
  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 16, 200]} />
        <meshBasicMaterial color="#0c0c0d" transparent opacity={0.22} />
      </mesh>
      <group ref={sat}>
        <mesh castShadow>
          <sphereGeometry args={[0.13, 48, 48]} />
          <meshPhysicalMaterial color={color} roughness={0.15} metalness={0.1} clearcoat={1} />
        </mesh>
        <Html center distanceFactor={7} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded-full border border-black/10 bg-white/85 px-3 py-1 text-[13px] font-medium text-[#0c0c0d] shadow-sm backdrop-blur">
            {label}
          </span>
        </Html>
      </group>
    </group>
  );
}

function Rig() {
  const g = useRef<THREE.Group>(null);
  useFrame(({ pointer }, dt) => {
    if (!g.current) return;
    const scroll = typeof window === "undefined" ? 0 : Math.min(window.scrollY / window.innerHeight, 1.5);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, pointer.x * 0.5 + scroll * 1.4, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -pointer.y * 0.3 + scroll * 0.35, 3, dt);
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, scroll * 0.9, 4, dt);
  });
  return (
    <group ref={g}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.05, 24]} />
          <MeshDistortMaterial color="#3550ff" distort={0.32} speed={1.8} roughness={0.08} metalness={0.15} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
      </Float>
      <Orbit radius={1.7} tilt={[0.35, 0, 0.2]} speed={0.55} label="Product" color="#ffffff" phase={0} />
      <Orbit radius={2.05} tilt={[-0.5, 0.3, -0.25]} speed={0.4} label="Growth" color="#ff6a3d" phase={2} />
      <Orbit radius={2.4} tilt={[1.1, -0.2, 0.4]} speed={0.3} label="AI" color="#0c0c0d" phase={4} />
      <Sparkles count={60} scale={[5.5, 4, 4]} size={2.2} speed={0.35} color={COBALT} opacity={0.6} />
    </group>
  );
}

export default function GrowthCore() {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      frameloop={reduce ? "demand" : "always"}
      camera={{ position: [0, 0.3, 8.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} castShadow />
      <Rig />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.28} scale={10} blur={2.6} far={4} color="#1a2bd6" />
      <Environment resolution={256}>
        <Lightformer intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} form="rect" />
        <Lightformer intensity={2} position={[-5, 0, 3]} scale={[2, 6, 1]} color="#c9d0ff" />
        <Lightformer intensity={2.5} position={[5, 1, -2]} scale={[3, 3, 1]} color="#ffd9cc" form="ring" />
      </Environment>
    </Canvas>
  );
}
