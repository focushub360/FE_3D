import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Scene } from './components/canvas/Scene';
import { CarAssemblyHandle } from './components/canvas/CarAssembly';
import { CameraRigHandle } from './components/canvas/CameraRig';
import { Navbar } from './components/ui/Navbar';
import { HeroOverlay } from './components/ui/HeroOverlay';
import { CapabilitiesSection } from './components/ui/CapabilitiesSection';
import { QualitySection } from './components/ui/QualitySection';
import { RfqSection, RfqModal } from './components/ui/RfqModal';
import { Footer } from './components/Footer';
import { Loader } from './components/ui/Loader';
import { LifecycleStageHUD } from './components/ui/LifecycleStageHUD';
import { AutomotiveLifecycleSection } from './components/AutomotiveLifecycleSection';
import { AboutSection } from './components/AboutSection';
import { CoreServicesSection } from './components/CoreServicesSection';
import { OurImpactSection } from './components/OurImpactSection';
import { PartnersAndClients } from './components/PartnersAndClients';
import { Testimonials } from './components/Testimonials';
import { GlobalFootprint } from './components/GlobalFootprint';
import { ExecutionPartnerCTA } from './components/ExecutionPartnerCTA';
import { HotspotItem } from './types';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [rfqModalOpen, setRfqModalOpen] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(null);
  const [hotspotsVisible, setHotspotsVisible] = useState(false);
  const [hudStage, setHudStage] = useState(0);

  // 3D Canvas Refs
  const assemblyRef = useRef<CarAssemblyHandle | null>(null);
  const cameraRigRef = useRef<CameraRigHandle | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Momentum Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // 2. Master GSAP ScrollTrigger 3D Choreography Timeline (5-Stage Lifecycle)
    // Direct ref mutation for 60fps zero-react-state scroll scrubbing
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollContainerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      // Object to interpolate numeric values directly
      const sceneProps = {
        lifecycleStage: 0.0, // 0 to 4 (BIW -> Powertrain -> CMM -> Body -> Showroom)
        explosion: 0,
        assemblyX: 0,
        assemblyY: -0.3,
        assemblyZ: 0,
        assemblyRotY: 0,
        camX: 0,
        camY: 1.2,
        camZ: 5.5,
        lookX: 0,
        lookY: 0,
        lookZ: 0,
        wireframe: 0, // 0 = false, 1 = true
      };

      // Helper to push values to 3D refs on every scrub tick
      const update3D = () => {
        if (assemblyRef.current) {
          assemblyRef.current.setLifecycleStage(sceneProps.lifecycleStage);
          assemblyRef.current.setExplosionProgress(sceneProps.explosion);
          assemblyRef.current.setAssemblePosition(
            sceneProps.assemblyX,
            sceneProps.assemblyY,
            sceneProps.assemblyZ
          );
          assemblyRef.current.setAssemblyRotationY(sceneProps.assemblyRotY);
          assemblyRef.current.setWireframeMode(sceneProps.wireframe > 0.5);
        }
        if (cameraRigRef.current) {
          cameraRigRef.current.setCameraTarget(
            [sceneProps.camX, sceneProps.camY, sceneProps.camZ],
            [sceneProps.lookX, sceneProps.lookY, sceneProps.lookZ]
          );
        }
        setHudStage(Math.floor(sceneProps.lifecycleStage));
      };

      // STAGE 1 (0% -> 20% Scroll): Raw Steel & BIW (Body-In-White) Stamping
      tl.to(sceneProps, {
        lifecycleStage: 0.8,
        assemblyRotY: Math.PI * 0.35,
        camZ: 5.2,
        duration: 2.0,
        ease: 'none',
        onUpdate: update3D,
      });

      // STAGE 2 (20% -> 45% Scroll): Powertrain & Mechanical Marriage
      tl.to(sceneProps, {
        lifecycleStage: 1.6,
        explosion: 1.0,
        assemblyRotY: Math.PI * 0.75,
        camX: 1.6,
        camY: 1.8,
        camZ: 5.0,
        lookX: 0,
        lookY: 0.2,
        lookZ: 0,
        duration: 3.0,
        ease: 'power1.inOut',
        onStart: () => setHotspotsVisible(true),
        onReverseComplete: () => setHotspotsVisible(false),
        onUpdate: update3D,
      });

      // STAGE 3 (45% -> 70% Scroll): Metrology & CMM Laser Quality Gate
      tl.to(sceneProps, {
        lifecycleStage: 2.6,
        explosion: 0.2,
        wireframe: 1,
        assemblyRotY: Math.PI * 1.15,
        assemblyX: -0.2,
        camX: 1.1,
        camY: 0.8,
        camZ: 2.5,
        lookX: 0,
        lookY: 0.4,
        lookZ: 0.1,
        duration: 3.0,
        ease: 'power1.inOut',
        onStart: () => setHotspotsVisible(false),
        onUpdate: update3D,
      });

      // STAGE 4 (70% -> 88% Scroll): Finished Body Panels & Aerodynamic Paint
      tl.to(sceneProps, {
        lifecycleStage: 3.5,
        explosion: 0,
        wireframe: 0,
        assemblyRotY: Math.PI * 1.55,
        assemblyX: -0.4,
        assemblyY: -0.25,
        camX: -1.2,
        camY: 1.1,
        camZ: 4.8,
        lookX: 0,
        lookY: 0.1,
        lookZ: 0,
        duration: 2.5,
        ease: 'power1.inOut',
        onUpdate: update3D,
      });

      // STAGE 5 (88% -> 100% Scroll): Dealership Showroom & Customer Handover
      tl.to(sceneProps, {
        lifecycleStage: 4.0,
        assemblyRotY: Math.PI * 1.9,
        assemblyX: -1.8,
        assemblyY: -0.2,
        assemblyZ: 0.2,
        camX: 0.8,
        camY: 1.0,
        camZ: 5.4,
        lookX: -0.6,
        lookY: 0,
        lookZ: 0,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: update3D,
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-cyan-500/20 selection:text-cyan-900 font-sans">
      {/* INITIAL 3-SECOND 3D WEB LOGO ANIMATION SPLASH */}
      {isLoading && <Loader onLoaded={() => setIsLoading(false)} durationMs={3000} />}

      {/* Floating Pill Frosted Navigation */}
      <Navbar onOpenRfq={() => setRfqModalOpen(true)} />

      {/* Floating 5-Stage Manufacturing Lifecycle Telemetry HUD */}
      <LifecycleStageHUD currentStage={hudStage} />

      {/* FIXED BACKGROUND 3D CANVAS SCENE */}
      <Scene
        ref={assemblyRef}
        cameraRigRef={cameraRigRef}
        hotspotsVisible={hotspotsVisible}
        selectedHotspot={selectedHotspot}
        onSelectHotspot={setSelectedHotspot}
      />

      {/* MASTER SCROLL TRACK (4 Sections linked to GSAP scrub) */}
      <div ref={scrollContainerRef} className="relative z-10">
        {/* Section 1: Hero Stage (0% - 25%) */}
        <HeroOverlay onOpenRfq={() => setRfqModalOpen(true)} />

        {/* Section 2: Exploded View Stage (25% - 55%) */}
        <CapabilitiesSection onSelectSubAssembly={() => setSelectedHotspot(null)} />

        {/* Section 3: Quality & Precision Stage (55% - 80%) */}
        <QualitySection onOpenRfq={() => setRfqModalOpen(true)} />

        {/* Section 4: B2B RFQ Stage (80% - 100%) */}
        <RfqSection onOpenRfq={() => setRfqModalOpen(true)} />
      </div>

      {/* COMPREHENSIVE CORPORATE CONTENT SECTIONS (INTEGRATED FROM OLD SITE & SPEC) */}
      <div className="relative z-20 bg-[#F8FAFC]/95 backdrop-blur-xl pointer-events-auto shadow-[0_-20px_50px_rgba(15,23,42,0.05)]">
        {/* Full Steel Production to Car Delivery 3D Studio */}
        <AutomotiveLifecycleSection />

        {/* Section 5: About Focus Engineering (500+ Projects, 18+ Years, Advantage) */}
        <AboutSection />

        {/* Section 6: Our Core Services (9 Bento Grid Services from Old Site) */}
        <CoreServicesSection onOpenConsultation={() => setRfqModalOpen(true)} />

        {/* Section 7: Our Impact (4 Radial Gauges: 85%, 93%, 92%, 92% + Hosur Case) */}
        <OurImpactSection />

        {/* Section 8: Our Partners & Our Clients (BMW, CitNOW, TEROTAM, Gargash, Lootah) */}
        <PartnersAndClients />

        {/* Section 9: Executive Endorsements (Steve Faulkner, Murli Iyer, Mukesh Sharma) */}
        <Testimonials />

        {/* Section 10: Global Footprint (40+ Countries with Real World 3D Earth) */}
        <GlobalFootprint />

        {/* Section 11: "Let's Build the Future of Your Business" Execution Partner CTA */}
        <ExecutionPartnerCTA onOpenConsultation={() => setRfqModalOpen(true)} />
      </div>

      {/* Global Corporate Footer */}
      <div className="relative z-20 pointer-events-auto">
        <Footer onOpenConsultation={() => setRfqModalOpen(true)} />
      </div>

      {/* Interactive B2B RFQ Modal */}
      <RfqModal isOpen={rfqModalOpen} onClose={() => setRfqModalOpen(false)} />
    </div>
  );
}

export default App;
