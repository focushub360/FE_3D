import { HotspotItem, SubAssembly } from '../types';

export const CORPORATE_STATS = [
  { value: '16+ Years', label: 'OEM Experience', sub: 'Tier-1 Automotive & Powertrain' },
  { value: '40+ Countries', label: 'Global Footprint', sub: 'UAE · India · Australia & beyond' },
  { value: '47% → 84%', label: 'Dispatch QA Lift', sub: 'Hosur Manufacturing Benchmark' },
  { value: '±0.005 mm', label: 'Machining Precision', sub: 'CMM & Optical Multi-Sensor QA' },
];

export const SUB_ASSEMBLIES: SubAssembly[] = [
  {
    id: 'engine',
    name: 'V6 Twin-Turbocharged Powertrain',
    role: 'Central Power Plant',
    explodedOffset: [0, 1.8, 0],
    specs: {
      Displacement: '3.0L Twin-Turbo Direct Injection',
      BlockMaterial: 'A356-T6 Cast Aluminum Alloy',
      CompressionRatio: '10.2:1 High-Yield Dynamic',
      PeakTorque: '650 Nm @ 1,800 - 5,200 RPM',
    },
  },
  {
    id: 'transmission',
    name: '8-Speed Dual-Clutch Transaxle',
    role: 'Torque Vectoring Transmission',
    explodedOffset: [0, -1.2, -0.7],
    specs: {
      ShiftSpeed: '< 80 ms Shift Latency',
      Casing: 'Pressure Die-Cast Magnesium Alloy',
      GearRatioSpread: '7.8:1 Extended Ratio Range',
      Efficiency: '97.4% Mechanical Transfer Yield',
    },
  },
  {
    id: 'front-axle',
    name: 'Front Double-Wishbone & Steering Rack',
    role: 'Kinematic Lateral Handling',
    explodedOffset: [-0.4, 0, 2.2],
    specs: {
      ControlArms: 'Forged 6061-T6 Aluminum',
      BrakeCalipers: 'Monobloc 6-Piston Performance Alloy',
      Rotors: '380mm Cross-Drilled Carbon Ceramic',
      SteeringRatio: '13.5:1 Variable Electric Power Rack',
    },
  },
  {
    id: 'rear-axle',
    name: 'Rear Multi-Link & Electronic LSD',
    role: 'Traction & Stability Module',
    explodedOffset: [0.4, 0, -2.4],
    specs: {
      Differential: 'Torque-Vectoring Electronic Limited Slip',
      Subframe: 'Hydroformed High-Strength Tubular Steel',
      Dampers: 'Adaptive Magnetorheological Coilovers',
      ToeControl: 'Active Rear-Wheel Assist Actuator',
    },
  },
  {
    id: 'exhaust',
    name: 'Titanium Dual Equal-Length Exhaust',
    role: 'Scavenging & Thermal Mitigation',
    explodedOffset: [1.6, -0.4, 0],
    specs: {
      Tubing: 'Grade 5 Titanium Lightweight Welded',
      ThermalShielding: 'Inconel 625 Multi-Layer Heat Mat',
      BackpressureDrop: '-32% Restriction vs. Cast Iron',
      WeightSaving: '14.2 kg Structural Reduction',
    },
  },
];

