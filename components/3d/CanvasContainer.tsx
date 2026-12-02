"use client";

import React, { Suspense, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";

interface CanvasContainerProps {
  children: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
}

export function CanvasContainer({
  children,
  className = "w-full h-full",
  cameraPosition = [0, 0, 5],
  fov = 45,
}: CanvasContainerProps) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: cameraPosition, fov }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-10, -5, -5]} intensity={1} color="#FF5E1E" />
          <pointLight position={[5, -5, 5]} intensity={1} color="#8B5CF6" />
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
