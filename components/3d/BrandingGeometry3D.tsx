"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function KineticBrandMonogram() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.4;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.35,
        0.05
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        -mouse.x * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={group}>
      {/* Outer Icosahedron Wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.6}
          emissive="#8B5CF6"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Inner Chromatic Solid Polyhedron */}
      <mesh>
        <dodecahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#0B1220"
          metalness={0.95}
          roughness={0.1}
          emissive="#8B5CF6"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Orbiting Brand Ring */}
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.1, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={2.5}
        />
      </mesh>

      {/* Floating Identity Tag */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[1.8, 1.2, 0.4]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">ICONIC VISUAL IDENTITY</div>
              <div className="text-xs font-bold text-white mt-0.5">3D Brand Motion &amp; Systems</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Vector Assets &bull; Typography Guides</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Prestige Tag */}
      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <group position={[-1.8, -1.0, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#06B6D4]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#22D3EE] font-mono font-bold">DISTINCTIVE POSITIONING</div>
              <div className="text-xs font-bold text-white mt-0.5">+115% Brand Recall</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Premium Perceived Value</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function BrandingGeometry3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -4, 3]} intensity={3.5} color="#06B6D4" />

        <KineticBrandMonogram />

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
