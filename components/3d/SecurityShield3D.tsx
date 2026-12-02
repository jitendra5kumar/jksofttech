"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ShieldMesh() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        mouse.x * 0.4,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={group}>
      {/* 3D Shield Crest Core (Emerald and Chrome Wireframe) */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[1.5, 2]} />
        <meshStandardMaterial
          color="#064E3B"
          emissive="#10B981"
          emissiveIntensity={1.8}
          roughness={0.2}
          metalness={0.9}
          wireframe
        />
      </mesh>

      {/* Inner Glowing Defense Orb */}
      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color="#070B14"
          emissive="#10B981"
          emissiveIntensity={1.5}
          metalness={0.9}
        />
      </mesh>

      {/* Orbiting Firewall Ring */}
      <mesh rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[2.0, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={2.5}
        />
      </mesh>

      {/* Floating 24/7 SLA Badge */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[1.8, 1.2, 0.4]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-emerald-500/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(16,185,129,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] text-emerald-400 font-mono font-bold">24/7 UPTIME SHIELD</span>
              </div>
              <div className="text-xs font-bold text-white mt-0.5">99.99% Uptime Verified</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Real-Time Threat Prevention</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Daily Backups Badge */}
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <group position={[-1.8, -1.0, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">ENCRYPTED CLOUD BACKUPS</div>
              <div className="text-xs font-bold text-white mt-0.5">1-Click Disaster Recovery</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">15-Min Critical SLA Response</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function SecurityShield3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#10B981" />
        <pointLight position={[6, -4, 3]} intensity={3.5} color="#8B5CF6" />

        <ShieldMesh />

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
