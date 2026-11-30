import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import {
  Layers,
  Cpu,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Sliders,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

interface StageInfo {
  id: number;
  step: string;
  title: string;
  badge: string;
  summary: string;
  specs: { label: string; value: string }[];
  highlight: string;
}

const LIFECYCLE_STAGES: StageInfo[] = [
  {
    id: 0,
    step: '01',
    title: 'Raw Steel Stamping & BIW Frame',
    badge: 'Body-In-White (BIW)',
    summary:
      'Hydroformed high-strength tubular steel frame, stamped sheet-metal floorpan, structural crossmembers, and robotic welding nodes forming the rigid passenger cell.',
    specs: [
      { label: 'Structural Material', value: 'High-Strength Hydroformed Tubular Steel' },
      { label: 'Torsional Rigidity', value: '38,500 Nm/deg' },
      { label: 'Stamping Tolerance', value: '±0.05 mm Sheet Metal Planarity' },
      { label: 'Focus Audit Scope', value: 'TVS / OEM BIW Assembly Inspection' },
    ],
    highlight: 'Zero-defect weld inspections & robotic laser cell audits',
  },
  {
    id: 1,
    step: '02',
    title: 'Powertrain & Mechanical Marriage',
    badge: 'Mechanical Integration',
    summary:
      'V6 twin-turbo direct-injection powertrain, 8-speed dual-clutch transaxle, forged double-wishbones with 6-piston disc brakes, and titanium quad exhaust docked into the steel chassis.',
    specs: [
      { label: 'Engine Core', value: '3.0L V6 Twin-Turbo (A356-T6 Cast Aluminum)' },
      { label: 'Transmission', value: '8-Speed DCT Transaxle with eLSD' },
      { label: 'Exhaust System', value: 'Grade 5 Heat-Treated Welded Titanium' },
      { label: 'Focus Audit Scope', value: 'Powertrain Line Torque & Fitment Audits' },
    ],
    highlight: 'Docking alignment & fastener torque verification',
  },
  {
    id: 2,
    step: '03',
    title: 'Precision Metrology & CMM Quality Gate',
    badge: 'Hosur QA Proof',
    summary:
      'Multi-sensor optical CMM coordinate measuring machines and sweeping laser planes inspecting critical bore roundness, flange planarity, and dimensional tolerances.',
    specs: [
      { label: 'CMM Tolerance', value: '±0.005 mm Cylindrical Bore Roundness' },
      { label: 'Verified Proof', value: 'Hosur Plant Lift: 47% → 84% Dispatch QA' },
      { label: 'Compliance Standard', value: 'IATF 16949:2016 / ISO 9001:2015 Class A' },
      { label: 'Focus Audit Scope', value: 'Pre-Dispatch Final QA Gate Specialists' },
    ],
    highlight: 'Continuous laser plane scanning & defect eradication',
  },
  {
    id: 3,
    step: '04',
    title: 'Aerodynamic Body & Metallic Paint',
    badge: 'Final Assembly',
    summary:
      'High-gloss multi-coat metallic obsidian paint with clear-coat reflections, sculpted aerodynamic hood, aero front splitter, cabin glass canopy, and rear fastback spoiler.',
    specs: [
      { label: 'Finish Type', value: 'Multi-Coat Obsidian Navy with Cyan Metallic Flake' },
      { label: 'Paint Thickness', value: '120 - 140 µm Multi-Layer Wet-on-Wet' },
      { label: 'Aero Efficiency', value: 'Cd 0.28 Low-Drag Fastback Profile' },
      { label: 'Focus Audit Scope', value: 'Surface Finish & Body Gap Flushness Audits' },
    ],
    highlight: 'Clear-coat specular inspection & aerodynamic validation',
  },
  {
    id: 4,
    step: '05',
    title: 'Dealer Showroom & Customer Handover',
    badge: '350+ GCC Dealers',
    summary:
      'Dual LED projector headlights ignite with volumetric beams, continuous neon red taillights power on, and the finished vehicle undergoes pre-delivery inspection (PDI) with CitNOW video handover.',
    specs: [
      { label: 'Dealer Network', value: 'BMW AGMC, Gargash Mercedes-Benz, 40+ Countries' },
      { label: 'Video Handover', value: 'CitNOW Integrated Digital Video Inspection' },
      { label: 'Pre-Delivery Status', value: '100% PDI & SOP Certified' },
      { label: 'Focus Audit Scope', value: 'Dealership Mystery Audits & Service Governance' },
    ],
    highlight: 'Showroom delivery readiness & customer experience validation',
  },
];

export const AutomotiveLifecycleSection: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeStageId, setActiveStageId] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);

  // References to 3D elements inside the dedicated lifecycle viewer
  const stageControlRef = useRef<{
    setStage: (stage: number) => void;
    setExplosion: (p: number) => void;
    setWireframe: (wf: boolean) => void;
  } | null>(null);

  const activeStage = LIFECYCLE_STAGES[activeStageId];

  // 1. Dedicated Three.js 3D WebGL Lifecycle Canvas
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(2.8, 1.8, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 10, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x0284c7, 2.0);
    cyanRim.position.set(-6, 3, -6);
    scene.add(cyanRim);

    // Ground Studio Mirror Plane
    const groundGeo = new THREE.PlaneGeometry(16, 16);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.15,
      metalness: 0.8,
      transparent: true,
      opacity: 0.35,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.1;
    scene.add(ground);

    // Contact Shadow Disc
    const shadowGeo = new THREE.PlaneGeometry(3.6, 2.2);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 60);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.55)');
      grad.addColorStop(0.6, 'rgba(15, 23, 42, 0.15)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMesh = new THREE.Mesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.8, depthWrite: false })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.08;
    scene.add(shadowMesh);

    // Car Root Group
    const carRoot = new THREE.Group();
    carRoot.position.set(0, -0.2, 0);
    scene.add(carRoot);

    // Sub-groups
    const biwGroup = new THREE.Group();
    const powertrainGroup = new THREE.Group();
    const scannerGroup = new THREE.Group();
    const bodyShellGroup = new THREE.Group();
    const headlightsGroup = new THREE.Group();

    carRoot.add(biwGroup, powertrainGroup, scannerGroup, bodyShellGroup, headlightsGroup);

    // --- MATERIALS ---
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.25 });
    const engineMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.25 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.2 });
    const titaniumMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.95, roughness: 0.15 });
    const brakeMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.1 });
    const paintMat = new THREE.MeshStandardMaterial({
      color: 0x0f2942,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.95,
      roughness: 0.05,
      transparent: true,
      opacity: 0,
    });

    const allMaterials = [steelMat, engineMat, headMat, titaniumMat, brakeMat, tireMat, paintMat, glassMat];

    // 1. BIW Structural Tubular Chassis
    const railGeo = new THREE.BoxGeometry(0.12, 0.14, 4.4);
    const railL = new THREE.Mesh(railGeo, steelMat);
    railL.position.set(-0.7, -0.4, 0);
    const railR = new THREE.Mesh(railGeo, steelMat);
    railR.position.set(0.7, -0.4, 0);
    biwGroup.add(railL, railR);

    // Crossmembers
    [-1.6, 0, 1.6].forEach((z) => {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.15), steelMat);
      cross.position.set(0, -0.38, z);
      biwGroup.add(cross);
    });

    // Stamped Floorpan
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.03, 3.3), steelMat);
    floor.position.set(0, -0.44, 0);
    biwGroup.add(floor);

    // A/B/C Safety Rollcage Tubes
    const aPillarL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 16), steelMat);
    aPillarL.position.set(-0.65, 0.25, 0.5);
    aPillarL.rotation.set(0.4, 0, 0);
    const aPillarR = aPillarL.clone();
    aPillarR.position.set(0.65, 0.25, 0.5);
    biwGroup.add(aPillarL, aPillarR);

    const bPillarL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.3, 16), steelMat);
    bPillarL.position.set(-0.68, 0.45, -0.3);
    const bPillarR = bPillarL.clone();
    bPillarR.position.set(0.68, 0.45, -0.3);
    const roofHoop = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.36, 16), steelMat);
    roofHoop.position.set(0, 1.05, -0.3);
    roofHoop.rotation.set(0, 0, Math.PI / 2);
    biwGroup.add(bPillarL, bPillarR, roofHoop);

    const cPillarL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 16), steelMat);
    cPillarL.position.set(-0.65, 0.4, -1.2);
    cPillarL.rotation.set(-0.5, 0, 0);
    const cPillarR = cPillarL.clone();
    cPillarR.position.set(0.65, 0.4, -1.2);
    biwGroup.add(cPillarL, cPillarR);

    // 2. Powertrain Components (Engine, Transmission, Suspension, Wheels)
    const engineMesh = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 0.85), engineMat);
    engineMesh.position.set(0, 0.05, 0.8);
    const cylHeadL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.78), headMat);
    cylHeadL.position.set(-0.32, 0.42, 0.8);
    cylHeadL.rotation.set(0, 0, 0.5);
    const cylHeadR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.78), headMat);
    cylHeadR.position.set(0.32, 0.42, 0.8);
    cylHeadR.rotation.set(0, 0, -0.5);
    powertrainGroup.add(engineMesh, cylHeadL, cylHeadR);

    const transMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.8, 20), engineMat);
    transMesh.position.set(0, -0.15, 0);
    transMesh.rotation.set(Math.PI / 2, 0, 0);
    powertrainGroup.add(transMesh);

    // Wheels & Brakes
    [
      { x: -1.0, z: 1.6 },
      { x: 1.0, z: 1.6 },
      { x: -1.0, z: -1.6 },
      { x: 1.0, z: -1.6 },
    ].forEach((pos) => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(pos.x, -0.3, pos.z);
      const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 32), brakeMat);
      rotor.rotation.set(0, 0, Math.PI / 2);
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.14, 16, 32), tireMat);
      tire.rotation.set(0, 0, Math.PI / 2);
      wheelGroup.add(rotor, tire);
      powertrainGroup.add(wheelGroup);
    });

    // Titanium Exhaust
    [-0.35, 0.35].forEach((x) => {
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.25, 20), titaniumMat);
      tip.position.set(x, -0.4, -2.1);
      tip.rotation.set(Math.PI / 2, 0, 0);
      powertrainGroup.add(tip);
    });

    // 3. CMM Laser Scanner
    const scannerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 4.6),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.4, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    scannerMesh.rotation.set(Math.PI / 2, 0, 0);
    scannerMesh.position.set(0, 0.3, 0);
    scannerGroup.add(scannerMesh);
    scannerGroup.visible = false;

    // 4. Finished Aerodynamic Body Shell
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 1.4), paintMat);
    hood.position.set(0, 0.2, 1.2);
    hood.rotation.set(-0.12, 0, 0);

    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.35, 0.4), paintMat);
    bumper.position.set(0, -0.15, 2.05);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.6), glassMat);
    canopy.position.set(0, 0.75, -0.2);

    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 2.2), paintMat);
    sideL.position.set(-0.82, 0.05, 0);
    const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 2.2), paintMat);
    sideR.position.set(0.82, 0.05, 0);

    const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 1.2), paintMat);
    rearDeck.position.set(0, 0.32, -1.5);
    rearDeck.rotation.set(0.15, 0, 0);

    bodyShellGroup.add(hood, bumper, canopy, sideL, sideR, rearDeck);

    // 5. Headlights & Showroom Volumetric Projectors
    [-0.65, 0.65].forEach((x) => {
      const hGroup = new THREE.Group();
      hGroup.position.set(x, -0.05, 2.22);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, 2.4, 32, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
      );
      cone.position.set(0, -0.15, 1.2);
      cone.rotation.set(Math.PI / 2, 0, 0);
      hGroup.add(lens, cone);
      headlightsGroup.add(hGroup);
    });

    const taillight = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
    taillight.position.set(0, 0.1, -2.28);
    headlightsGroup.add(taillight);
    headlightsGroup.visible = false;

    // --- MOUSE DRAG ROTATION ---
    let isDragging = false;
    let prevMouseX = 0;
    let targetRotY = Math.PI * 0.25;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      targetRotY += deltaX * 0.01;
      prevMouseX = e.clientX;
    };
    const onMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support
    dom.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
      }
    });
    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      targetRotY += deltaX * 0.01;
      prevMouseX = e.touches[0].clientX;
    });
    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    // Bridge controller to state
    stageControlRef.current = {
      setStage: (stageId: number) => {
        // Stage 0: BIW Frame only
        if (stageId === 0) {
          powertrainGroup.visible = false;
          scannerGroup.visible = false;
          paintMat.opacity = 0;
          glassMat.opacity = 0;
          headlightsGroup.visible = false;
        }
        // Stage 1: Powertrain married
        else if (stageId === 1) {
          powertrainGroup.visible = true;
          scannerGroup.visible = false;
          paintMat.opacity = 0;
          glassMat.opacity = 0;
          headlightsGroup.visible = false;
        }
        // Stage 2: CMM Laser scanning
        else if (stageId === 2) {
          powertrainGroup.visible = true;
          scannerGroup.visible = true;
          paintMat.opacity = 0;
          glassMat.opacity = 0;
          headlightsGroup.visible = false;
        }
        // Stage 3: Aerodynamic Body Shell assembled
        else if (stageId === 3) {
          powertrainGroup.visible = true;
          scannerGroup.visible = false;
          paintMat.opacity = 1.0;
          glassMat.opacity = 0.9;
          headlightsGroup.visible = false;
        }
        // Stage 4: Showroom & Handover
        else if (stageId === 4) {
          powertrainGroup.visible = true;
          scannerGroup.visible = false;
          paintMat.opacity = 1.0;
          glassMat.opacity = 0.9;
          headlightsGroup.visible = true;
        }
      },
      setExplosion: (p: number) => {
        engineMesh.position.y = 0.05 + p * 1.5;
        cylHeadL.position.y = 0.42 + p * 1.5;
        cylHeadR.position.y = 0.42 + p * 1.5;
        transMesh.position.z = -p * 0.8;
      },
      setWireframe: (wf: boolean) => {
        allMaterials.forEach((m) => {
          m.wireframe = wf;
          m.color = wf ? new THREE.Color(0x06b6d4) : new THREE.Color(0x0f2942);
        });
      },
    };

    // Animation Loop
    let reqId: number;
    let t = 0;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      t += 0.016;

      // Smooth rotation with auto-spin when not dragging
      carRoot.rotation.y += (targetRotY - carRoot.rotation.y) * 0.08;
      if (!isDragging) {
        targetRotY += 0.003;
      }

      // Scanner up/down sweep animation
      if (scannerGroup.visible) {
        scannerMesh.position.y = Math.sin(t * 3.5) * 0.6 + 0.3;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update 3D model whenever activeStageId changes
  useEffect(() => {
    if (stageControlRef.current) {
      stageControlRef.current.setStage(activeStageId);
    }
  }, [activeStageId]);

  // Update explosion state
  useEffect(() => {
    if (stageControlRef.current) {
      stageControlRef.current.setExplosion(isExploded ? 1.0 : 0);
    }
  }, [isExploded]);

  // Update wireframe state
  useEffect(() => {
    if (stageControlRef.current) {
      stageControlRef.current.setWireframe(isWireframe);
    }
  }, [isWireframe]);

  // Auto-play cycling through the 5 stages
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStageId((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section id="lifecycle-studio" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Layers className="w-3.5 h-3.5 text-cyan-600" /> Full Automotive Lifecycle Studio
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          From Raw Steel Stamping to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Showroom Customer Delivery
          </span>
        </h2>
        <p className="mt-4 text-base text-slate-600 leading-relaxed font-medium">
          Inspect Focus Engineering's complete on-ground transformation cycle in interactive 3D WebGL.
          Drag to rotate 360°, switch lifecycle stages, and explore our audited OEM metrics.
        </p>
      </div>

      {/* 5-Stage Interactive Tabs Bar */}
      <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {LIFECYCLE_STAGES.map((s) => {
          const isActive = activeStageId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                setActiveStageId(s.id);
                setIsPlaying(false);
              }}
              className={`px-4 py-3 rounded-2xl flex items-center gap-2.5 text-xs font-bold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-[1.02]'
                  : 'bg-white border border-slate-200/90 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-lg font-mono text-xs flex items-center justify-center font-black ${
                  isActive ? 'bg-cyan-500 text-slate-950' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {s.step}
              </span>
              <span className="truncate">{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main 3D Canvas + Technical Telemetry Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 3D Interactive WebGL Canvas */}
        <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#070e20] via-[#091530] to-[#040814] border border-cyan-500/30 p-4 sm:p-6 shadow-2xl relative flex flex-col justify-between overflow-hidden">
          {/* Top HUD Controls */}
          <div className="flex items-center justify-between z-10 mb-2">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>STAGE {activeStage.step}: {activeStage.badge.toUpperCase()}</span>
            </div>

            {/* Viewport Control Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsExploded(!isExploded)}
                className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                  isExploded ? 'bg-cyan-500 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {isExploded ? 'Assemble' : 'Explode'}
              </button>
              <button
                onClick={() => setIsWireframe(!isWireframe)}
                className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
                  isWireframe ? 'bg-cyan-500 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                CMM Wireframe
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all"
                title={isPlaying ? 'Pause Auto-cycle' : 'Play Auto-cycle'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-cyan-400" />}
              </button>
            </div>
          </div>

          {/* Center 3D WebGL Canvas */}
          <div
            ref={mountRef}
            className="w-full h-[360px] sm:h-[420px] flex items-center justify-center cursor-grab active:cursor-grabbing"
          />

          {/* Bottom Drag Helper */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/10 pt-3 z-10">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <RotateCcw className="w-3 h-3" /> Drag horizontally to rotate 360°
            </span>
            <span className="hidden sm:inline text-slate-400">WebGL Studio · Focus Engineering</span>
          </div>
        </div>

        {/* Right: Technical Spec Card for Current Stage */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-8 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                {activeStage.badge}
              </span>
              <span className="text-xs font-mono text-slate-400 font-semibold">Stage {activeStage.id + 1} of 5</span>
            </div>

            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
              {activeStage.title}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
              {activeStage.summary}
            </p>

            {/* Spec Matrix */}
            <div className="space-y-3 pt-4 border-t border-slate-100 mb-6">
              {activeStage.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs py-1.5 border-b border-slate-50 gap-1">
                  <span className="font-semibold text-slate-500">{spec.label}</span>
                  <span className="font-mono font-bold text-slate-900 text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Badge & Navigation */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <div className="text-xs font-bold text-cyan-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
              <span>{activeStage.highlight}</span>
            </div>

            <button
              onClick={() => {
                setActiveStageId((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
                setIsPlaying(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Next Stage</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
