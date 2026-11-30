# SPEC.md: Focus Engineering 3D Corporate Website

## 1. Executive Overview & Technical Stack
- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS (Modern Glassmorphism & Cyber-Industrial Design System)
- **3D Graphics:** Three.js (`three`), `@react-three/fiber` (R3F), `@react-three/drei`
- **Smooth Momentum Scroll:** `lenis` (v1.x) synchronized directly to GSAP ticker
- **Scroll & Spatial Animation:** `gsap` (with `ScrollTrigger` plugin)
- **Vector Iconography:** `lucide-react`

---

## 2. Core Architectural Principles & Performance Constraints
1. **Zero Scroll Frame Re-renders:**
   - Scroll scrubbing mutates Three.js `group.position`, `group.rotation`, and `material` properties directly via mutable `useRef` handles.
   - React state is strictly reserved for user-triggered modals (e.g., active hotspot modal, RFQ submission state) and is never touched during scroll ticks.
2. **Lenis + GSAP ScrollTrigger Synchronization:**
   ```typescript
   const lenis = new Lenis({
     duration: 1.2,
     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
     smoothWheel: true,
   });
   lenis.on('scroll', ScrollTrigger.update);
   gsap.ticker.add((time) => lenis.raf(time * 1000));
   gsap.ticker.lagSmoothing(0);
   ```
3. **Mobile GPU & Thermal Safeguards:**
   - Canvas clamped to `dpr={[1, 2]}`.
   - PBR geometry constructed procedurally with optimized polygon budgets (~25k-40k triangles total).
   - High-contrast wireframe and blueprint edge highlights rendered via Three.js material transitions.
4. **Semantic HTML Overlays:**
   - 3D Canvas fixed at `inset-0` with `pointer-events: none` on transparent backgrounds.
   - All interactive UI buttons, dropdowns, and form inputs explicitly enabled with `pointer-events: auto`.

---

## 3. Directory & File Architecture
```
f:\Projects\FE_Page\
├── SPEC.md
├── src\
│   ├── data\
│   │   └── specsData.ts              # Corporate copy, hotspot 3D vector coordinates, ISO credentials, B2B RFQ options
│   ├── types\
│   │   └── index.ts                  # TypeScript definitions for Hotspots, Sub-assemblies, and RFQ forms
│   ├── components\
│   │   ├── canvas\
│   │   │   ├── Scene.tsx             # Canvas wrapper, studio HDR/ambient lighting, shadows, DPR clamping
│   │   │   ├── CarAssembly.tsx       # Procedural PBR automotive powertrain & chassis assembly with sub-mesh refs
│   │   │   ├── CameraRig.tsx         # Mouse-parallax tilt & GSAP-driven camera trajectory
│   │   │   └── Hotspots.tsx          # 3D interactive pins with <Html> projection and glassmorphic spec modal
│   │   └── ui\
│   │       ├── Navbar.tsx            # Floating frosted-glass pill navbar with quick RFQ trigger
│   │       ├── HeroOverlay.tsx       # Phase 1: Automotive value proposition, stats pill, and scroll prompt
│   │       ├── CapabilitiesSection.tsx # Phase 2: Exploded view breakdown & sub-assembly inspection HUD
│   │       ├── QualitySection.tsx    # Phase 3: Wireframe edge inspection, ISO 9001 / IATF 16949 specs
│   │       ├── RfqModal.tsx          # Phase 4: B2B Request-for-Quote interactive form with cost calculator
│   │       └── Loader.tsx            # Luxury initial suspense progress bar
│   ├── App.tsx                       # Master orchestrator: Lenis init, GSAP master scrub timeline, section layout
│   ├── main.tsx
│   └── index.css                     # Design tokens, grid patterns, glassmorphic styling
```

---

## 4. 4-Phase Master Scroll Choreography

