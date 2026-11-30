import React from 'react';
import { Layers, Cpu, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface LifecycleStageHUDProps {
  currentStage: number; // 0 to 4
}

const STAGES = [
  {
    step: '01',
    title: 'Raw Steel & BIW Stamping',
    desc: 'Hydroformed tubular chassis & laser-cut structural sheet panels',
    badge: 'Body-In-White',
    icon: <Layers className="w-3.5 h-3.5 text-cyan-500" />,
  },
  {
    step: '02',
    title: 'Powertrain Marriage',
    desc: 'V6 twin-turbo direct injection, 8-speed DCT & double wishbones',
    badge: 'Mechanical Integration',
    icon: <Cpu className="w-3.5 h-3.5 text-blue-500" />,
  },
  {
    step: '03',
    title: 'CMM Laser Metrology Gate',
    desc: '±0.005mm micro-tolerance optical scan & IATF 16949 pass',
    badge: 'Hosur QA Proof',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />,
  },
  {
    step: '04',
    title: 'Aerodynamic Body & Paint',
    desc: 'Multi-coat metallic obsidian finish & wind-tunnel aero shell',
    badge: 'Final Assembly',
    icon: <Sparkles className="w-3.5 h-3.5 text-amber-500" />,
  },
  {
    step: '05',
    title: 'Dealer Showroom & Handover',
    desc: 'PDI certified, CitNOW customer video handover & distribution',
    badge: '350+ GCC Dealers',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />,
  },
];

export const LifecycleStageHUD: React.FC<LifecycleStageHUDProps> = ({ currentStage }) => {
  const index = Math.min(Math.max(0, Math.floor(currentStage)), STAGES.length - 1);
  const active = STAGES[index];

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-3 p-3.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.08)] pointer-events-auto transition-all duration-300">
      {/* Step Circle */}
      <div className="w-10 h-10 rounded-xl bg-slate-900 text-cyan-400 font-mono font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
        {active.step}
      </div>

      {/* Info Block */}
      <div className="flex flex-col pr-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-full border border-cyan-200">
            {active.badge}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Stage {index + 1} of 5</span>
        </div>
        <div className="text-xs font-black text-slate-900 mt-0.5 tracking-tight flex items-center gap-1.5">
          {active.icon}
          <span>{active.title}</span>
        </div>
        <div className="text-[11px] text-slate-500 font-medium max-w-xs truncate">
          {active.desc}
        </div>
      </div>
    </div>
  );
};
