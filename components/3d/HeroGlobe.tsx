"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function UniverseParticles({ count = 320 }: { count?: number }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.8 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = radius * Math.cos(phi);
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null!);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#8B5CF6"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitalRings() {
  const ring1 = useRef<THREE.Group>(null!);
  const ring2 = useRef<THREE.Group>(null!);
  const ring3 = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.25;
    if (ring2.current) ring2.current.rotation.x -= delta * 0.2;
    if (ring3.current) {
      ring3.current.rotation.y += delta * 0.18;
      ring3.current.rotation.z -= delta * 0.12;
    }
  });

  return (
    <>
      {/* Ring 1 - Neon Purple Tilted */}
      <group ref={ring1} rotation={[Math.PI / 4, 0, 0]}>
        <mesh>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={2.5}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* Ring 2 - Electric Cyan Tilted */}
      <group ref={ring2} rotation={[-Math.PI / 5, Math.PI / 3, 0]}>
        <mesh>
          <torusGeometry args={[2.85, 0.022, 16, 100]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={2.6}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* Ring 3 - Electric Blue Outer Wire */}
      <group ref={ring3} rotation={[Math.PI / 6, -Math.PI / 4, Math.PI / 3]}>
        <mesh>
          <torusGeometry args={[3.2, 0.015, 16, 80]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={1.8}
            wireframe
          />
        </mesh>
      </group>
    </>
  );
}

