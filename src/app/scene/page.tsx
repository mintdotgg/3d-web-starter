"use client";

import { OrbitControls } from "@react-three/drei";
import { SceneCanvas } from "@/components/scene/scene-canvas";
import { Model } from "@/components/scene/model";
import { Ground } from "@/components/scene/ground";
import { BackButton } from "@/components/ui/back-button";

/**
 * Basic 3D Scene Example
 *
 * This is the simplest 3D example:
 * - Load a GLB model
 * - OrbitControls for camera rotation (drag to rotate, scroll to zoom)
 * - Basic lighting setup
 */
export default function ScenePage() {
  return (
    <div className="h-screen w-screen relative">
      {/* 3D Canvas */}
      <SceneCanvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={10}
          target={[0, 1, 0]}
        />
        <Model url="/models/MellowPeach.glb" scale={1} position={[0, 0, 0]} />
        <Ground />
      </SceneCanvas>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[10000]">
        <div className="absolute top-4 left-4 pointer-events-auto">
          <BackButton />
        </div>

        <div className="absolute bottom-4 left-4 pointer-events-auto">
          <div className="p-4 bg-black/40 backdrop-blur-sm rounded-xl">
            <p className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
              Controls
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="text-white/70">Drag</span>
                <span className="text-white/40">Rotate view</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white/70">Scroll</span>
                <span className="text-white/40">Zoom in/out</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
