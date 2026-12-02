"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function ServerRack() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        -0.3 + mouse.x * 0.4,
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
    <group ref={group} rotation={[0.15, -0.3, 0]}>
      {/* Server Tower Casing */}
      <RoundedBox args={[2.2, 3.4, 1.8]} radius={0.08} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0F172A" metalness={0.92} roughness={0.15} />
      </RoundedBox>

      {/* Server Blades with LED lights */}
      {[-1.1, -0.55, 0, 0.55, 1.1].map((y, idx) => (
        <group key={idx} position={[0, y, 0.91]}>
          <mesh>
            <planeGeometry args={[1.9, 0.45]} />
            <meshStandardMaterial color="#111C2E" roughness={0.3} metalness={0.8} />
          </mesh>

          {/* Glowing LEDs */}
          {[-0.7, -0.5, -0.3, -0.1, 0.1].map((x, lIdx) => (
            <mesh key={lIdx} position={[x, 0, 0.01]}>
              <circleGeometry args={[0.025, 16]} />
              <meshStandardMaterial
                color={lIdx % 2 === 0 ? "#10B981" : "#06B6D4"}
                emissive={lIdx % 2 === 0 ? "#10B981" : "#06B6D4"}
                emissiveIntensity={2.5}
              />
            </mesh>
          ))}

          {/* Activity status bar */}
          <mesh position={[0.5, 0, 0.01]}>
            <planeGeometry args={[0.4, 0.04]} />
            <meshStandardMaterial
              color="#8B5CF6"
              emissive="#8B5CF6"
              emissiveIntensity={2}
            />
          </mesh>
        </group>
      ))}

      {/* Floating Microservices Tag 1 */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
        <group position={[1.8, 1.2, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#06B6D4]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#22D3EE] font-mono font-bold">DISTRIBUTED CLOUD</div>
              <div className="text-xs font-bold text-white mt-0.5">99.99% Uptime SLA</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-0.5">&lt;8ms P99 Latency</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Microservices Tag 2 */}
      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.5}>
        <group position={[-1.9, -0.8, 0.6]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">DOCKER &amp; K8S</div>
              <div className="text-xs font-bold text-white mt-0.5">Auto-Scaling Nodes</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Elastic PostgreSQL Cluster</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function CloudServer3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#06B6D4" />
        <pointLight position={[6, -4, 3]} intensity={3.5} color="#8B5CF6" />

        <ServerRack />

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
