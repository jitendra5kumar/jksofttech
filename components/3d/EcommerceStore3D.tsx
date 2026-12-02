"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ShoppingScene() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        0.35 + mouse.x * 0.4,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.2 - mouse.y * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={group} rotation={[0.2, 0.35, 0]}>
      {/* Product Display Pedestal (Dark Obsidian & Titanium) */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[1.8, 2.0, 0.4, 32]} />
        <meshStandardMaterial color="#0F172A" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Glowing Neon Ring around Pedestal */}
      <mesh position={[0, -1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={2.8}
        />
      </mesh>

      {/* Procedural 3D Luxury Watch / Product Case floating above */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <group position={[0, 0.2, 0]}>
          <mesh>
            <cylinderGeometry args={[0.9, 0.9, 0.3, 32]} />
            <meshStandardMaterial color="#0B1220" metalness={0.95} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.78, 0.78, 0.05, 32]} />
            <meshStandardMaterial color="#111C2E" roughness={0.2} />
          </mesh>
          {/* Bezel ring */}
          <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.82, 0.04, 16, 32]} />
            <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={2.2} />
          </mesh>
        </group>
      </Float>

      {/* Floating 1-Click Checkout Badge */}
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[1.7, 1.0, 0.5]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] text-[#8B5CF6] font-mono font-bold">1-CLICK CHECKOUT</span>
              </div>
              <div className="text-xs font-bold text-white mt-1 font-display">Stripe &amp; Apple Pay Active</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">Average Order Value: +44%</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Inventory Badge */}
      <Float speed={2.2} rotationIntensity={0.3} floatIntensity={0.4}>
        <group position={[-1.8, -0.2, 0.6]}>
          <Html distanceFactor={8}>
            <div className="bg-[#111C2E]/90 border border-[#06B6D4]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#22D3EE] font-mono font-bold">HEADLESS SHOPIFY PLUS</div>
              <div className="text-xs font-bold text-white mt-0.5 font-display">Instant Faceted Search</div>
              <div className="text-[10px] text-[#06B6D4] font-mono mt-0.5 font-semibold">99/100 Mobile Speed</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function EcommerceStore3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 4, 3]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -4, 3]} intensity={3.5} color="#06B6D4" />

        <ShoppingScene />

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
