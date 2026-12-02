"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function SeoCurve() {
  const lineRef = useRef<THREE.Line>(null!);

  const { points, lineGeometry } = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60) * 4 - 2;
      // Exponential growth curve
      const y = Math.pow((i / 60), 2.2) * 2.8 - 1.2;
      const z = Math.sin(i * 0.15) * 0.3;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    return { points: pts, lineGeometry: geom };
  }, []);

  useFrame((_, delta) => {
    if (lineRef.current) {
      lineRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      {/* 3D Tube or line */}
      {/* @ts-ignore */}
      <line ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#10B981" linewidth={3} />
      </line>

      {/* Data Spheres along the curve */}
      {points.filter((_, idx) => idx % 8 === 0).map((pt, idx) => (
        <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color={idx === 7 ? "#8B5CF6" : "#10B981"}
            emissive={idx === 7 ? "#8B5CF6" : "#10B981"}
            emissiveIntensity={2.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function SeoMesh() {
  const group = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        0.3 + mouse.x * 0.4,
        0.05
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.1 - mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={group} rotation={[0.1, 0.3, 0]}>
      {/* Ground Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]}>
        <planeGeometry args={[4.5, 4.5, 12, 12]} />
        <meshStandardMaterial color="#8B5CF6" wireframe transparent opacity={0.25} />
      </mesh>

      {/* The organic growth curve */}
      <SeoCurve />

      {/* Floating Google #1 Badge */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
        <group position={[1.8, 1.4, 0]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/90 border border-emerald-500/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(16,185,129,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-xs text-emerald-400 font-bold">#1 GOOGLE RANKING</span>
              </div>
              <div className="text-xs text-gray-300 font-medium mt-1">High-Intent Keyword Cluster</div>
              <div className="text-[10px] text-gray-400 font-mono mt-0.5">CTR: 36.4% &bull; KD: 78</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Audit Card */}
      <Float speed={2.5} rotationIntensity={0.15} floatIntensity={0.5}>
        <group position={[-1.7, 0.4, 0.4]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/90 border border-[#8B5CF6]/40 p-3.5 rounded-2xl text-white font-sans shadow-[0_0_35px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">TECHNICAL SEO HEALTH</div>
              <div className="text-xl font-black text-white mt-0.5">100 / 100 Score</div>
              <div className="text-[10px] text-gray-400 mt-0.5">0 Crawl Errors &bull; Core Web Vitals Pass</div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating Backlink Signal */}
      <Float speed={3} rotationIntensity={0.25} floatIntensity={0.4}>
        <group position={[0.2, -0.6, 1.2]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/95 border border-[#06B6D4]/40 px-3.5 py-2 rounded-xl text-xs font-mono text-[#22D3EE] font-bold shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              🔗 DR 82 Authority Backlinks
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function SeoAnalytics3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0.5, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 12, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, 4, 2]} intensity={3.5} color="#10B981" />
        <pointLight position={[5, -3, 3]} intensity={3.5} color="#8B5CF6" />

        <SeoMesh />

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
