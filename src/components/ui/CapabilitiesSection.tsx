import React, { useState } from 'react';
import { SUB_ASSEMBLIES } from '../../data/specsData';
import { Layers, Sparkles, Check, ArrowRight, Eye } from 'lucide-react';
import { SubAssembly } from '../../types';

interface CapabilitiesSectionProps {
  onSelectSubAssembly?: (sub: SubAssembly) => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ onSelectSubAssembly }) => {
  const [activeTab, setActiveTab] = useState<string>(SUB_ASSEMBLIES[0].id);
  const activeSub = SUB_ASSEMBLIES.find((s) => s.id === activeTab) || SUB_ASSEMBLIES[0];

  return (
    <section id="capabilities" className="relative min-h-screen py-24 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col justify-center pointer-events-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Floating HUD: Exploded View Controls & Telemetry */}
        <div className="lg:col-span-5 flex flex-col gap-5 pointer-events-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-white/90 border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> Interactive Exploded View
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
              Modular Sub-Assembly{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Kinematics.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-medium">
              As you scroll through this stage, GSAP ScrollTrigger separates the powertrain, suspension wishbones, and
              exhaust along local axes. Click the 3D hotspot pins on the model to inspect manufacturing specs.
            </p>

            {/* Sub-Assembly Selector Chips */}
            <div className="flex flex-col gap-2 mb-6">
              {SUB_ASSEMBLIES.map((sub) => {
                const isActive = sub.id === activeTab;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setActiveTab(sub.id);
                      onSelectSubAssembly && onSelectSubAssembly(sub);
                    }}
                    className={`text-left px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-900/10'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{sub.name}</div>
                      <div className={`text-[10px] mt-0.5 ${isActive ? 'text-cyan-300' : 'text-slate-500'}`}>
                        {sub.role}
                      </div>
                    </div>
                    <Eye className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Live Spec Breakdown for Selected Component */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-mono font-bold uppercase text-slate-500 mb-2">
                Engineering Specifications
              </div>
              <div className="space-y-1.5 text-xs font-medium">
                {Object.entries(activeSub.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-500">{key}:</span>
                    <span className="font-bold text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Area: Reserved for 3D Camera Focus & Hotspot Interactions */}
        <div className="lg:col-span-7 flex flex-col justify-end items-end pointer-events-none min-h-[400px]">
          <div className="pointer-events-auto p-4 rounded-2xl bg-slate-900/80 backdrop-blur-md text-white text-xs border border-cyan-400/30 max-w-xs shadow-xl hidden sm:block">
            <div className="flex items-center gap-2 text-cyan-400 font-bold mb-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>3D Hotspot Telemetry Ready</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Hover and click pulsing pins on the engine and suspension to examine tolerance margins and CAD alloys.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