The entire website experience spans 4 discrete, immersive scroll sections synchronized to a single master GSAP ScrollTrigger timeline:

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Lenis Scroll)
    participant ST as GSAP ScrollTrigger
    participant C as Three.js CameraRig
    participant A as CarAssembly (Sub-Meshes)
    participant UI as Semantic HTML Overlay

    Note over U,UI: Phase 1: Hero (0% - 25% Scroll)
    U->>ST: Scrolls from top
    ST->>A: Slow idle Y-rotation & subtle mouse parallax
    ST->>UI: Fade Hero value prop & trust metrics

    Note over U,UI: Phase 2: Capabilities / Exploded View (25% - 55% Scroll)
    U->>ST: Continues scrolling
    ST->>A: Explodes sub-meshes outward (Engine +Y, Axles +/-Z, Trans -Y, Exhaust +X)
    ST->>A: Reveals 3D Hotspot pins on sub-assemblies
    ST->>UI: Slid-in Capabilities HUD & Hotspot glassmorphic spec cards

    Note over U,UI: Phase 3: Quality & Precision (55% - 80% Scroll)
    U->>ST: Continues scrolling
    ST->>C: Zooms camera in macro focus (1.8 units from cylinder head)
    ST->>A: Material interpolates to Blueprint / Wireframe edge mode
    ST->>UI: Displays ISO 9001 / IATF 16949 & ±0.005mm tolerance metrics

    Note over U,UI: Phase 4: B2B RFQ & Contact (80% - 100% Scroll)
    U->>ST: Reaches final section
    ST->>A: Reassembles chassis components and shifts left (-1.8 units)
    ST->>UI: Slides in B2B Request-for-Quote interactive form on the right
```

### Detailed Section Specifications:

### Phase 1: Hero (`0% - 25%` Scroll)
- **Visuals:** Studio-lit procedural powertrain assembly (V6 Twin-Turbo + Dual-Clutch transmission + front/rear suspension wishbones).
- **Materials:** PBR brushed titanium, satin chrome, Brembo-red calipers, cast iron engine block.
- **Interactions:** Subtle mouse-parallax tilt (&plusmn;0.12 radians).
- **Overlay:** Headline: *"Engineering Excellence. 3D Precision. Automotive Innovation."*, verified stats: `16+ Years`, `40+ Countries`, `47% → 84% Dispatch Lift`.

### Phase 2: Capabilities & Exploded View (`25% - 55%` Scroll)
- **Visuals:** Smooth separation of components along local coordinate vectors:
  - Engine Block: `y: +1.8`
  - Transmission: `y: -1.2, z: -0.6`
  - Front Axle & Suspension: `z: +2.2, x: -0.4`
  - Rear Axle & Differential: `z: -2.4, x: +0.4`
  - Exhaust & Headers: `x: +1.6, y: -0.5`
- **3D Hotspot Pins:** R3F `<Html>` pins projecting at component centroids. Clicking opens interactive glassmorphic detail drawer with CAD tolerance ratings, material composition, and failure rates.

### Phase 3: Quality & Precision (`55% - 80%` Scroll)
- **Visuals:** Camera transitions to a macro inspection angle (`position: [1.2, 0.8, 2.5]`).
- **Material State:** Materials seamlessly switch to technical blueprint wireframe (`wireframe: true`) with glowing cyan edge highlights and laser scan line.
- **Overlay:** Zero-defect CMM benchmarks: `±0.005mm` CNC tolerance, ISO 9001:2015, IATF 16949:2016 automotive compliance, Six Sigma Black Belt verification.

### Phase 4: B2B RFQ & Conversion (`80% - 100%` Scroll)
- **Visuals:** Assembly smoothly re-converges to its unified form and docks into the left third of the viewport (`x: -1.8`).
- **Overlay:** High-converting B2B RFQ form slides in on the right:
  - Production Volume Tier (`Prototype: 1-50`, `Pilot: 50-5,000`, `Mass OEM: 5,000+`)
  - Material Selection (Aerospace Aluminum 7075, Titanium Grade 5, Tool Steel)
  - Lead-time estimator and instant project consultation dispatch.

---

## 5. Verification & Quality Gates
- `npm run build` passes with zero TypeScript warnings or errors.
- Smooth 60fps frame rate maintained during rapid Lenis scroll scrubbing.
- Seamless responsive viewport fallback across mobile, tablet, and desktop viewports.
