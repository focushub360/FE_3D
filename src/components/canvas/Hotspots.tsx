import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { HOTSPOTS_DATA } from '../../data/specsData';
import { HotspotItem } from '../../types';
import { X, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

interface HotspotsProps {
  visible?: boolean;
  onSelectHotspot?: (item: HotspotItem | null) => void;
  selectedHotspot?: HotspotItem | null;
}

export const Hotspots: React.FC<HotspotsProps> = ({
  visible = true,
  onSelectHotspot,
  selectedHotspot,
}) => {
  if (!visible) return null;

  return (
    <group>
      {HOTSPOTS_DATA.map((spot) => {
        const isSelected = selectedHotspot?.id === spot.id;

        return (
          <group key={spot.id} position={spot.position}>
            <Html center distanceFactor={8} zIndexRange={[100, 0]}>
              <div className="relative group pointer-events-auto">
                {/* 3D Pulsing Pin Beacon */}
                <button
                  onClick={() => onSelectHotspot && onSelectHotspot(isSelected ? null : spot)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-125 focus:outline-none ${
                    isSelected
                      ? 'bg-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.8)] scale-110'
                      : 'bg-slate-900/90 border border-cyan-400/80 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  }`}
                  aria-label={`Inspect ${spot.title}`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 animate-ping absolute opacity-75" />
                  <span className="w-2 h-2 rounded-full bg-white relative z-10" />
                </button>

                {/* Floating Micro-Badge */}
                <div
                  className={`absolute left-9 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase transition-all duration-200 pointer-events-none ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 shadow-lg'
                      : 'bg-slate-900/80 backdrop-blur-md text-cyan-300 border border-cyan-500/30 opacity-90 group-hover:opacity-100 group-hover:translate-x-1'
                  }`}
                >
                  {spot.title}
                </div>

                {/* Glassmorphic Spec Card (when clicked / selected) */}
                {isSelected && (
                  <div className="absolute left-9 top-6 w-80 p-5 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-cyan-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-white z-50 animate-fade-in pointer-events-auto">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                          {spot.category}
                        </span>
                        <h4 className="text-sm font-extrabold text-white leading-snug">{spot.title}</h4>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectHotspot && onSelectHotspot(null);
                        }}
                        className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4 font-normal">
                      {spot.description}
                    </p>

                    <div className="space-y-1.5 p-3 rounded-xl bg-white/[0.04] border border-white/5 text-[11px] font-mono mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Material:</span>
                        <span className="text-cyan-300 font-semibold">{spot.specs.material}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Tolerance:</span>
                        <span className="text-emerald-400 font-semibold">{spot.specs.tolerance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Durability:</span>
                        <span className="text-slate-200">{spot.specs.testingCycle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Standard:</span>
                        <span className="text-cyan-300">{spot.specs.oemStandard}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-cyan-400 font-bold">
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> 100% CMM Validated
                      </span>
                      <a href="#quality" className="hover:underline flex items-center gap-0.5">
                        Inspect Specs <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
