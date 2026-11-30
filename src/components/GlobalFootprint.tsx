import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, MapPin, Building2, CheckCircle, Navigation, Sparkles } from 'lucide-react';
import { RealisticGlobe } from './RealisticGlobe';

interface RegionData {
  id: string;
  number: string;
  name: string;
  hub: string;
  summary: string;
  keyMetric: string;
  scope: string;
  countries: string[];
}

const regions: RegionData[] = [
  {
    id: 'mena',
    number: '01',
    name: 'Middle East & North Africa',
    hub: 'Dubai Corporate HQ (48 Burj Gate, Downtown)',
    summary:
      'Anchored by our Corporate Office in Dubai Downtown (UAE), delivering GCC-wide dealership process audits, customer experience mystery evaluations, and high-level OEM corporate advisory.',
    keyMetric: '350+ GCC Dealer Audits Executed',
    scope: 'GCC & MENA Distribution Standards',
    countries: ['Dubai / UAE', 'Kuwait', 'Bahrain', 'Qatar', 'Oman', 'Turkey', 'Egypt'],
  },
  {
    id: 'sea',
    number: '02',
    name: 'South & Southeast Asia',
    hub: 'India Regional Hub (Hosur & Tamil Nadu)',
    summary:
      'Primary manufacturing engineering powerhouse: deploying final-gate QA inspectors at Hosur, supplier quality scorecards, TVS-ecosystem operations, and multi-site factory audits.',
    keyMetric: '47% → 84% Dispatch QA Lift (Hosur Proof)',
    scope: 'Assembly Line QA & Factory Audits',
    countries: ['India', 'Sri Lanka', 'Bangladesh', 'Nepal', 'Indonesia', 'Thailand', 'Vietnam'],
  },
  {
    id: 'e-africa',
    number: '03',
    name: 'East & Southern Africa',
    hub: 'Nairobi & Johannesburg Field Grid',
    summary:
      'Standardizing automotive dealer sales & service standards, warranty inspection validity, field technician upskilling, and multi-country franchise audits.',
    keyMetric: '140+ Dealerships Certified',
    scope: 'Warranty & SOP Governance',
    countries: ['Kenya', 'Tanzania', 'Uganda', 'South Africa', 'Mozambique', 'Zambia'],
  },
  {
    id: 'w-africa',
    number: '04',
    name: 'West & Central Africa',
    hub: 'Lagos & Accra Field Network',
    summary:
      'Automotive importer quality inspections, warehouse spare parts reconciliation systems, and local assembly line ramp-up verification.',
    keyMetric: '99.2% Inventory Accuracy Achieved',
    scope: 'Supply Chain & Cycle Counting',
    countries: ['Nigeria', 'Ghana', 'Ivory Coast', 'Senegal', 'Cameroon'],
  },
  {
    id: 'latam',
    number: '05',
    name: 'Latin America & Oceania',
    hub: 'Australia Regional Office (Victoria) & LatAm Grid',
    summary:
      'Operating office in Aintree VIC Australia managing Oceania field standards, coupled with cross-border benchmark studies across key Latin American OEM hubs.',
    keyMetric: '40+ Countries Global Total',
    scope: 'Cross-Border OEM Benchmarking',
    countries: ['Australia', 'Brazil', 'Mexico', 'Colombia', 'Chile', 'Peru', 'Guatemala'],
  },
];

export const GlobalFootprint: React.FC = () => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('mena');
  const activeRegion = regions.find((r) => r.id === selectedRegionId) || regions[0];

  return (
    <section id="reach" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Globe className="w-3.5 h-3.5 text-cyan-600" /> Photorealistic 3D WebGL Earth
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Real World Operations,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Rendered In True 3D.
          </span>
        </h2>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Spin and explore our real-world physical Earth in WebGL 3D. Operating headquarters in the{' '}
          <strong>UAE, India, and Australia</strong> powering cross-border factory inspections, dealer audits, and global
          automotive supply chains.
        </p>
      </motion.div>

      {/* Main Full-Scale 3D Earth Card */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl bg-white border border-slate-200 shadow-[0_25px_70px_rgba(15,23,42,0.08)] overflow-hidden p-6 sm:p-10"
      >
        {/* Top Region Tabs Scrubber */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200 mb-6">
          <div className="flex flex-wrap gap-2">
            {regions.map((reg) => {
              const isActive = reg.id === selectedRegionId;
              return (
                <button
                  key={reg.id}
                  onClick={() => setSelectedRegionId(reg.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="text-[10px] font-mono opacity-60">{reg.number}</span>
                  <span>{reg.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-cyan-800 bg-cyan-50 border border-cyan-200 px-3.5 py-1 rounded-full font-bold flex items-center gap-2 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
              <span>Interactive 3D Orbit: Click & Drag to Spin</span>
            </span>
          </div>
        </div>

        {/* Photorealistic 3D Globe WebGL Container */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#030d22] via-[#051536] to-[#020a1c] border border-slate-800 text-white overflow-hidden shadow-2xl flex flex-col items-center">
          {/* Subtle star aura and nebula reflections */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Top telemetry status ribbon */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 p-5 border-b border-white/10 text-xs relative z-10 backdrop-blur-xs">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-extrabold flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 animate-pulse" /> PHOTOREALISTIC SATELLITE TELEMETRY
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-200 font-semibold">{activeRegion.hub}</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-500/30 font-bold">
              {activeRegion.keyMetric}
            </div>
          </div>

          {/* Three.js 3D WebGL Canvas Component */}
          <RealisticGlobe activeRegionId={selectedRegionId} />

          {/* Bottom Live Data Bar on 3D Globe */}
          <div className="w-full p-4 sm:px-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs relative z-10 bg-slate-950/40">
            <div className="flex flex-wrap items-center gap-4 text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-3 h-3 rounded-full bg-cyan-400 border border-white inline-block shadow-sm" />
                <span>Global HQs (Dubai, India, Australia)</span>
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white inline-block shadow-sm" />
                <span>Active Field Audit Deployments</span>
              </span>
            </div>
            <div className="text-[11px] text-cyan-300 font-mono font-semibold">
              Authentic Earth Tilt (23.5°) · Metallic Meridian Ring Stand · Drifting Clouds
            </div>
          </div>
        </div>

        {/* Content Details Below Globe (Synced with active region) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 mb-1">
                <Building2 className="w-4 h-4 text-cyan-600" />
                <span>Regional Operational Scope</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                {activeRegion.name}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed font-medium mb-4">
                {activeRegion.summary}
              </p>

              {/* Covered Countries Chips */}
              <div className="flex flex-wrap gap-2">
                {activeRegion.countries.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 shadow-xs"
                  >
                    <MapPin className="w-3 h-3 text-cyan-600" />
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/50 border border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Verified Field Metric</div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
                {activeRegion.keyMetric}
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold mb-3">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cross-border field certified auditing specialists</span>
              </div>
              <div className="text-xs text-slate-500 leading-relaxed">
                Direct integration with OEM warranty claims, mystery shopping CX indices, and dispatch quality
                metrics.
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
