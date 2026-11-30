import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

export interface CarAssemblyHandle {
  setLifecycleStage: (stageProgress: number) => void; // 0 = BIW, 1 = Powertrain, 2 = CMM, 3 = Painted Body, 4 = Showroom
  setExplosionProgress: (progress: number) => void;
  setWireframeMode: (enabled: boolean) => void;
  setAssemblePosition: (x: number, y: number, z: number) => void;
  setAssemblyRotationY: (rotY: number) => void;
  setBodyShellOpacity: (opacity: number) => void;
  setHeadlights: (active: boolean) => void;
  setScannerY: (y: number) => void;
  masterGroup: THREE.Group | null;
}

export const CarAssembly = forwardRef<CarAssemblyHandle, { wireframe?: boolean }>((props, ref) => {
  const masterGroupRef = useRef<THREE.Group>(null);

  // Structural Groups
  const biwChassisRef = useRef<THREE.Group>(null);
  const powertrainRef = useRef<THREE.Group>(null);
  const bodyShellRef = useRef<THREE.Group>(null);
  const scannerRigRef = useRef<THREE.Group>(null);
  const headlightsRef = useRef<THREE.Group>(null);

  // Sub-assemblies for exploded mechanics
  const engineRef = useRef<THREE.Group>(null);
  const transRef = useRef<THREE.Group>(null);
  const frontAxleRef = useRef<THREE.Group>(null);
  const rearAxleRef = useRef<THREE.Group>(null);
  const exhaustRef = useRef<THREE.Group>(null);

  // Materials refs for wireframe & body shell opacity
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const bodyMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const headlightMaterialsRef = useRef<THREE.MeshBasicMaterial[]>([]);

  const registerMaterial = (mat: THREE.MeshStandardMaterial, isBody = false) => {
    if (!materialsRef.current.includes(mat)) {
      materialsRef.current.push(mat);
    }
    if (isBody && !bodyMaterialsRef.current.includes(mat)) {
      bodyMaterialsRef.current.push(mat);
    }
    return mat;
  };

  useImperativeHandle(ref, () => ({
    masterGroup: masterGroupRef.current,
    setLifecycleStage: (stage: number) => {
      // stage from 0.0 to 4.0
      // 0.0 - 1.0: BIW Chassis dominant -> Powertrain docks in
      // 1.0 - 2.0: Powertrain exploded / assembled
      // 2.0 - 3.0: CMM laser inspection active
      // 3.0 - 4.0: Outer body shell fades in & showroom lights ignite

      // Body shell opacity: transparent during stages 0-2, fades in smoothly between stage 2.5 and 3.5
      const bodyOpacity = THREE.MathUtils.clamp((stage - 2.2) / 1.0, 0, 1);
      bodyMaterialsRef.current.forEach((mat) => {
        mat.opacity = bodyOpacity;
        mat.transparent = bodyOpacity < 0.99;
      });

      // Scanner visibility: active between stage 1.8 and 3.0
      if (scannerRigRef.current) {
        const isScanning = stage >= 1.7 && stage <= 3.2;
        scannerRigRef.current.visible = isScanning;
        if (isScanning) {
          // Scanner sweeps up and down
          scannerRigRef.current.position.y = Math.sin((stage - 1.7) * Math.PI * 4) * 0.8 + 0.3;
        }
      }

      // Headlights: ignite when stage >= 3.5 (Showroom & customer handover)
      const lightsOn = stage >= 3.4;
      if (headlightsRef.current) {
        headlightsRef.current.visible = lightsOn;
      }
      headlightMaterialsRef.current.forEach((mat) => {
        mat.color = lightsOn ? new THREE.Color(0x38bdf8) : new THREE.Color(0x0f172a);
      });
    },
    setExplosionProgress: (p: number) => {
      if (engineRef.current) engineRef.current.position.set(0, p * 1.8, 0);
      if (transRef.current) transRef.current.position.set(0, -p * 1.2, -p * 0.7);
      if (frontAxleRef.current) frontAxleRef.current.position.set(-p * 0.4, 0, p * 2.2);
      if (rearAxleRef.current) rearAxleRef.current.position.set(p * 0.4, 0, -p * 2.4);
      if (exhaustRef.current) exhaustRef.current.position.set(p * 1.6, -p * 0.4, 0);
    },
    setWireframeMode: (enabled: boolean) => {
      materialsRef.current.forEach((mat) => {
        mat.wireframe = enabled;
        mat.color = enabled ? new THREE.Color(0x06b6d4) : (mat.userData.originalColor || new THREE.Color(0x334155));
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
    setBodyShellOpacity: (opacity: number) => {
      bodyMaterialsRef.current.forEach((mat) => {
        mat.opacity = opacity;
        mat.transparent = opacity < 0.99;
      });
    },
    setHeadlights: (active: boolean) => {
      if (headlightsRef.current) headlightsRef.current.visible = active;
    },
    setScannerY: (y: number) => {
      if (scannerRigRef.current) scannerRigRef.current.position.y = y;
    },
  }));

  // --- MATERIAL PALETTES ---
  const steelFrameMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.3,
    })
  );

  const engineBlockMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.85,
      roughness: 0.25,
    })
  );

  const cylinderHeadMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xd97706, // High-performance racing bronze / red
      metalness: 0.9,
      roughness: 0.2,
    })
  );

  const titaniumExhaustMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x0284c7, // Heat-treated titanium blue
      metalness: 0.95,
      roughness: 0.15,
    })
  );

  const brakeRotorMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.2,
    })
  );

  const caliperMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.8,
      roughness: 0.3,
    })
  );

  const tireRubberMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.85,
      metalness: 0.1,
    })
  );

  // Metallic High-Gloss Automotive Paint (Obsidian Navy with Cyan Flake)
  const autoPaintMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x0f2942,
      metalness: 0.88,
      roughness: 0.12,
      transparent: true,
      opacity: 0, // Starts hidden in Stage 1 & 2
    }),
    true
  );

  const tintedGlassMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.95,
      roughness: 0.05,
      transparent: true,
      opacity: 0,
    }),
    true
  );

  // Store original colors for wireframe toggle
  [steelFrameMat, engineBlockMat, cylinderHeadMat, titaniumExhaustMat, brakeRotorMat, caliperMat, autoPaintMat].forEach(
    (mat) => {
      mat.userData.originalColor = mat.color.clone();
    }
  );

  return (
    <group ref={masterGroupRef} dispose={null}>
      {/* ========================================================
          1. STAGE 1: RAW STEEL & BODY-IN-WHITE (BIW) TUBULAR FRAME
          ======================================================== */}
      <group ref={biwChassisRef}>
        {/* Main Longitudinal Rails */}
        <mesh position={[-0.7, -0.4, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.12, 0.14, 4.4]} />
        </mesh>
        <mesh position={[0.7, -0.4, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.12, 0.14, 4.4]} />
        </mesh>

        {/* Structural Crossmembers */}
        <mesh position={[0, -0.38, 1.6]} material={steelFrameMat}>
          <boxGeometry args={[1.4, 0.1, 0.15]} />
        </mesh>
        <mesh position={[0, -0.38, 0]} material={steelFrameMat}>
          <boxGeometry args={[1.35, 0.1, 0.15]} />
        </mesh>
        <mesh position={[0, -0.38, -1.6]} material={steelFrameMat}>
          <boxGeometry args={[1.4, 0.1, 0.15]} />
        </mesh>

        {/* Stamped Sheet-Metal Floor Pan */}
        <mesh position={[0, -0.44, 0]} material={steelFrameMat}>
          <boxGeometry args={[1.32, 0.03, 3.2]} />
        </mesh>

        {/* Safety Roll Cage & Roof Halo (BIW Stamping Rigor) */}
        {/* A-Pillars */}
        <mesh position={[-0.65, 0.25, 0.5]} rotation={[0.4, 0, 0]} material={steelFrameMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 16]} />
        </mesh>
        <mesh position={[0.65, 0.25, 0.5]} rotation={[0.4, 0, 0]} material={steelFrameMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.4, 16]} />
        </mesh>
        {/* B-Pillars & Roof Hoop */}
        <mesh position={[-0.68, 0.45, -0.3]} material={steelFrameMat}>
          <cylinderGeometry args={[0.045, 0.045, 1.3, 16]} />
        </mesh>
        <mesh position={[0.68, 0.45, -0.3]} material={steelFrameMat}>
          <cylinderGeometry args={[0.045, 0.045, 1.3, 16]} />
        </mesh>
        <mesh position={[0, 1.05, -0.3]} rotation={[0, 0, Math.PI / 2]} material={steelFrameMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.36, 16]} />
        </mesh>
        {/* C-Pillars (Rear fastback slope) */}
        <mesh position={[-0.65, 0.4, -1.2]} rotation={[-0.5, 0, 0]} material={steelFrameMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.5, 16]} />
        </mesh>
        <mesh position={[0.65, 0.4, -1.2]} rotation={[-0.5, 0, 0]} material={steelFrameMat}>
          <cylinderGeometry args={[0.04, 0.04, 1.5, 16]} />
        </mesh>
      </group>

      {/* ========================================================
          2. STAGE 2: POWERTRAIN & MECHANICAL MARRIAGE
          ======================================================== */}
      <group ref={powertrainRef}>
        {/* V6 Twin-Turbocharged Engine Block */}
        <group ref={engineRef} position={[0, 0, 0.8]}>
          <mesh position={[0, 0.05, 0]} material={engineBlockMat}>
            <boxGeometry args={[0.7, 0.65, 0.85]} />
          </mesh>
          {/* Cylinder Banks (60 deg V-Angle) */}
          <mesh position={[-0.32, 0.38, 0]} rotation={[0, 0, 0.5]} material={cylinderHeadMat}>
            <boxGeometry args={[0.3, 0.22, 0.78]} />
          </mesh>
          <mesh position={[0.32, 0.38, 0]} rotation={[0, 0, -0.5]} material={cylinderHeadMat}>
            <boxGeometry args={[0.3, 0.22, 0.78]} />
          </mesh>
          {/* Carbon Fiber Intake Plenum */}
          <mesh position={[0, 0.55, 0]} material={engineBlockMat}>
            <cylinderGeometry args={[0.18, 0.2, 0.75, 16]} />
          </mesh>
          {/* Twin Turbos */}
          <mesh position={[-0.48, 0.05, 0.15]} rotation={[0, Math.PI / 2, 0]} material={titaniumExhaustMat}>
            <torusGeometry args={[0.12, 0.05, 12, 24]} />
          </mesh>
          <mesh position={[0.48, 0.05, 0.15]} rotation={[0, Math.PI / 2, 0]} material={titaniumExhaustMat}>
            <torusGeometry args={[0.12, 0.05, 12, 24]} />
          </mesh>
        </group>

        {/* 8-Speed Dual-Clutch Transmission */}
        <group ref={transRef} position={[0, -0.15, 0.0]}>
          <mesh material={engineBlockMat}>
            <cylinderGeometry args={[0.22, 0.26, 0.8, 20]} />
          </mesh>
          {/* Drive Shaft */}
          <mesh position={[0, 0, -0.8]} rotation={[Math.PI / 2, 0, 0]} material={steelFrameMat}>
            <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
          </mesh>
        </group>

        {/* Front Double Wishbone Suspension & Steering */}
        <group ref={frontAxleRef} position={[0, -0.3, 1.6]}>
          {/* Front Brakes & Wheels */}
          {[-1.0, 1.0].map((xSide) => (
            <group key={`front-${xSide}`} position={[xSide, 0, 0]}>
              {/* Brake Rotor */}
              <mesh rotation={[0, 0, Math.PI / 2]} material={brakeRotorMat}>
                <cylinderGeometry args={[0.32, 0.32, 0.03, 32]} />
              </mesh>
              {/* Performance Caliper */}
              <mesh position={[0, 0.2, 0.12]} material={caliperMat}>
                <boxGeometry args={[0.08, 0.14, 0.22]} />
              </mesh>
              {/* Wheel Rim & Tire */}
              <mesh position={[xSide > 0 ? 0.08 : -0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={tireRubberMat}>
                <torusGeometry args={[0.4, 0.14, 16, 32]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Rear Multi-Link & eLSD Differential */}
        <group ref={rearAxleRef} position={[0, -0.3, -1.6]}>
          {/* eLSD Differential Housing */}
          <mesh material={engineBlockMat}>
            <sphereGeometry args={[0.22, 16, 16]} />
          </mesh>
          {/* Rear Wheels */}
          {[-1.0, 1.0].map((xSide) => (
            <group key={`rear-${xSide}`} position={[xSide, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} material={brakeRotorMat}>
                <cylinderGeometry args={[0.3, 0.3, 0.03, 32]} />
              </mesh>
              <mesh position={[xSide > 0 ? 0.08 : -0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={tireRubberMat}>
                <torusGeometry args={[0.4, 0.14, 16, 32]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Titanium Quad Exhaust System */}
        <group ref={exhaustRef} position={[0, -0.35, -1.8]}>
          {[-0.35, 0.35].map((x) => (
            <mesh key={`tip-${x}`} position={[x, -0.05, -0.5]} rotation={[Math.PI / 2, 0, 0]} material={titaniumExhaustMat}>
              <cylinderGeometry args={[0.065, 0.065, 0.25, 20]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ========================================================
          3. STAGE 3: CMM LASER SCANNING RIG & METROLOGY GRID
          ======================================================== */}
      <group ref={scannerRigRef} visible={false}>
        {/* Sweeping Laser Scan Plane */}
        <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.4, 4.6]} />
          <meshBasicMaterial
            color={0x06b6d4}
            transparent
            opacity={0.35}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        {/* Laser Beam Outer Contour Ring */}
        <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.15, 1.25, 32]} />
          <meshBasicMaterial color={0x38bdf8} transparent opacity={0.6} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>

      {/* ========================================================
          4. STAGE 4: FINISHED AERODYNAMIC BODY PANELS & METALLIC PAINT
          ======================================================== */}
      <group ref={bodyShellRef}>
        {/* Sculpted Front Hood */}
        <mesh position={[0, 0.2, 1.2]} rotation={[-0.12, 0, 0]} material={autoPaintMat}>
          <boxGeometry args={[1.5, 0.08, 1.4]} />
        </mesh>

        {/* Front Aero Bumper & Splitter */}
        <mesh position={[0, -0.15, 2.05]} material={autoPaintMat}>
          <boxGeometry args={[1.65, 0.35, 0.4]} />
        </mesh>

        {/* Cabin Glass Canopy (Windshield + Roof + Rear Screen) */}
        <mesh position={[0, 0.75, -0.2]} rotation={[-0.05, 0, 0]} material={tintedGlassMat}>
          <boxGeometry args={[1.3, 0.45, 1.6]} />
        </mesh>

        {/* Sculpted Side Doors & Quarter Panels */}
        <mesh position={[-0.82, 0.05, 0]} material={autoPaintMat}>
          <boxGeometry args={[0.08, 0.58, 2.2]} />
        </mesh>
        <mesh position={[0.82, 0.05, 0]} material={autoPaintMat}>
          <boxGeometry args={[0.08, 0.58, 2.2]} />
        </mesh>

        {/* Rear Fastback Deck & Spoiler */}
        <mesh position={[0, 0.32, -1.5]} rotation={[0.15, 0, 0]} material={autoPaintMat}>
          <boxGeometry args={[1.5, 0.08, 1.2]} />
        </mesh>
        <mesh position={[0, -0.1, -2.1]} material={autoPaintMat}>
          <boxGeometry args={[1.65, 0.38, 0.35]} />
        </mesh>
      </group>

      {/* ========================================================
          5. STAGE 5: SHOWROOM LIGHTING & HANDOVER CONE HEADLIGHTS
          ======================================================== */}
      <group ref={headlightsRef} visible={false}>
        {/* Dual Crisp LED Projector Headlights */}
        {[-0.65, 0.65].map((x) => (
          <group key={`light-${x}`} position={[x, -0.05, 2.22]}>
            {/* LED Headlight Lens */}
            <mesh>
              <cylinderGeometry args={[0.08, 0.08, 0.05, 20]} />
              <meshBasicMaterial color={0x38bdf8} />
            </mesh>
            {/* Volumetric Light Beam Projector Cone */}
            <mesh position={[0, -0.15, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.45, 2.4, 32, 1, true]} />
              <meshBasicMaterial
                color={0x38bdf8}
                transparent
                opacity={0.18}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}

        {/* Rear Continuous Neon Red Taillight Bar */}
        <mesh position={[0, 0.1, -2.28]}>
          <boxGeometry args={[1.55, 0.05, 0.04]} />
          <meshBasicMaterial color={0xf43f5e} />
        </mesh>
      </group>
    </group>
  );
});
