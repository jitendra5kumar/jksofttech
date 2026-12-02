"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function UiUxMesh() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        -0.25 + mouse.x * 0.35,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.15 - mouse.y * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={group} rotation={[0.15, -0.25, 0]}>
      {/* Background Canvas Frame (Dark obsidian board) */}
      <RoundedBox args={[3.6, 2.5, 0.05]} radius={0.06} smoothness={4} position={[0, 0, -0.3]}>
        <meshStandardMaterial color="#0F172A" metalness={0.8} roughness={0.2} />
      </RoundedBox>

      {/* Floating Design Component 1 (Figma Card) */}
      <RoundedBox args={[1.5, 1.8, 0.06]} radius={0.05} smoothness={4} position={[-0.9, 0.1, 0.2]}>
        <meshStandardMaterial color="#111C2E" roughness={0.2} metalness={0.7} />
      </RoundedBox>

      {/* Floating Design Component 2 (Side Widget) */}
      <RoundedBox args={[1.3, 0.9, 0.06]} radius={0.05} smoothness={4} position={[0.9, 0.5, 0.35]}>
        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={1.8} roughness={0.2} metalness={0.8} />
      </RoundedBox>

      {/* Floating Design Component 3 (Metrics Widget) */}
      <RoundedBox args={[1.3, 0.7, 0.06]} radius={0.05} smoothness={4} position={[0.9, -0.5, 0.45]}>
        <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.8} roughness={0.2} metalness={0.8} />
      </RoundedBox>

      {/* HTML Annotation on Canvas */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[-0.9, 0.1, 0.3]}>
          <Html distanceFactor={7} center>
            <div className="bg-[#111C2E]/90 border border-white/10 p-3.5 rounded-2xl text-white font-sans w-[200px] shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-md">
              <div className="flex items-center space-x-1.5 pb-2 border-b border-white/10 text-[10px] text-gray-400">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                <span className="font-mono text-[#8B5CF6] font-bold">Design System 2.0</span>
              </div>
              <div className="text-xs font-bold text-white mt-2 font-display">WCAG 2.1 AA Compliant</div>
              <div className="text-[10px] text-gray-400 mt-1">Tokenized Colors &amp; Spacers</div>
              <div className="mt-2.5 flex space-x-1.5">
                <span className="w-4 h-4 rounded-md bg-[#8B5CF6] shadow-md shadow-[#8B5CF6]/50" />
                <span className="w-4 h-4 rounded-md bg-[#3B82F6] shadow-md shadow-[#3B82F6]/50" />
                <span className="w-4 h-4 rounded-md bg-[#06B6D4] shadow-md shadow-[#06B6D4]/50" />
                <span className="w-4 h-4 rounded-md bg-[#10B981] shadow-md shadow-[#10B981]/50" />
              </div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Figma Cursor Badge */}
      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <group position={[1.4, 1.2, 0.6]}>
          <Html distanceFactor={7}>
            <div className="bg-[#8B5CF6] text-white font-semibold text-xs px-3 py-1 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] flex items-center space-x-1.5">
              <span>↖ Alex (Lead UX)</span>
            </div>
          </Html>
        </group>
      </Float>

      {/* Prototype Badge */}
      <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <group position={[-1.7, -0.9, 0.5]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/95 border border-[#06B6D4]/40 px-3.5 py-2 rounded-xl text-xs font-mono text-[#22D3EE] font-bold shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              ✨ Interactive Micro-interactions
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function UiUxCanvas3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, 3, 2]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[5, -3, 3]} intensity={3.5} color="#06B6D4" />

        <UiUxMesh />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.7}
        />
      </Canvas>
    </div>
  );
}
