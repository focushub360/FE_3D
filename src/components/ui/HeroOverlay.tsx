import React from 'react';
import { ArrowDown, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { CORPORATE_STATS } from '../../data/specsData';

interface HeroOverlayProps {
  onOpenRfq: () => void;
}

export const HeroOverlay: React.FC<HeroOverlayProps> = ({ onOpenRfq }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-4 sm:px-6 max-w-7xl mx-auto pointer-events-none"
    >
      {/* Top Value Proposition Box */}
      <div className="max-w-3xl flex flex-col items-start pointer-events-auto">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200/90 text-cyan-800 text-xs font-semibold tracking-wide mb-6 shadow-xs backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
          <span>Precision Engineering · 16+ Years · 40+ Countries</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6">
          Engineering Excellence.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            3D Precision.
          </span>{' '}
          Automotive Scale.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8 font-medium">
          Focus Engineering designs, validates, and manufactures mission-critical powertrain and chassis systems for
          global automotive OEMs. Explore our interactive 3D assembly and manufacturing tolerances below.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onOpenRfq}
            className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-slate-900/15 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Request for Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#capabilities"
            className="px-6 py-3.5 rounded-full bg-white/90 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-semibold text-sm sm:text-base shadow-xs backdrop-blur-md transition-all flex items-center gap-2"
          >
            <span>Inspect 3D Exploded View</span>
            <ArrowDown className="w-4 h-4 text-cyan-600 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Bottom Audited Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pointer-events-auto">
        {CORPORATE_STATS.map((stat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white/85 border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-md"
          >
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-1">{stat.value}</div>
            <div className="text-xs font-bold text-slate-800">{stat.label}</div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
