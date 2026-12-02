"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AbstractSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x += delta * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.25;
      ringRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group>
      {/* 3D Iridescent Hologram Sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 3]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#06B6D4"
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.9}
          wireframe
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial
          color="#0B1220"
          emissive="#8B5CF6"
          emissiveIntensity={1.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Orbiting Ring */}
      <group ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <mesh>
          <torusGeometry args={[2.0, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={2.5}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function CtaSphere3D() {
  return (
    <div className="absolute -right-16 -top-16 w-80 h-80 sm:w-96 sm:h-96 pointer-events-none opacity-60 sm:opacity-90 z-0">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 8, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-4, 4, 2]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[4, -4, 2]} intensity={3.5} color="#06B6D4" />
        <AbstractSphere />
      </Canvas>
    </div>
  );
}
