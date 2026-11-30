import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface LoaderProps {
  onLoaded?: () => void;
  durationMs?: number;
}

export const Loader: React.FC<LoaderProps> = ({ onLoaded, durationMs = 3000 }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING 3D ENGINE');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // --- BRIGHT STUDIO LIGHTING (CLEAN & NEVER DARK) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(0, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 1.2);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    const cyanPointLight = new THREE.PointLight(0x0284c7, 2.5, 15);
    cyanPointLight.position.set(-2.5, 2, 2.5);
    scene.add(cyanPointLight);

    const violetPointLight = new THREE.PointLight(0x4f46e5, 2.0, 15);
    violetPointLight.position.set(2.5, -1.5, 2.5);
    scene.add(violetPointLight);

    // --- 3D ROOT GROUP FOR LOGO ---
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // Initial scale-in state
    logoGroup.scale.set(0.2, 0.2, 0.2);
    logoGroup.rotation.y = -Math.PI * 0.35;

    // 1. Texture Loader for Official Logo (Sharp, Bright, High Contrast)
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('/focus-logo.png', (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;

      // 500 x 364 aspect ratio
      const planeGeo = new THREE.PlaneGeometry(3.3, 3.3 * (364 / 500));
      const planeMat = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        roughness: 0.1,
        metalness: 0.1,
        alphaTest: 0.01,
        side: THREE.DoubleSide,
      });

      const logoMesh = new THREE.Mesh(planeGeo, planeMat);
      logoGroup.add(logoMesh);

      // Subtle metallic highlight backing for 3D depth
      const glowGeo = new THREE.PlaneGeometry(3.32, 3.32 * (364 / 500));
      const glowMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.35,
        blending: THREE.NormalBlending,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      glowMesh.position.z = -0.05;
      logoGroup.add(glowMesh);
    });

    // 2. Clean Modern 3D Orbit Rings
    const ringGeo1 = new THREE.TorusGeometry(2.3, 0.012, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI * 0.45;
    ringMesh1.rotation.y = Math.PI * 0.15;
    logoGroup.add(ringMesh1);

    const ringGeo2 = new THREE.TorusGeometry(2.5, 0.008, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.22,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.x = -Math.PI * 0.4;
    ringMesh2.rotation.z = Math.PI * 0.25;
    logoGroup.add(ringMesh2);

    // 3. Soft Studio Ground Contact Shadow
    const shadowGeo = new THREE.PlaneGeometry(2.8, 1.0);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 64;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 32, 0, 64, 32, 60);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.25)');
      grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.08)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 64);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.65;
    scene.add(shadowMesh);

    // 4. Subtle Ambient Floating Micro-Particles
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x0284c7);
    const c2 = new THREE.Color(0x2563eb);
    const c3 = new THREE.Color(0x059669);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;

      const chosenColor = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- MOUSE PARALLAX ---
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- RESIZE ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = performance.now() - startTime;
      const t = elapsed / 1000;

      // Smooth spring scale
      const targetScale = THREE.MathUtils.lerp(0.2, 1.0, Math.min(1, t * 1.8));
      logoGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

      // Gentle levitation & gyroscopic tilt
      const hoverY = Math.sin(t * 2.2) * 0.09;
      logoGroup.position.y = hoverY;

      // Shadow scales inversely with height
      shadowMesh.scale.setScalar(1 - hoverY * 0.5);

      // Smooth rotation with mouse parallax
      const targetRotY = Math.sin(t * 1.0) * 0.2 + mouseX * 0.3;
      const targetRotX = Math.cos(t * 0.9) * 0.1 + mouseY * 0.2;
      logoGroup.rotation.y = THREE.MathUtils.lerp(logoGroup.rotation.y, targetRotY, 0.06);
      logoGroup.rotation.x = THREE.MathUtils.lerp(logoGroup.rotation.x, targetRotX, 0.06);

      // Spin orbit rings
      ringMesh1.rotation.z += 0.01;
      ringMesh2.rotation.y -= 0.012;

      // Orbit point lights for dynamic surface sheen
      cyanPointLight.position.x = Math.sin(t * 1.6) * 3.5;
      cyanPointLight.position.z = Math.cos(t * 1.6) * 3.0;

      // Subtle particle rotation
      particles.rotation.y = t * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    // --- 3-SECOND TIMER & PROGRESSION ---
    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const p = Math.min(100, Math.floor((elapsed / durationMs) * 100));
      setProgress(p);

      if (p < 25) {
        setStatusText('INITIALIZING PRECISION 3D CORE');
      } else if (p < 55) {
        setStatusText('LOADING POWERTRAIN CHASSIS CAD');
      } else if (p < 85) {
        setStatusText('CALIBRATING CMM TOLERANCES (±0.005mm)');
      } else {
        setStatusText('FOCUS ENGINEERING READY');
      }

      if (elapsed >= durationMs) {
        clearInterval(interval);
        setIsExiting(true);
        setTimeout(() => {
          onLoaded?.();
        }, 650);
      }
    }, 30);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(interval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [durationMs, onLoaded]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#F8FAFC] text-slate-900 overflow-hidden transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Crisp Light Radial Studio Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-100/40 via-slate-100/60 to-[#F8FAFC] pointer-events-none" />

      {/* Top Header Pill */}
      <div className="relative z-10 pt-8 sm:pt-10 flex items-center gap-3">
        <div className="px-4 py-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-sm backdrop-blur-md text-xs font-mono font-semibold tracking-wider text-slate-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span>FOCUS ENGINEERING · 3D WEB SYSTEM</span>
        </div>
      </div>

      {/* Center Three.js 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="relative z-10 w-full h-[52vh] sm:h-[58vh] max-w-4xl flex items-center justify-center cursor-grab active:cursor-grabbing"
      />

      {/* Bottom Telemetry & High-Contrast Progress Bar */}
      <div className="relative z-10 pb-10 sm:pb-14 flex flex-col items-center text-center px-4 max-w-md w-full">
        {/* Subtitle */}
        <div className="text-xs sm:text-sm font-semibold tracking-widest text-slate-600 uppercase mb-3">
          Automotive Excellence · Digital Transformation
        </div>

        {/* Status Text & Percentage (High Contrast) */}
        <div className="w-full flex items-center justify-between text-xs font-mono text-slate-700 mb-2 px-1">
          <span className="text-cyan-700 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
            {statusText}
          </span>
          <span className="font-extrabold text-slate-900 text-sm">{progress}%</span>
        </div>

        {/* High-Precision Progress Bar */}
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden p-[1px] shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 rounded-full transition-all duration-75 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Direct Skip Button */}
        <button
          onClick={() => {
            setIsExiting(true);
            setTimeout(() => onLoaded?.(), 300);
          }}
          className="mt-4 text-xs font-mono font-medium text-slate-500 hover:text-slate-900 tracking-wider uppercase transition-colors"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
};
