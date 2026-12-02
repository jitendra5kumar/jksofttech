"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function PhoneMesh() {
  const phoneGroup = useRef<THREE.Group>(null!);

  useFrame(({ mouse }) => {
    if (phoneGroup.current) {
      phoneGroup.current.rotation.y = THREE.MathUtils.lerp(
        phoneGroup.current.rotation.y,
        0.35 + mouse.x * 0.4,
        0.05
      );
      phoneGroup.current.rotation.x = THREE.MathUtils.lerp(
        phoneGroup.current.rotation.x,
        0.1 - mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <group ref={phoneGroup} position={[0, 0, 0]} rotation={[0.1, 0.35, -0.05]}>
      {/* Phone Body Chassis (Polished Natural Titanium / Silver Chrome Frame) */}
      <RoundedBox args={[1.84, 3.74, 0.15]} radius={0.12} smoothness={5}>
        <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.1} />
      </RoundedBox>

      {/* Screen Glass Face (OLED display with high-contrast titanium border) */}
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[1.7, 3.58]} />
        <meshBasicMaterial color="#070B14" />
      </mesh>

      {/* Dynamic Screen UI */}
      <Html
        transform
        distanceFactor={1.95}
        position={[0, 0, 0.085]}
      >
        <div className="w-[340px] h-[710px] bg-[#070B14] text-white p-5 rounded-[36px] border border-white/10 select-none font-sans flex flex-col justify-between overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.35)] relative">
          {/* Dynamic Island / Speaker Notch */}
          <div className="w-24 h-6 bg-black rounded-full mx-auto flex items-center justify-between px-3 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-blue-500/80" />
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
          </div>

          {/* App Header */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span className="font-semibold">9:41 AM</span>
              <span className="font-mono text-[#8B5CF6] font-bold">SOFT_APP 2.0</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[#8B5CF6] font-mono uppercase tracking-wider font-bold">Mobile Experience</p>
                <h4 className="text-xl font-bold text-white font-display">Aurora Health</h4>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-sm font-bold text-[#A78BFA]">
                4.9★
              </div>
            </div>
          </div>

          {/* Simulated App Cards */}
          <div className="space-y-3 my-2">
            <div className="bg-[#111C2E]/80 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-gray-400">Biometric Auth</span>
                <span className="text-[#06B6D4] font-mono text-[10px] font-bold">VERIFIED</span>
              </div>
              <div className="text-sm font-bold text-white">FaceID Encryption</div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] w-4/5 h-full rounded-full" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20 p-3.5 rounded-2xl border border-[#8B5CF6]/30 backdrop-blur-md">
              <div className="text-[10px] text-[#8B5CF6] font-mono font-bold">REAL-TIME TELEMETRY</div>
              <div className="text-base font-black text-white mt-0.5">450k+ Active Users</div>
              <div className="text-[11px] text-gray-300 mt-1">&lt;2ms Latency WebSockets</div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-[#111C2E]/80 p-3 rounded-xl border border-white/10 backdrop-blur-md">
                <div className="text-gray-400 text-[10px]">Frame Rate</div>
                <div className="text-sm font-bold text-white">60 FPS</div>
              </div>
              <div className="bg-[#111C2E]/80 p-3 rounded-xl border border-white/10 backdrop-blur-md">
                <div className="text-gray-400 text-[10px]">Crash Free</div>
                <div className="text-sm font-bold text-[#06B6D4]">99.98%</div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-2">
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-semibold text-xs tracking-wide shadow-lg shadow-[#8B5CF6]/30">
              Download on iOS &amp; Android
            </button>
            <div className="w-24 h-1 bg-white/20 rounded-full mx-auto mt-4" />
          </div>
        </div>
      </Html>

      {/* Floating App Notif 1 */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
        <group position={[1.4, 1.2, 0.4]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/95 border border-[#8B5CF6]/40 px-3.5 py-2.5 rounded-2xl text-xs text-white shadow-[0_0_25px_rgba(139,92,246,0.35)] backdrop-blur-md whitespace-nowrap flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] animate-ping inline-block" />
              <div>
                <div className="font-bold text-white">Push Notification</div>
                <div className="text-[10px] text-gray-400">Instant Sync Delivered</div>
              </div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Floating App Notif 2 */}
      <Float speed={2.6} rotationIntensity={0.3} floatIntensity={0.5}>
        <group position={[-1.5, -1.0, 0.3]}>
          <Html distanceFactor={7}>
            <div className="bg-[#111C2E]/95 border border-[#06B6D4]/40 px-3.5 py-2.5 rounded-2xl text-xs text-white shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md whitespace-nowrap">
              <div className="font-bold text-[#A78BFA]">React Native + Swift</div>
              <div className="text-[10px] text-gray-400">Zero Jank 60fps Native</div>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

export default function Phone3D() {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 10, 6]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-6, 2, 2]} intensity={3.5} color="#8B5CF6" />
        <pointLight position={[6, -4, 2]} intensity={3.5} color="#06B6D4" />

        <PhoneMesh />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.6}
        />
      </Canvas>
    </div>
  );
}
