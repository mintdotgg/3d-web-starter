"use client";

import { KeyboardControls } from "@react-three/drei";
import { SceneCanvas } from "@/components/scene/scene-canvas";
import { Ground } from "@/components/scene/ground";
import { PlayerController } from "@/components/player/player-controller";
import { ControlsHelp } from "@/components/ui/controls-help";
import { BackButton } from "@/components/ui/back-button";
import { KEYBOARD_MAP } from "@/constants/controls";

/**
 * Interactive Playground
 *
 * This example adds:
 * - WASD keyboard controls
 * - Player movement
 * - Third-person camera follow
 */
export default function PlaygroundPage() {
  return (
    <div className="h-screen w-screen relative">
      {/* KeyboardControls wraps the Canvas to capture key events */}
      <KeyboardControls map={KEYBOARD_MAP}>
        <SceneCanvas camera={{ position: [0, 5, 10], fov: 50 }}>
          <PlayerController
            modelUrl="/models/MellowPeach.glb"
            speed={4}
            runMultiplier={2}
          />
          <Ground size={100} color="#1a1a1a" />
          <gridHelper args={[100, 100, "#222", "#1a1a1a"]} />
        </SceneCanvas>
      </KeyboardControls>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[10000]">
        <div className="absolute top-4 left-4 pointer-events-auto">
          <BackButton />
        </div>

        <div className="absolute bottom-4 left-4 pointer-events-auto">
          <ControlsHelp />
        </div>
      </div>
    </div>
  );
}