function MiniLaptop() {
  return (
    <group position={[-1.75, 1.25, 0.4]} rotation={[0.2, 0.45, -0.05]} scale={0.42}>
      {/* Base - Polished Silver Titanium Chassis */}
      <RoundedBox args={[2.4, 0.08, 1.6]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#CBD5E1" metalness={0.94} roughness={0.16} />
      </RoundedBox>
      {/* Keyboard Bed */}
      <mesh position={[0, 0.045, -0.1]}>
        <boxGeometry args={[2.1, 0.01, 1.1]} />
        <meshStandardMaterial color="#1E293B" roughness={0.7} />
      </mesh>
      {/* Screen Lid - Polished Platinum Chrome */}
      <group position={[0, 0.04, -0.8]} rotation={[-1.25, 0, 0]}>
        <RoundedBox args={[2.4, 1.5, 0.06]} radius={0.04} smoothness={4} position={[0, 0.75, 0]}>
          <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
        </RoundedBox>
        {/* Screen Display Face */}
        <mesh position={[0, 0.75, 0.035]}>
          <planeGeometry args={[2.25, 1.35]} />
          <meshBasicMaterial color="#0B1220" />
        </mesh>
        <Html transform distanceFactor={3.5} position={[0, 0.75, 0.04]}>
          <div className="w-[180px] p-2 bg-[#0B1220]/95 rounded shadow-[0_0_25px_rgba(139,92,246,0.45)] text-[9px] font-mono text-gray-200 border border-white/20 backdrop-blur-md">
            <div className="flex items-center space-x-1 pb-1 border-b border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[8px] text-gray-400 pl-1">softsolution.io</span>
            </div>
            <div className="mt-1 text-[#8B5CF6] font-bold">&lt;Next.js App /&gt;</div>
            <div className="text-[8px] text-[#06B6D4] font-semibold">⚡ 99.9% Uptime &bull; 3D WebGL</div>
          </div>
        </Html>
      </group>
    </group>
  );
}

function MiniPhone() {
  return (
    <group position={[1.85, -1.0, 0.5]} rotation={[0.1, -0.4, 0.1]} scale={0.44}>
      {/* Phone Body - Polished Natural Titanium / Silver Chrome Frame */}
      <RoundedBox args={[1.34, 2.64, 0.1]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
      </RoundedBox>
      {/* Screen Face */}
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[1.2, 2.48]} />
        <meshBasicMaterial color="#070B14" />
      </mesh>
      <Html transform distanceFactor={3.5} position={[0, 0, 0.06]}>
        <div className="w-[110px] p-2 bg-[#0B1220]/95 rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.45)] text-[8px] font-sans border border-white/20 text-center backdrop-blur-md">
          <div className="w-6 h-1 bg-white/30 rounded-full mx-auto mb-1" />
          <div className="font-bold text-white">iOS &amp; Android</div>
          <div className="text-[#06B6D4] font-mono font-semibold text-[7px] mt-0.5">60 FPS Native</div>
          <div className="mt-1 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white rounded py-0.5 text-[7px] font-bold shadow-md">
            Install App
          </div>
        </div>
      </Html>
    </group>
  );
}

function MiniBrowser() {
  return (
    <group position={[1.8, 1.2, -0.2]} rotation={[-0.1, -0.3, 0.05]} scale={0.4}>
      {/* Browser Card - Silver Titanium Frame */}
      <RoundedBox args={[2.4, 1.6, 0.05]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color="#CBD5E1" roughness={0.18} metalness={0.92} />
      </RoundedBox>
      <Html transform distanceFactor={3.2} position={[0, 0, 0.035]}>
        <div className="w-[170px] p-2.5 bg-[#0B1220]/95 rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.45)] border border-white/20 text-[9px] font-sans backdrop-blur-md">
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
            <span className="font-bold text-[#A78BFA]">Telemetry 3D</span>
            <span className="text-[#06B6D4] font-mono font-bold">+340%</span>
          </div>
          <div className="mt-1.5 flex justify-between text-[8px] text-gray-300">
            <span>Core Web Vitals</span>
            <strong className="text-white">99/100</strong>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-1 overflow-hidden">
            <div className="bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] w-full h-full rounded-full" />
          </div>
        </div>
      </Html>
    </group>
  );
}

function CentralGlobe() {
  const globeGroup = useRef<THREE.Group>(null!);
  const wireGlobe = useRef<THREE.Mesh>(null!);
  const dotPoints = useRef<THREE.Points>(null!);

  // Generate globe surface points
  const points = useMemo(() => {
    const p = new Float32Array(720 * 3);
    for (let i = 0; i < 720; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.75;
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, []);

  useFrame(({ mouse }, delta) => {
    if (globeGroup.current) {
      globeGroup.current.rotation.y += delta * 0.16;
      globeGroup.current.rotation.x = THREE.MathUtils.lerp(
        globeGroup.current.rotation.x,
        mouse.y * 0.35,
        0.05
      );
      globeGroup.current.rotation.z = THREE.MathUtils.lerp(
        globeGroup.current.rotation.z,
        -mouse.x * 0.35,
        0.05
      );
    }
    if (wireGlobe.current) {
      wireGlobe.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={globeGroup}>
      {/* Inner glowing dark obsidian sphere */}
      <mesh>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#8B5CF6"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Wireframe outer lattice */}
      <mesh ref={wireGlobe}>
        <sphereGeometry args={[1.74, 24, 24]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.5}
          emissive="#8B5CF6"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Surface Nodes / Matrix Dots */}
      <points ref={dotPoints}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={720}
            array={points}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          color="#06B6D4"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Mini Devices & Floating Elements in the Universe */}
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.5}>
        <MiniLaptop />
      </Float>

      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <MiniPhone />
      </Float>

      <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <MiniBrowser />
      </Float>

      {/* Floating Badges */}
      <Float speed={2.6} rotationIntensity={0.3} floatIntensity={0.5}>
        <group position={[-1.7, -1.2, 0.6]}>
          <Html center distanceFactor={9}>
            <div className="px-3.5 py-1.5 rounded-full bg-[#111C2E]/90 border border-[#8B5CF6]/40 text-xs font-mono font-bold text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.35)] whitespace-nowrap backdrop-blur-md">
              ⚡ WebGL 3D + Next.js
            </div>
          </Html>
        </group>
      </Float>

      <Float speed={2.8} rotationIntensity={0.25} floatIntensity={0.6}>
        <group position={[0, 1.85, 0.5]}>
          <Html center distanceFactor={9}>
            <div className="px-3.5 py-1.5 rounded-full bg-[#111C2E]/90 border border-[#06B6D4]/40 text-xs font-mono font-bold text-[#22D3EE] shadow-[0_0_20px_rgba(6,182,212,0.35)] whitespace-nowrap backdrop-blur-md">
              🚀 AI Growth Engine
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function HeroGlobe() {
  return (
    <div className="relative w-full h-[520px] sm:h-[620px] lg:h-[720px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 12, 8]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-8, 6, 4]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[8, -6, 2]} intensity={3.5} color="#06B6D4" />
        <pointLight position={[0, -5, 5]} intensity={2.2} color="#3B82F6" />

        <CentralGlobe />
        <OrbitalRings />
        <UniverseParticles count={320} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>
    </div>
  );
}
