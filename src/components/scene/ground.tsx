"use client";

import { Plane } from "@react-three/drei";

interface GroundProps {
  size?: number;
  color?: string;
}

/**
 * Simple ground plane for the scene
 * Uses Drei's Plane helper for a cleaner API
 */
export function Ground({ size = 50, color = "#1a1a1a" }: GroundProps) {
  return (
    <Plane
      args={[size, size]}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
    >
      <meshStandardMaterial color={color} />
    </Plane>
  );
}