export const HOTSPOTS_DATA: HotspotItem[] = [
  {
    id: 'engine-block',
    title: 'Precision Cylinder Block & Head',
    category: 'Powertrain Core',
    position: [0, 0.4, 0],
    specs: {
      material: 'A356-T6 Aluminum / Silicon Alloy',
      tolerance: '±0.005 mm Cylindrical Bore Roundness',
      weight: '48.5 kg Bare Block Casting',
      testingCycle: '10,000 Hours Continuous Dyno Durability',
      oemStandard: 'IATF 16949 / ISO 9001:2015 Class A',
    },
    description:
      'High-pressure die-cast block featuring laser-honed iron plasma bore coatings for zero friction and extreme thermal stability under 28 bar boost pressure.',
  },
  {
    id: 'dct-transmission',
    title: 'Dual-Clutch Electro-Hydraulic Transaxle',
    category: 'Transmission & Gearing',
    position: [0, -0.6, -0.8],
    specs: {
      material: 'AZ91D Lightweight Magnesium Die-Cast',
      tolerance: 'DIN 3962 Quality Class 4 Gear Teeth',
      weight: '72.0 kg Wet Transaxle Assembly',
      testingCycle: '350,000 Shift Cycles Verification',
      oemStandard: 'ISO 26262 ASIL-D Functional Safety',
    },
    description:
      'Integrated concentric dual-clutch unit featuring diamond-like carbon (DLC) synchronizers and helical ground gearsets for near-silent high-RPM transfer.',
  },
  {
    id: 'front-brakes',
    title: 'Monobloc 6-Piston Caliper & Carbon Rotor',
    category: 'Chassis & Braking',
    position: [-1.2, -0.2, 1.4],
    specs: {
      material: 'Forged 7075-T6 Billet Aluminum',
      tolerance: '±0.003 mm Caliper Bore Concentricity',
      weight: '3.4 kg Per Front Caliper Assembly',
      testingCycle: '1,200°C Thermal Shock Bedding Cycles',
      oemStandard: 'ECE R90 High-Performance Automotive',
    },
    description:
      'Engineered with staggered stainless steel ventilated pistons, titanium pad abutment plates, and radial mounting for zero flex under 1.8G decelerations.',
  },
  {
    id: 'titanium-exhaust',
    title: 'Hydroformed Titanium Exhaust Headers',
    category: 'Thermal & Exhaust Systems',
    position: [0.9, -0.2, 0.2],
    specs: {
      material: 'Titanium Grade 5 (Ti-6Al-4V)',
      tolerance: '±0.010 mm Flange Planarity',
      weight: '4.8 kg Equal-Length Header Pair',
      testingCycle: '950°C Continuous Thermal Gas Cycling',
      oemStandard: 'ISO 14001 Emissions & Thermal Protocol',
    },
    description:
      'Computer-modeled 3-into-1 merge collectors with CFD-tuned primary lengths to optimize exhaust pulse scavenging and reduce turbine inlet backpressure.',
  },
];

export const QUALITY_STANDARDS = [
  {
    code: 'IATF 16949:2016',
    title: 'Automotive Quality Management',
    desc: 'Stringent defect prevention, variation reduction, and supply chain zero-waste governance.',
  },
  {
    code: 'ISO 9001:2015',
    title: 'Certified QMS Architecture',
    desc: 'Audited manufacturing operations, continuous shop-floor SOP drills, and traceable quality verification.',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Environmental Compliance',
    desc: 'Closed-loop industrial recycling, hazardous chemical elimination, and zero-landfill scrap rate.',
  },
  {
    code: 'ISO/IEC 17025',
    title: 'Metrology & CMM Competence',
    desc: 'Laser interferometer gauge calibration, coordinate measuring machines (CMM), and optical verification.',
  },
];

export const RFQ_MATERIALS = [
  'Aerospace Aluminum 7075-T6',
  'Automotive Structural Aluminum A356-T6',
  'Titanium Grade 5 (Ti-6Al-4V)',
  'Chromoly High-Strength Steel 4130',
  'Forged Tool Steel 4340 Nickel-Chromium',
  'Magnesium Die-Cast Alloy AZ91D',
];

export const PRODUCTION_TIERS = [
  { id: 'proto', label: 'Prototype & R&D', qty: '1 - 50 Units', leadTime: '2 - 3 Weeks' },
  { id: 'pilot', label: 'Pilot Production', qty: '50 - 5,000 Units', leadTime: '4 - 6 Weeks' },
  { id: 'oem', label: 'OEM Mass Manufacturing', qty: '5,000+ Units / mo', leadTime: '8 - 12 Weeks' },
];
