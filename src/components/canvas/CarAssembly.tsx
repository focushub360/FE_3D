import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

export interface CarAssemblyHandle {
  setExplosionProgress: (progress: number) => void;
  setWireframeMode: (enabled: boolean) => void;
  setAssemblePosition: (x: number, y: number, z: number) => void;
  setAssemblyRotationY: (rotY: number) => void;
  masterGroup: THREE.Group | null;
}

export const CarAssembly = forwardRef<CarAssemblyHandle, { wireframe?: boolean }>((props, ref) => {
  const masterGroupRef = useRef<THREE.Group>(null);

  // Sub-assembly refs for local axis explosion
  const engineRef = useRef<THREE.Group>(null);
  const transRef = useRef<THREE.Group>(null);
  const frontAxleRef = useRef<THREE.Group>(null);
  const rearAxleRef = useRef<THREE.Group>(null);
  const exhaustRef = useRef<THREE.Group>(null);

  // Materials refs for wireframe interpolation
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  const registerMaterial = (mat: THREE.MeshStandardMaterial) => {
    if (!materialsRef.current.includes(mat)) {
      materialsRef.current.push(mat);
    }
    return mat;
  };

  useImperativeHandle(ref, () => ({
    masterGroup: masterGroupRef.current,
    setExplosionProgress: (p: number) => {
      // p: 0 (assembled) -> 1 (fully exploded along local vectors)
      if (engineRef.current) {
        engineRef.current.position.set(0, p * 1.8, 0);
      }
      if (transRef.current) {
        transRef.current.position.set(0, -p * 1.2, -p * 0.7);
      }
      if (frontAxleRef.current) {
        frontAxleRef.current.position.set(-p * 0.4, 0, p * 2.2);
      }
      if (rearAxleRef.current) {
        rearAxleRef.current.position.set(p * 0.4, 0, -p * 2.4);
      }
      if (exhaustRef.current) {
        exhaustRef.current.position.set(p * 1.6, -p * 0.4, 0);
      }
    },
    setWireframeMode: (enabled: boolean) => {
      materialsRef.current.forEach((mat) => {
        mat.wireframe = enabled;
        mat.color = enabled ? new THREE.Color(0x06b6d4) : mat.userData.originalColor;
        mat.emissive = enabled ? new THREE.Color(0x083344) : new THREE.Color(0x000000);
      });
    },
    setAssemblePosition: (x: number, y: number, z: number) => {
      if (masterGroupRef.current) {
        masterGroupRef.current.position.set(x, y, z);
      }
    },
    setAssemblyRotationY: (rotY: number) => {
      if (masterGroupRef.current) {
        masterGroupRef.current.rotation.y = rotY;
      }
    },
  }));

  // PBR Automotive Materials
  const engineMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x475569, // brushed titanium / cast alloy
      roughness: 0.25,
      metalness: 0.85,
      userData: { originalColor: new THREE.Color(0x475569) },
    })
  );

  const cylinderHeadMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x64748b, // satin aluminum
      roughness: 0.15,
      metalness: 0.9,
      userData: { originalColor: new THREE.Color(0x64748b) },
    })
  );

  const transMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x334155, // dark cast iron / magnesium
      roughness: 0.4,
      metalness: 0.7,
      userData: { originalColor: new THREE.Color(0x334155) },
    })
  );

  const caliperMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xdc2626, // high-gloss Brembo red
      roughness: 0.1,
      metalness: 0.35,
      userData: { originalColor: new THREE.Color(0xdc2626) },
    })
  );

  const discMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // cross-drilled carbon ceramic
      roughness: 0.2,
      metalness: 0.95,
      userData: { originalColor: new THREE.Color(0x94a3b8) },
    })
  );

  const chromeMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // polished chrome springs & shafts
      roughness: 0.05,
      metalness: 0.98,
      userData: { originalColor: new THREE.Color(0xf1f5f9) },
    })
  );

  const exhaustMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8, // heat-treated titanium blue
      roughness: 0.2,
      metalness: 0.9,
      userData: { originalColor: new THREE.Color(0x38bdf8) },
    })
  );

  return (
    <group ref={masterGroupRef} position={[0, -0.3, 0]}>
      {/* 1. CENTRAL V6 TWIN-TURBO ENGINE SUB-ASSEMBLY */}
      <group ref={engineRef}>
        {/* Engine Block Main Casing */}
        <mesh position={[0, 0.4, 0]} material={engineMat} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.7, 1.4]} />
        </mesh>

        {/* Cylinder Heads (V-Configuration 60 degrees) */}
        <mesh position={[-0.45, 0.75, 0]} rotation={[0, 0, -0.4]} material={cylinderHeadMat} castShadow>
          <boxGeometry args={[0.55, 0.35, 1.35]} />
        </mesh>
        <mesh position={[0.45, 0.75, 0]} rotation={[0, 0, 0.4]} material={cylinderHeadMat} castShadow>
          <boxGeometry args={[0.55, 0.35, 1.35]} />
        </mesh>

        {/* Carbon Intake Plenum on top */}
        <mesh position={[0, 1.02, 0]} material={transMat} castShadow>
          <boxGeometry args={[0.65, 0.22, 1.1]} />
        </mesh>

        {/* Twin Turbochargers (Left & Right) */}
        <mesh position={[-0.75, 0.35, -0.2]} rotation={[0, Math.PI / 2, 0]} material={chromeMat} castShadow>
          <torusGeometry args={[0.2, 0.09, 16, 32]} />
        </mesh>
        <mesh position={[0.75, 0.35, -0.2]} rotation={[0, Math.PI / 2, 0]} material={chromeMat} castShadow>
          <torusGeometry args={[0.2, 0.09, 16, 32]} />
        </mesh>

        {/* Crankshaft Pulley & Timing Belt Drive */}
        <mesh position={[0, 0.25, 0.74]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.22, 0.22, 0.08, 32]} />
        </mesh>
        <mesh position={[0, 0.65, 0.74]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.15, 0.15, 0.06, 32]} />
        </mesh>
      </group>

      {/* 2. DUAL-CLUTCH TRANSMISSION & DRIVESHAFT */}
      <group ref={transRef}>
        {/* Bellhousing / Gearbox */}
        <mesh position={[0, 0.35, -1.1]} rotation={[Math.PI / 2, 0, 0]} material={transMat} castShadow>
          <cylinderGeometry args={[0.42, 0.32, 1.0, 32]} />
        </mesh>

        {/* Mechatronics Control Module */}
        <mesh position={[0, 0.55, -1.1]} material={cylinderHeadMat} castShadow>
          <boxGeometry args={[0.4, 0.2, 0.6]} />
        </mesh>

        {/* Carbon Fiber Driveshaft Torque Tube */}
        <mesh position={[0, 0.25, -2.1]} rotation={[Math.PI / 2, 0, 0]} material={engineMat}>
          <cylinderGeometry args={[0.07, 0.07, 1.2, 24]} />
        </mesh>
      </group>

      {/* 3. FRONT AXLE, SUSPENSION & BRAKES */}
      <group ref={frontAxleRef}>
        {/* Front Structural Subframe Crossmember */}
        <mesh position={[0, 0.05, 1.4]} material={engineMat} castShadow>
          <boxGeometry args={[2.0, 0.12, 0.4]} />
        </mesh>

        {/* Electric Steering Rack */}
        <mesh position={[0, 0.15, 1.25]} rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.8, 16]} />
        </mesh>

        {/* Left Double Wishbone Suspension */}
        <mesh position={[-1.15, 0.2, 1.4]} rotation={[0, 0, -0.2]} material={chromeMat}>
          <cylinderGeometry args={[0.03, 0.03, 0.55, 16]} />
        </mesh>
        <mesh position={[-1.15, -0.05, 1.4]} rotation={[0, 0, 0.2]} material={chromeMat}>
          <cylinderGeometry args={[0.03, 0.03, 0.55, 16]} />
        </mesh>
        {/* Left Coilover Spring */}
        <mesh position={[-1.0, 0.35, 1.4]} rotation={[0, 0, -0.15]} material={chromeMat}>
          <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        </mesh>
        {/* Left Brake Rotor & Red Caliper */}
        <mesh position={[-1.45, 0.15, 1.4]} rotation={[0, 0, Math.PI / 2]} material={discMat}>
          <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        </mesh>
        <mesh position={[-1.45, 0.35, 1.4]} material={caliperMat} castShadow>
          <boxGeometry args={[0.16, 0.25, 0.35]} />
        </mesh>

        {/* Right Double Wishbone Suspension */}
        <mesh position={[1.15, 0.2, 1.4]} rotation={[0, 0, 0.2]} material={chromeMat}>
          <cylinderGeometry args={[0.03, 0.03, 0.55, 16]} />
        </mesh>
        <mesh position={[1.15, -0.05, 1.4]} rotation={[0, 0, -0.2]} material={chromeMat}>
          <cylinderGeometry args={[0.03, 0.03, 0.55, 16]} />
        </mesh>
        {/* Right Coilover Spring */}
        <mesh position={[1.0, 0.35, 1.4]} rotation={[0, 0, 0.15]} material={chromeMat}>
          <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        </mesh>
        {/* Right Brake Rotor & Red Caliper */}
        <mesh position={[1.45, 0.15, 1.4]} rotation={[0, 0, Math.PI / 2]} material={discMat}>
          <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        </mesh>
        <mesh position={[1.45, 0.35, 1.4]} material={caliperMat} castShadow>
          <boxGeometry args={[0.16, 0.25, 0.35]} />
        </mesh>
      </group>

      {/* 4. REAR AXLE, DIFFERENTIAL & REAR BRAKES */}
      <group ref={rearAxleRef}>
        {/* Rear Electronic Limited Slip Differential (eLSD) */}
        <mesh position={[0, 0.22, -2.8]} rotation={[Math.PI / 2, 0, 0]} material={transMat} castShadow>
          <cylinderGeometry args={[0.3, 0.25, 0.5, 32]} />
        </mesh>

        {/* Rear Tubular Subframe */}
        <mesh position={[0, 0.15, -2.8]} material={engineMat} castShadow>
          <boxGeometry args={[2.0, 0.1, 0.45]} />
        </mesh>

        {/* Left & Right Half-Shafts */}
        <mesh position={[-0.7, 0.22, -2.8]} rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
          <cylinderGeometry args={[0.035, 0.035, 0.95, 16]} />
        </mesh>
        <mesh position={[0.7, 0.22, -2.8]} rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
          <cylinderGeometry args={[0.035, 0.035, 0.95, 16]} />
        </mesh>

        {/* Left Rear Brake Rotor & Caliper */}
        <mesh position={[-1.45, 0.22, -2.8]} rotation={[0, 0, Math.PI / 2]} material={discMat}>
          <cylinderGeometry args={[0.38, 0.38, 0.045, 32]} />
        </mesh>
        <mesh position={[-1.45, 0.4, -2.8]} material={caliperMat} castShadow>
          <boxGeometry args={[0.15, 0.2, 0.3]} />
        </mesh>

        {/* Right Rear Brake Rotor & Caliper */}
        <mesh position={[1.45, 0.22, -2.8]} rotation={[0, 0, Math.PI / 2]} material={discMat}>
          <cylinderGeometry args={[0.38, 0.38, 0.045, 32]} />
        </mesh>
        <mesh position={[1.45, 0.4, -2.8]} material={caliperMat} castShadow>
          <boxGeometry args={[0.15, 0.2, 0.3]} />
        </mesh>
      </group>

      {/* 5. TITANIUM EXHAUST SYSTEM & TAILPIPES */}
      <group ref={exhaustRef}>
        {/* Equal-length header pipes from manifolds */}
        <mesh position={[-0.45, -0.05, -0.8]} rotation={[0.4, 0, 0]} material={exhaustMat}>
          <cylinderGeometry args={[0.06, 0.06, 1.2, 16]} />
        </mesh>
        <mesh position={[0.45, -0.05, -0.8]} rotation={[0.4, 0, 0]} material={exhaustMat}>
          <cylinderGeometry args={[0.06, 0.06, 1.2, 16]} />
        </mesh>

        {/* Central dual exhaust tubing running rearward */}
        <mesh position={[-0.25, -0.05, -2.1]} rotation={[Math.PI / 2, 0, 0]} material={exhaustMat}>
          <cylinderGeometry args={[0.055, 0.055, 1.4, 16]} />
        </mesh>
        <mesh position={[0.25, -0.05, -2.1]} rotation={[Math.PI / 2, 0, 0]} material={exhaustMat}>
          <cylinderGeometry args={[0.055, 0.055, 1.4, 16]} />
        </mesh>

        {/* Dual Rear Muffler Canisters & Polished Tips */}
        <mesh position={[-0.4, 0.05, -3.3]} rotation={[Math.PI / 2, 0, 0]} material={exhaustMat} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.6, 24]} />
        </mesh>
        <mesh position={[0.4, 0.05, -3.3]} rotation={[Math.PI / 2, 0, 0]} material={exhaustMat} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.6, 24]} />
        </mesh>

        {/* Quad Exhaust Tips */}
        <mesh position={[-0.48, 0.05, -3.65]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.06, 0.06, 0.15, 24]} />
        </mesh>
        <mesh position={[-0.32, 0.05, -3.65]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.06, 0.06, 0.15, 24]} />
        </mesh>
        <mesh position={[0.32, 0.05, -3.65]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.06, 0.06, 0.15, 24]} />
        </mesh>
        <mesh position={[0.48, 0.05, -3.65]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
          <cylinderGeometry args={[0.06, 0.06, 0.15, 24]} />
        </mesh>
      </group>
    </group>
  );
});
