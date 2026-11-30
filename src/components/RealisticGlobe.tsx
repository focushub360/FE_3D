import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface CityCoordinate {
  name: string;
  country: string;
  lat: number;
  lon: number;
  isHub?: boolean;
  hubType?: string;
  regionId: string;
}

interface RealisticGlobeProps {
  activeRegionId: string;
  onSelectCity?: (city: CityCoordinate) => void;
}

const cities: CityCoordinate[] = [
  // Global HQs
  { name: 'Dubai', country: 'UAE', lat: 25.2, lon: 55.27, isHub: true, hubType: 'Corporate HQ', regionId: 'mena' },
  { name: 'Hosur / Gudiyattam', country: 'India', lat: 12.74, lon: 77.83, isHub: true, hubType: 'India Regional Hub', regionId: 'sea' },
  { name: 'Melbourne', country: 'Australia', lat: -37.81, lon: 144.96, isHub: true, hubType: 'Australia Office', regionId: 'latam' },

  // MENA
  { name: 'Kuwait City', country: 'Kuwait', lat: 29.37, lon: 47.98, regionId: 'mena' },
  { name: 'Doha', country: 'Qatar', lat: 25.28, lon: 51.53, regionId: 'mena' },
  { name: 'Muscat', country: 'Oman', lat: 23.58, lon: 58.4, regionId: 'mena' },
  { name: 'Cairo', country: 'Egypt', lat: 30.04, lon: 31.23, regionId: 'mena' },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0, lon: 28.97, regionId: 'mena' },

  // South & SE Asia
  { name: 'New Delhi', country: 'India', lat: 28.61, lon: 77.2, regionId: 'sea' },
  { name: 'Bangkok', country: 'Thailand', lat: 13.75, lon: 100.5, regionId: 'sea' },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2, lon: 106.84, regionId: 'sea' },
  { name: 'Hanoi', country: 'Vietnam', lat: 21.02, lon: 105.85, regionId: 'sea' },
  { name: 'Colombo', country: 'Sri Lanka', lat: 6.92, lon: 79.86, regionId: 'sea' },

  // Africa
  { name: 'Nairobi', country: 'Kenya', lat: -1.29, lon: 36.82, regionId: 'e-africa' },
  { name: 'Johannesburg', country: 'South Africa', lat: -26.2, lon: 28.04, regionId: 'e-africa' },
  { name: 'Lagos', country: 'Nigeria', lat: 6.52, lon: 3.37, regionId: 'w-africa' },
  { name: 'Accra', country: 'Ghana', lat: 5.6, lon: -0.18, regionId: 'w-africa' },

  // Americas
  { name: 'São Paulo', country: 'Brazil', lat: -23.55, lon: -46.63, regionId: 'latam' },
  { name: 'Mexico City', country: 'Mexico', lat: 19.43, lon: -99.13, regionId: 'latam' },
  { name: 'Bogotá', country: 'Colombia', lat: 4.71, lon: -74.07, regionId: 'latam' },
];

// Region orientation targets [lon, lat]
const regionAngles: Record<string, { lon: number; lat: number }> = {
  mena: { lon: 55, lat: 24 },
  sea: { lon: 78, lat: 18 },
  'e-africa': { lon: 35, lat: -5 },
  'w-africa': { lon: 5, lat: 10 },
  latam: { lon: 140, lat: -25 },
};

// Helper: convert Lat/Lon to 3D Cartesian coordinates on sphere
function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

