import React from 'react';
import { ShieldCheck, Award, CheckCircle2, Cpu, ArrowRight } from 'lucide-react';
import { QUALITY_STANDARDS } from '../../data/specsData';

interface QualitySectionProps {
  onOpenRfq: () => void;
}

export const QualitySection: React.FC<QualitySectionProps> = ({ onOpenRfq }) => {
  return (
    <section id="quality" className="relative min-h-screen py-24 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col justify-center pointer-events-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Quality Narrative & ISO Credentials */}
        <div className="lg:col-span-6 flex flex-col gap-6 pointer-events-auto">
          <div className="p-8 sm:p-10 rounded-3xl bg-white/90 border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-4 h-4 text-cyan-600" /> CMM Tolerances & Quality Metrology
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              Quality & Precision,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Engineered to ±0.005 mm.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 font-medium">
              At this scroll stage, our CAD assembly shifts into wireframe blueprint mode. Every machined cylinder,
              transaxle gear tooth, and caliper bore is scanned under laser interferometry and optical CMM probes to
              guarantee zero defect escape before line dispatch.
            </p>

            {/* Quality Certifications Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {QUALITY_STANDARDS.map((std) => (
                <div key={std.code} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-extrabold text-blue-600 font-mono mb-1">{std.code}</div>
                  <div className="text-xs font-bold text-slate-900 mb-0.5">{std.title}</div>
                  <div className="text-[10px] text-slate-500 leading-normal">{std.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenRfq}
                className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all"
              >
                <span>Request Inspection Tolerances</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Reserved for Wireframe 3D Macro View */}
        <div className="lg:col-span-6 flex flex-col justify-end items-end pointer-events-none">
          <div className="pointer-events-auto p-5 rounded-2xl bg-[#061126]/90 border border-cyan-400/40 text-white backdrop-blur-md max-w-sm shadow-2xl">
            <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300 mb-2 pb-2 border-b border-white/10">
              <span>SCANNER TELEMETRY</span>
              <span className="text-emerald-400 font-bold">● ACTIVE</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Bore Roundness:</span>
                <span className="text-white font-mono font-bold">&lt; 0.003 mm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Surface Roughness Ra:</span>
                <span className="text-cyan-300 font-mono font-bold">0.18 µm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CMM Verification:</span>
                <span className="text-emerald-400 font-bold">100% Passed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
