import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface CameraRigHandle {
  setCameraTarget: (pos: [number, number, number], lookAt: [number, number, number]) => void;
  setParallaxEnabled: (enabled: boolean) => void;
}

interface CameraRigProps {
  rigRef?: React.MutableRefObject<CameraRigHandle | null>;
}

export const CameraRig: React.FC<CameraRigProps> = ({ rigRef }) => {
  const { camera } = useThree();

  const targetPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.2, 5.5));
  const targetLookAt = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const currentLookAt = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isParallaxEnabled = useRef(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (rigRef) {
      rigRef.current = {
        setCameraTarget: (pos, lookAt) => {
          targetPos.current.set(pos[0], pos[1], pos[2]);
          targetLookAt.current.set(lookAt[0], lookAt[1], lookAt[2]);
        },
        setParallaxEnabled: (enabled) => {
          isParallaxEnabled.current = enabled;
        },
      };
    }
  }, [rigRef]);

  useFrame((_, delta) => {
    // Parallax delta offset
    const parallaxX = isParallaxEnabled.current ? mouse.current.x * 0.35 : 0;
    const parallaxY = isParallaxEnabled.current ? mouse.current.y * 0.2 : 0;

    const desiredX = targetPos.current.x + parallaxX;
    const desiredY = targetPos.current.y + parallaxY;
    const desiredZ = targetPos.current.z;

    // Smooth lerp camera position
    const lerpFactor = Math.min(1, delta * 3.5);
    camera.position.x += (desiredX - camera.position.x) * lerpFactor;
    camera.position.y += (desiredY - camera.position.y) * lerpFactor;
    camera.position.z += (desiredZ - camera.position.z) * lerpFactor;

    // Smooth lerp lookAt
    currentLookAt.current.lerp(targetLookAt.current, lerpFactor);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