// Generate realistic procedural satellite texture as instant fallback/canvas
function createProceduralEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep Ocean gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    oceanGrad.addColorStop(0, '#021B3A');
    oceanGrad.addColorStop(0.5, '#04346C');
    oceanGrad.addColorStop(1, '#021B3A');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle ocean currents & bathymetry ripples
    ctx.fillStyle = 'rgba(14, 165, 233, 0.08)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 200 + 50,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export const RealisticGlobe: React.FC<RealisticGlobeProps> = ({ activeRegionId, onSelectCity }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredCity, setHoveredCity] = useState<CityCoordinate | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 380);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 2. Lighting (Sunlight + Atmosphere)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(300, 200, 300);
    scene.add(sunLight);

    const backSun = new THREE.DirectionalLight(0x0ea5e9, 0.8);
    backSun.position.set(-300, -100, -200);
    scene.add(backSun);

    // 3. Globe Group (Rotated on 23.5 degree axial tilt like real Earth & physical globe!)
    const globePivot = new THREE.Group();
    globePivot.rotation.z = (23.5 * Math.PI) / 180; // Authentic Earth tilt
    scene.add(globePivot);

    const earthGroup = new THREE.Group();
    globePivot.add(earthGroup);

    const globeRadius = 110;

    // Load High-Res NASA Earth Textures with Fallback
    const textureLoader = new THREE.TextureLoader();

    // High quality satellite textures
    const earthMap = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
      () => renderer.render(scene, camera),
      undefined,
      () => {
        // Fallback procedural
        earthMaterial.map = createProceduralEarthTexture();
        earthMaterial.needsUpdate = true;
      }
    );

    const earthSpecular = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg'
    );

    const earthNormal = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg'
    );

    // Earth Sphere Mesh
    const sphereGeometry = new THREE.SphereGeometry(globeRadius, 64, 64);
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthMap,
      specularMap: earthSpecular,
      specular: new THREE.Color(0x224488),
      shininess: 25,
      normalMap: earthNormal,
      normalScale: new THREE.Vector2(0.85, 0.85),
    });

    const earthMesh = new THREE.Mesh(sphereGeometry, earthMaterial);
    earthGroup.add(earthMesh);

    // 4. Real Drifting Cloud Layer
    const cloudsTexture = textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png'
    );
    const cloudsGeometry = new THREE.SphereGeometry(globeRadius + 1.2, 64, 64);
    const cloudsMaterial = new THREE.MeshLambertMaterial({
      map: cloudsTexture,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    earthGroup.add(cloudsMesh);

    // 5. Atmospheric Rayleigh Scattering Glow (Cyan / Sky halo)
    const atmosphereGeometry = new THREE.SphereGeometry(globeRadius + 8, 64, 64);
    const atmosphereShader = {
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
          gl_FragColor = vec4(0.06, 0.72, 0.98, 1.0) * intensity * 1.5;
        }
      `,
    };
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: atmosphereShader.vertexShader,
      fragmentShader: atmosphereShader.fragmentShader,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    earthGroup.add(atmosphereMesh);

    // 6. Authentic Metallic Meridian Ring Stand (Inspired by physical desktop globe from photo!)
    const standMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.15,
    });

    // Semi-circular meridian arc
    const arcRadius = globeRadius + 12;
    const arcTube = 2.5;
    const meridianGeometry = new THREE.TorusGeometry(arcRadius, arcTube, 16, 64, Math.PI);
    const meridianMesh = new THREE.Mesh(meridianGeometry, standMaterial);
    meridianMesh.rotation.z = Math.PI / 2;
    globePivot.add(meridianMesh);

    // Axis rod passing through North and South poles
    const poleGeometry = new THREE.CylinderGeometry(1.8, 1.8, arcRadius * 2 + 10, 16);
    const poleMesh = new THREE.Mesh(poleGeometry, standMaterial);
    globePivot.add(poleMesh);

    // 7. Interactive 3D City Pins & Glowing Beacons
    const pinGroup = new THREE.Group();
    earthGroup.add(pinGroup);

    const pinGeometry = new THREE.SphereGeometry(2.2, 16, 16);
    const hubGeometry = new THREE.CylinderGeometry(0.5, 2.5, 12, 16);

    const pinMeshes: { mesh: THREE.Mesh; city: CityCoordinate }[] = [];

    cities.forEach((city) => {
      const pos = latLonToVector3(city.lat, city.lon, globeRadius + 0.5);

      if (city.isHub) {
        // Elevated glowing hub pillar
        const hubMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const hubMesh = new THREE.Mesh(hubGeometry, hubMat);
        hubMesh.position.copy(pos);
        hubMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
        pinGroup.add(hubMesh);

        // Halo beacon
        const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const beacon = new THREE.Mesh(pinGeometry, beaconMat);
        const topPos = latLonToVector3(city.lat, city.lon, globeRadius + 12);
        beacon.position.copy(topPos);
        pinGroup.add(beacon);

        pinMeshes.push({ mesh: beacon, city });
      } else {
        // Field audit pin
        const pinMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        const mesh = new THREE.Mesh(pinGeometry, pinMat);
        mesh.position.copy(pos);
        pinGroup.add(mesh);

        pinMeshes.push({ mesh, city });
      }
    });

    // 8. 3D Flight & Audit Telemetry Parabolic Arcs
    const arcsGroup = new THREE.Group();
    earthGroup.add(arcsGroup);

    const dubaiCoords = { lat: 25.2, lon: 55.27 };
    const hosurCoords = { lat: 12.74, lon: 77.83 };

    cities.forEach((city) => {
      const originCoords = city.regionId === 'sea' ? hosurCoords : dubaiCoords;
      if (city.name === 'Dubai' || city.name === 'Hosur / Gudiyattam') return;

      const v1 = latLonToVector3(originCoords.lat, originCoords.lon, globeRadius + 1);
      const v2 = latLonToVector3(city.lat, city.lon, globeRadius + 1);

      // Mid-point arched in space
      const mid = v1.clone().add(v2).multiplyScalar(0.5);
      const distance = v1.distanceTo(v2);
      mid.normalize().multiplyScalar(globeRadius + distance * 0.3);

      const curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
      const points = curve.getPoints(32);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);

      const curveMat = new THREE.LineBasicMaterial({
        color: city.regionId === 'sea' ? 0x10b981 : 0x38bdf8,
        transparent: true,
        opacity: 0.65,
      });

      const line = new THREE.Line(curveGeo, curveMat);
      arcsGroup.add(line);
    });

    // 9. Interactive Drag & Spin Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    let targetRotY = 0;
    let targetRotX = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;

      targetRotY += deltaX * 0.012;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX + deltaY * 0.01));

      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support for mobile
    let touchStartX = 0;
    let touchStartY = 0;

    domEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - touchStartX;
      const deltaY = e.touches[0].clientY - touchStartY;

      targetRotY += deltaX * 0.012;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX + deltaY * 0.01));

      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    // 10. Update target when activeRegionId changes
    const target = regionAngles[activeRegionId] || regionAngles.mena;
    const targetYaw = -(target.lon * (Math.PI / 180)) + Math.PI / 2;
    const targetPitch = target.lat * (Math.PI / 180) * 0.5;

    targetRotY = targetYaw;
    targetRotX = targetPitch;

    // 11. Animation Loop
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);

      // Smooth interpolation to target rotation
      earthGroup.rotation.y += (targetRotY - earthGroup.rotation.y) * 0.08;
      earthGroup.rotation.x += (targetRotX - earthGroup.rotation.x) * 0.08;

      // Drifting clouds faster
      cloudsMesh.rotation.y += 0.0035;

      // Dynamic planetary rotation when not dragging (6x faster)
      if (!isDragging) {
        targetRotY += 0.006;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 12. Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight || 520;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeRegionId]);

  return (
    <div className="relative w-full h-[380px] sm:h-[520px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
