"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { Model } from "@/components/scene/model";
import type { Controls } from "@/constants/controls";

interface PlayerControllerProps {
  modelUrl: string;
  speed?: number;
  runMultiplier?: number;
}

/**
 * Simple WASD player controller without physics
 *
 * This demonstrates:
 * - Reading keyboard input with useKeyboardControls
 * - Moving an object with useFrame
 * - Third-person camera follow
 *
 * For physics-based movement, you'd add @react-three/rapier
 */
export function PlayerController({
  modelUrl,
  speed = 3,
  runMultiplier = 2,
}: PlayerControllerProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Get keyboard state from drei's KeyboardControls
  const [, getKeys] = useKeyboardControls<keyof Controls>();

  // Movement direction vector (reused each frame)
  const moveDirection = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Get current key states
    const { forward, backward, left, right, run } = getKeys();

    // Calculate movement direction
    moveDirection.current.set(0, 0, 0);
    if (forward) moveDirection.current.z -= 1;
    if (backward) moveDirection.current.z += 1;
    if (left) moveDirection.current.x -= 1;
    if (right) moveDirection.current.x += 1;

    // Normalize so diagonal movement isn't faster
    if (moveDirection.current.length() > 0) {
      moveDirection.current.normalize();

      // Apply speed (faster when running)
      const currentSpeed = run ? speed * runMultiplier : speed;
      moveDirection.current.multiplyScalar(currentSpeed * delta);

      // Move the player
      groupRef.current.position.add(moveDirection.current);

      // Rotate player to face movement direction
      const angle = Math.atan2(moveDirection.current.x, moveDirection.current.z);
      groupRef.current.rotation.y = angle;
    }

    // Third-person camera follow
    const cameraOffset = new THREE.Vector3(0, 3, 5);
    const playerPos = groupRef.current.position;
    const targetCameraPos = playerPos.clone().add(cameraOffset);

    // Smooth camera movement
    state.camera.position.lerp(targetCameraPos, 5 * delta);
    state.camera.lookAt(playerPos.x, playerPos.y + 1, playerPos.z);
  });

  return (
    <group ref={groupRef}>
      <Model url={modelUrl} scale={1} />
    </group>
  );
}
