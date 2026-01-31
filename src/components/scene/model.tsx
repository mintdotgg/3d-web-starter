"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo, forwardRef } from "react";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";

interface ModelProps {
  url: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

/**
 * Loads and displays a GLB/GLTF model
 * Uses SkeletonUtils.clone() to allow multiple instances with independent animations
 */
export const Model = forwardRef<THREE.Group, ModelProps>(function Model(
  { url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] },
  ref
) {
  const { scene } = useGLTF(url);

  // Clone the scene so each instance can have its own animations
  // This is important when you have multiple characters in a scene
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  return (
    <primitive
      ref={ref}
      object={clone}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
});

// Preload the model for faster initial render
Model.displayName = "Model";
