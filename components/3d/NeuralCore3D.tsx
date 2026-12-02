"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function SynapseCore() {
  const group = useRef<THREE.Group>(null!);

  const { nodePositions } = useMemo(() => {
    const pos = [];
    for (let i = 0; i < 48; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6 + Math.random() * 0.3;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      pos.push(new THREE.Vector3(x, y, z));
    }
    return { nodePositions: pos };
  }, []);

  useFrame(({ mouse }, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.25;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={group}>
      {/* Central Glowing AI Nucleus */}
      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#8B5CF6"
          emissiveIntensity={1.8}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Orbiting Synapse Nodes */}
      {nodePositions.map((pt, idx) => (
        <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#8B5CF6" : "#06B6D4"}
            emissive={idx % 2 === 0 ? "#8B5CF6" : "#06B6D4"}
            emissiveIntensity={2.8}
          />
        </mesh>
      ))}

      {/* Outer Holographic Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#3B82F6"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Floating LLM Badge */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[2.1, 1.2, 0.4]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">ENTERPRISE RAG</div>
              <div className="text-xs font-bold text-white mt-0.5">Private LLM Copilots</div>
              <div className="text-[10px] text-[#06B6D4] font-mono mt-0.5">Sub-50ms Inference</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Automation Badge */}
      <Float speed={2.4} rotationIntensity={0.25} floatIntensity={0.4}>
        <group position={[-2.1, -1.0, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#06B6D4]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#22D3EE] font-mono font-bold">AUTONOMOUS WORKFLOWS</div>
              <div className="text-xs font-bold text-white mt-0.5">Cut 70% Repetitive Ops</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Vector Embeddings Pinecone</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function NeuralCore3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5.0], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -4, 3]} intensity={3.5} color="#06B6D4" />

        <SynapseCore />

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
