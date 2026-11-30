import React, { Suspense, forwardRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { CarAssembly, CarAssemblyHandle } from './CarAssembly';
import { CameraRig, CameraRigHandle } from './CameraRig';
import { Hotspots } from './Hotspots';
import { HotspotItem } from '../../types';

interface SceneProps {
  hotspotsVisible?: boolean;
  selectedHotspot?: HotspotItem | null;
  onSelectHotspot?: (item: HotspotItem | null) => void;
  cameraRigRef?: React.MutableRefObject<CameraRigHandle | null>;
}

export const Scene = forwardRef<CarAssemblyHandle, SceneProps>((props, ref) => {
  const { hotspotsVisible = false, selectedHotspot, onSelectHotspot, cameraRigRef } = props;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        dpr={[1, 1.5]} // Optimized DPR for smooth 60fps on integrated and mobile GPUs
        camera={{ fov: 42, position: [0, 1.2, 5.5], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          {/* Studio Lighting Hierarchy */}
          <ambientLight intensity={0.9} />

          {/* Key Studio Light */}
          <directionalLight
            position={[8, 12, 6]}
            intensity={2.2}
          />

          {/* Cyan/Blue Rim Light from rear for luxury edge definition */}
          <directionalLight position={[-8, 4, -8]} intensity={1.8} color="#06b6d4" />
          <directionalLight position={[0, -5, 0]} intensity={0.5} color="#3b82f6" />

          {/* Procedural PBR Automotive Powertrain & Chassis Model */}
          <CarAssembly ref={ref} />

          {/* 3D Hotspots on Exploded Sub-assemblies */}
          <Hotspots
            visible={hotspotsVisible}
            selectedHotspot={selectedHotspot}
            onSelectHotspot={onSelectHotspot}
          />

          {/* Ground Soft Contact Shadow */}
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.65}
            scale={10}
            blur={2.5}
            far={4}
            color="#0f172a"
          />

          {/* Smooth Camera Rig with Parallax Tilt */}
          <CameraRig rigRef={cameraRigRef} />
        </Suspense>
      </Canvas>
    </div>
  );
});
