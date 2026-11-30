# Focus Engineering — 3D Interactive Corporate Website

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r170-black.svg)](https://threejs.org/)
[![R3F](https://img.shields.io/badge/@react--three/fiber-8.17-black.svg)](https://docs.pmnd.rs/react-three-fiber/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12.7-green.svg)](https://greensock.com/gsap/)
[![Lenis](https://img.shields.io/badge/Lenis-1.1.20-orange.svg)](https://lenis.darkroom.engineering/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-cyan.svg)](https://tailwindcss.com/)

An immersive, high-performance 3D corporate web platform built for **Focus Engineering** — multidisciplinary automotive and enterprise transformation partner serving OEMs, tier suppliers, and global enterprises across UAE, India, Australia, and 40+ countries.

---

## 🌟 Key Features & Architecture

### 1. 3D WebGL Powertrain Choreography (4-Phase Scroll Scrub)
Powered by **Three.js**, **React Three Fiber (R3F)**, **GSAP ScrollTrigger**, and **Lenis** smooth momentum scroll:
* **Phase 1: Hero Stage (0% - 25% Scroll)**: Studio-lit metallic V6 twin-turbo powertrain & chassis assembly with idle rotation and mouse-parallax camera tilt.
* **Phase 2: Capabilities / Exploded View (25% - 55% Scroll)**: Sub-assemblies smoothly separate outward along local axes; interactive 3D `<Html>` anchor hotspot pins reveal glassmorphic CAD spec cards.
* **Phase 3: Quality & Precision (55% - 80% Scroll)**: Macro-zoom into cylinder block tolerances; transitions from metallic PBR to technical blueprint wireframe shader mode with CMM ±0.005mm inspection metrics.
* **Phase 4: B2B RFQ & Sourcing (80% - 100% Scroll)**: Assembly reassembles and smoothly shifts left into the background while an interactive Request-for-Quote (RFQ) procurement engine enters on the right.

### 2. High-Performance 60 FPS Guarantee
* **Direct Ref Mutation**: Zero React state re-renders during scroll frames. GSAP timeline directly drives Three.js group transforms and shader uniforms via refs.
* **Lenis Momentum Sync**: Frame-locked with `gsap.ticker` and `lagSmoothing(0)` for zero desynchronization between HTML scroll position and 3D camera waypoints.
* **GPU Clamping**: Adaptive DPR (`dpr={[1, 1.5]}`) with contact shadow maps protecting mobile and integrated GPUs.

### 3. Integrated Executive Content & Design System
* **About Focus Engineering**: Delivering operational excellence across 500+ projects, 18+ years of operations, and 100+ multi-country client engagements.
* **The 9 Core Services**: Auditings, Trainings, Process Excellence, Proprietary Products (Third Eye, PAS), ISO Certifications (IATF 16949, ISO 9001, ISO 14001, ISO/IEC 17025), Web & Software Solutions, Strategic Marketing, Events & Video, and Industry 4.0 Technology.
* **Our Impact & Verified Benchmarks**: 4 radial progress gauges (85%, 93%, 92%, 92%) + Hosur manufacturing case proof (47% → 84% dispatch QA lift).
* **Partners & Clients**: CitNOW, TEROTAM, AGMC (BMW & MINI), Gargash Group (Mercedes-Benz), S.S. Lootah Group, and Abu Dhabi Government.
* **Executive Endorsements**: Direct quotes from Steve Faulkner (CEO Automotive Solutions MENA), Murli Iyer (President & CEO Global Advisory Group LLC), and Mukesh Sharma (Mahindra & Mahindra).
* **Photorealistic 3D Earth**: Interactive WebGL cartography showcasing operating headquarters in Dubai, India, and Australia across 40+ countries.

---

## 🚀 Quick Start & Local Development

### Prerequisites
* **Node.js**: >= 18.0.0
* **npm**: >= 9.0.0

### Installation
```bash
# 1. Clone repository
git clone git@github.com:focushub360/FE_3D.git
cd FE_3D

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build & Preview
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ☁️ Cloud Deployment (1-Click)

### Deploy on Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ffocushub360%2FFE_3D)

Or via Vercel CLI:
```bash
npx vercel
```

### Deploy on Netlify
1. Connect this repository on [Netlify](https://app.netlify.com).
2. Set Build Command: `npm run build`
3. Set Publish Directory: `dist`

---

## 🛠️ Project Structure

```
FE_3D/
├── .agent/skills/ui-ux-pro-max/  # UI/UX Pro Max design intelligence engine
├── design-system/                # Generated master design system tokens
├── public/                       # High-res Focus Engineering logos & assets
│   ├── focus-logo.png
│   └── focus-emblem.png
├── src/
│   ├── components/
│   │   ├── canvas/               # 3D R3F components (Scene, CarAssembly, CameraRig, Hotspots)
│   │   ├── ui/                   # Navbar, HeroOverlay, CapabilitiesSection, QualitySection, RfqModal, Loader
│   │   ├── AboutSection.tsx      # Corporate overview, 500+ projects, 18+ years
│   │   ├── CoreServicesSection.tsx# 9 Bento Grid services from official site
│   │   ├── OurImpactSection.tsx  # 4 radial impact gauges & Hosur proof
│   │   ├── PartnersAndClients.tsx# CitNOW, TEROTAM, BMW AGMC, Gargash, Lootah
│   │   ├── RealisticGlobe.tsx    # 3D WebGL Earth model
│   │   ├── GlobalFootprint.tsx   # 40+ countries interactive network
│   │   └── Footer.tsx            # Global footer with 4 physical office locations
│   ├── data/
│   │   └── specsData.ts          # Centralized OEM specifications & hotspot coordinates
│   ├── types/                    # TypeScript interfaces
│   ├── App.tsx                   # Master GSAP + Lenis scroll timeline orchestrator
│   └── main.tsx                  # Application entry point
├── SPEC.md                       # Comprehensive technical specification
└── vite.config.ts                # Vite configuration
```

---

## 📄 License
Private & Proprietary © 2026 Focus Engineering. All Rights Reserved.
