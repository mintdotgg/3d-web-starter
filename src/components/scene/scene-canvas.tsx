"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

interface SceneCanvasProps {
  children: React.ReactNode;
  camera?: {
    position?: [number, number, number];
    fov?: number;
  };
}

/**
 * Reusable Canvas wrapper with common defaults
 * - Sets up shadows
 * - Provides Suspense boundary for async model loading
 * - Configures camera with sensible defaults
 */
export function SceneCanvas({
  children,
  camera = { position: [0, 5, 10], fov: 50 },
}: SceneCanvasProps) {
  return (
    <Canvas
      shadows
      camera={camera}
      style={{ background: "#1a1a1a" }}
    >
      <Suspense fallback={null}>
        {/* Ambient light for base illumination */}
        <ambientLight intensity={0.5} />

        {/* Directional light for shadows */}
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />

        {children}
      </Suspense>
    </Canvas>
  );
}
