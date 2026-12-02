"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function LaptopMesh() {
  const laptopGroup = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (laptopGroup.current) {
      laptopGroup.current.rotation.y = THREE.MathUtils.lerp(
        laptopGroup.current.rotation.y,
        -0.4 + mouse.x * 0.35,
        0.05
      );
      laptopGroup.current.rotation.x = THREE.MathUtils.lerp(
        laptopGroup.current.rotation.x,
        0.15 - mouse.y * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={laptopGroup} position={[0, -0.4, 0]} rotation={[0.15, -0.4, 0]}>
      {/* Laptop Base (Anodized Space Silver / Natural Titanium) */}
      <RoundedBox args={[3.2, 0.1, 2.2]} radius={0.06} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color="#CBD5E1" metalness={0.94} roughness={0.16} />
      </RoundedBox>

      {/* Keyboard Bed (Contrasting Slate Bed) */}
      <mesh position={[0, 0.055, -0.2]}>
        <boxGeometry args={[2.8, 0.01, 1.3]} />
        <meshStandardMaterial color="#1E293B" roughness={0.7} />
      </mesh>

      {/* Trackpad (Glass Platinum) */}
      <mesh position={[0, 0.055, 0.65]}>
        <boxGeometry args={[1.1, 0.005, 0.7]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.25} metalness={0.9} />
      </mesh>

      {/* Screen Lid */}
      <group position={[0, 0.05, -1.1]} rotation={[-1.25, 0, 0]}>
        {/* Lid casing (Polished Silver Chrome / Titanium Frame) */}
        <RoundedBox args={[3.2, 2.1, 0.08]} radius={0.05} smoothness={4} position={[0, 1.05, 0]}>
          <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
        </RoundedBox>

        {/* Screen Bezel */}
        <mesh position={[0, 1.05, 0.045]}>
          <planeGeometry args={[3.0, 1.9]} />
          <meshBasicMaterial color="#0B1220" />
        </mesh>

        {/* Dynamic HTML Content on Laptop Screen */}
        <Html
          transform
          wrapperClass="laptop-screen"
          distanceFactor={1.9}
          position={[0, 1.05, 0.05]}
        >
          <div className="w-[640px] h-[405px] bg-[#070B14] text-white p-5 rounded-sm select-none border border-white/10 font-sans flex flex-col justify-between overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.3)]">
            {/* Browser Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              </div>
              <div className="px-4 py-1 rounded-full bg-[#111C2E] text-xs text-gray-300 font-mono flex items-center space-x-2 border border-white/10">
                <span className="text-[#8B5CF6] font-bold">https://</span>softsolution.agency/production-app
              </div>
              <div className="text-xs text-[#06B6D4] font-mono font-bold">99.9% Uptime</div>
            </div>

            {/* Simulated Live App */}
            <div className="grid grid-cols-3 gap-3 my-auto">
              <div className="col-span-2 bg-[#111C2E]/80 p-4 rounded-xl border border-white/10 shadow-lg backdrop-blur-md">
                <div className="text-xs text-[#8B5CF6] font-mono uppercase tracking-wider font-bold mb-1">
                  High Performance Core
                </div>
                <div className="text-sm font-bold text-white mb-2 font-display">
                  Next.js App Router &amp; 3D Three.js
                </div>
                <div className="h-20 bg-[#070B14] rounded-lg p-2.5 text-[10px] font-mono text-gray-300 overflow-hidden leading-relaxed border border-white/10">
                  <span className="text-[#8B5CF6] font-bold">export default async function</span> Page() &#123;<br />
                  &nbsp;&nbsp;<span className="text-[#06B6D4]">const</span> data = <span className="text-[#8B5CF6]">await</span> fetchTelemetry();<br />
                  &nbsp;&nbsp;<span className="text-[#8B5CF6]">return</span> &lt;DynamicDashboard data=&#123;data&#125; /&gt;;<br />
                  &#125;
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-2">
                <div className="bg-[#111C2E]/80 p-3 rounded-xl border border-[#8B5CF6]/30 shadow-lg backdrop-blur-md">
                  <div className="text-[10px] text-gray-400 font-medium">Core Web Vitals</div>
                  <div className="text-xl font-black text-[#8B5CF6]">99/100</div>
                  <div className="text-[9px] text-[#06B6D4] font-semibold">Sub-50ms Response</div>
                </div>
                <div className="bg-[#111C2E]/80 p-3 rounded-xl border border-[#06B6D4]/30 shadow-lg backdrop-blur-md">
                  <div className="text-[10px] text-gray-400 font-medium">Global TTFB</div>
                  <div className="text-xl font-black text-[#06B6D4]">18ms</div>
                  <div className="text-[9px] text-gray-300">Edge Replicated</div>
                </div>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-gray-400 font-mono">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block mr-1" />
                Next.js 14 &bull; Three.js &bull; Tailwind CSS
              </span>
              <span className="text-[#8B5CF6] font-bold">Production Ready &rarr;</span>
            </div>
          </div>
        </Html>
      </group>

      {/* Floating Ambient Badges */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[2.1, 1.5, 0]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/95 border border-[#8B5CF6]/40 px-3.5 py-2 rounded-xl text-xs font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              🚀 Next.js SSR / SSG
            </div>
          </Html>
        </group>
      </Float>

      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <group position={[-2.2, 0.8, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/95 border border-[#06B6D4]/40 px-3.5 py-2 rounded-xl text-xs font-semibold text-white shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              ⚡ WebGL / Three.js
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function Laptop3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -2, 2]} intensity={3.5} color="#06B6D4" />

        <LaptopMesh />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.6}
        />
      </Canvas>
    </div>
  );
}
