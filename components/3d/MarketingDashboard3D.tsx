"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Bar({ position, height, color }: { position: [number, number, number]; height: number; color: string }) {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.scale.y = THREE.MathUtils.lerp(
        mesh.current.scale.y,
        1 + Math.sin(Date.now() * 0.003 + position[0]) * 0.15,
        delta * 3
      );
    }
  });

  return (
    <mesh ref={mesh} position={[position[0], position[1] + height / 2, position[2]]}>
      <boxGeometry args={[0.32, height, 0.32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.8}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

function DashboardMesh() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        -0.35 + mouse.x * 0.4,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.25 - mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={group} rotation={[0.25, -0.35, 0]}>
      {/* Base Grid Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[4.2, 3.2, 12, 12]} />
        <meshStandardMaterial color="#8B5CF6" wireframe transparent opacity={0.3} />
      </mesh>

      {/* 3D Rising Bars */}
      <Bar position={[-1.5, -0.5, -0.4]} height={0.8} color="#8B5CF6" />
      <Bar position={[-1.0, -0.5, -0.4]} height={1.3} color="#8B5CF6" />
      <Bar position={[-0.5, -0.5, -0.4]} height={1.1} color="#A78BFA" />
      <Bar position={[0.0, -0.5, -0.4]} height={1.9} color="#3B82F6" />
      <Bar position={[0.5, -0.5, -0.4]} height={2.4} color="#3B82F6" />
      <Bar position={[1.0, -0.5, -0.4]} height={2.8} color="#06B6D4" />
      <Bar position={[1.5, -0.5, -0.4]} height={3.3} color="#06B6D4" />

      {/* Front Row (Secondary metrics) */}
      <Bar position={[-1.2, -0.5, 0.4]} height={0.6} color="#7C3AED" />
      <Bar position={[-0.7, -0.5, 0.4]} height={0.9} color="#8B5CF6" />
      <Bar position={[-0.2, -0.5, 0.4]} height={1.4} color="#3B82F6" />
      <Bar position={[0.3, -0.5, 0.4]} height={1.7} color="#60A5FA" />
      <Bar position={[0.8, -0.5, 0.4]} height={2.1} color="#06B6D4" />
      <Bar position={[1.3, -0.5, 0.4]} height={2.5} color="#22D3EE" />

      {/* Floating Holographic Dashboard Card */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.5}>
        <group position={[0, 1.8, 0]}>
          <Html distanceFactor={8} center>
            <div className="bg-[#111C2E]/90 border border-white/10 p-4 rounded-2xl shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-xl text-white font-sans w-[280px]">
              <div className="flex items-center justify-between text-xs text-gray-400 pb-2 border-b border-white/10">
                <span className="font-mono text-[#8B5CF6] font-bold">GROWTH TELEMETRY</span>
                <span className="text-[#06B6D4] font-bold">+342% ROI</span>
              </div>
              <div className="mt-2.5">
                <div className="text-xs text-gray-400">Total Ad Revenue Generated</div>
                <div className="text-2xl font-black text-white mt-0.5">₹3.48 Cr</div>
              </div>
              <div className="mt-2.5 flex justify-between text-[11px] text-gray-300">
                <span>Avg ROAS: <strong className="text-[#8B5CF6]">4.8x</strong></span>
                <span>CPA: <strong className="text-[#06B6D4]">-38%</strong></span>
              </div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Tag */}
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <group position={[1.8, 0.2, 0.8]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/95 border border-[#06B6D4]/40 px-3.5 py-2 rounded-xl text-xs font-mono text-[#22D3EE] font-bold shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              Google Ads &amp; Meta AI
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function MarketingDashboard3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 1.5, 5.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 2]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -2, 4]} intensity={3.5} color="#06B6D4" />

        <DashboardMesh />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.8}
        />
      </Canvas>
    </div>
  );
}
