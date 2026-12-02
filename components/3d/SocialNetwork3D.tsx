"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ViralCluster() {
  const group = useRef<THREE.Group>(null!);

  const nodes = useMemo(() => {
    const list = [];
    for (let i = 0; i < 30; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.3 + Math.random() * 0.8;
      list.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        color: i % 3 === 0 ? "#06B6D4" : i % 3 === 1 ? "#8B5CF6" : "#3B82F6",
      });
    }
    return list;
  }, []);

  useFrame(({ mouse }, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.2;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={group}>
      {/* Central Social Core */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#8B5CF6"
          emissiveIntensity={1.8}
          metalness={0.9}
        />
      </mesh>

      {/* Viral Audience Nodes */}
      {nodes.map((node, idx) => (
        <mesh key={idx} position={[node.x, node.y, node.z]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={2.5}
          />
        </mesh>
      ))}

      {/* Orbiting Halo Ring */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Floating Engagement Tag */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[1.8, 1.2, 0.4]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#06B6D4]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="flex items-center space-x-1.5 text-[10px] text-[#22D3EE] font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-ping" />
                <span>VIRAL ENGAGEMENT</span>
              </div>
              <div className="text-xs font-bold text-white mt-0.5">3.2M+ Monthly Reach</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Shorts &bull; Reels &bull; TikTok Funnels</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Conversion Tag */}
      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <group position={[-1.8, -1.0, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">COMMUNITY RETENTION</div>
              <div className="text-xs font-bold text-white mt-0.5">18.4% Engagement Rate</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Direct DM Lead Flow</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function SocialNetwork3D() {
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

        <ViralCluster />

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
