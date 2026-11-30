import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Camera,
  FileCheck2,
  GitBranch,
  ShieldAlert,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Sparkles,
  Play,
  Pause,
  Volume2,
} from 'lucide-react';

interface Stage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  activeInput: number;
  activeOutput: number;
  highlightDescription: string;
  telemetryMetric: string;
  cableColor: string;
}

const stages: Stage[] = [
  {
    id: 'ingestion',
    number: '01',
    title: 'Signals Captured',
    subtitle: 'Shop-Floor Telemetry',
    activeInput: 0,
    activeOutput: 0,
    highlightDescription: 'Paper checklists, camera feeds, and torque sensors ingested real-time.',
    telemetryMetric: '18,420 field data points ingested / hr',
    cableColor: '#06B6D4', // cyan
  },
  {
    id: 'thirdeye',
    number: '02',
    title: 'Third Eye Engine',
    subtitle: 'Photo & AI Inspection',
    activeInput: 1,
    activeOutput: 0,
    highlightDescription: 'Component fitment matched against golden OEM CAD tolerances.',
    telemetryMetric: '99.8% defect detection accuracy',
    cableColor: '#2563EB', // blue
  },
  {
    id: 'rootcause',
    number: '03',
    title: 'Root-Cause Flow',
    subtitle: 'Automated SOP Triage',
    activeInput: 2,
    activeOutput: 1,
    highlightDescription: 'Variance triggers automated 5-Why root cause to station leads.',
    telemetryMetric: '< 4 min average response time',
    cableColor: '#6366F1', // indigo
  },
  {
    id: 'verification',
    number: '04',
    title: 'Field Verification',
    subtitle: 'Dealer & Dispatch Audits',
    activeInput: 3,
    activeOutput: 1,
    highlightDescription: 'Certified Focus inspectors verify pre-dispatch gate compliance across 40+ countries.',
    telemetryMetric: '40+ countries covered simultaneously',
    cableColor: '#10B981', // emerald
  },
  {
    id: 'analytics',
    number: '05',
    title: 'Decision Analytics',
    subtitle: 'EBITDA & Quality Yield',
    activeInput: 1,
    activeOutput: 2,
    highlightDescription: 'Executive dashboards aggregate supplier scorecards and warranty drops.',
    telemetryMetric: 'Proven 47% → 84% QA lift achieved',
    cableColor: '#0284C7', // sky
  },
];

export const PipelineVisualizer: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const currentStage = stages[activeStageIndex];
  const sectionRef = useRef<HTMLDivElement>(null);

  // Auto-play timeline progression (Rezo-style player)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % stages.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const leftNodes = [
    {
      title: 'Photo-Verified Line QA',
      badge: 'Third Eye App',
      icon: <Camera className="w-4 h-4 text-cyan-600" />,
      desc: 'Component fitment, torque mark inspection & weld check',
    },
    {
      title: 'Digital SOP Checklists',
      badge: 'Assembly Feed',
      icon: <FileCheck2 className="w-4 h-4 text-blue-600" />,
      desc: 'Critical fastener torque logs & station signoffs',
    },
    {
      title: 'Dealer Mystery Audits',
      badge: 'Field Network',
      icon: <ShieldAlert className="w-4 h-4 text-indigo-600" />,
      desc: 'Mystery shopping & OEM process compliance scoring',
    },
    {
      title: 'Warehouse & Parts Reconcile',
      badge: 'PAS Digital',
      icon: <GitBranch className="w-4 h-4 text-emerald-600" />,
      desc: 'Bin-level barcode audit & ERP stock discrepancy alerts',
    },
  ];

  const rightNodes = [
    {
      title: 'Instant Defect Flagged & SOP Triage',
      stat: '< 4 min Resolution',
      icon: <CheckCircle className="w-4 h-4 text-cyan-600" />,
      desc: 'Eliminates defect escape to subsequent assembly stations',
    },
    {
      title: 'Dispatch Quality Gate Lift',
      stat: '47% → 84% Hosur Proof',
      icon: <TrendingUp className="w-4 h-4 text-emerald-600" />,
      desc: 'Guaranteed pre-dispatch compliance on OEM delivery yards',
    },
    {
      title: 'Executive BI & Warranty Reduction',
      stat: '-28% Claim Ratio',
      icon: <BarChart3 className="w-4 h-4 text-blue-600" />,
      desc: 'Cross-plant analytics benchmarked against global standards',
    },
  ];

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Header with Scroll Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold tracking-wider uppercase mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> High-Tech Transformation Architecture
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Trust & Precision,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Engineered In Real-Time.
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Inspired by live enterprise neural pipelines: watch real shop-floor signals converge into the Third Eye engine
          and output verified dispatch quality in real-time.
        </p>
      </motion.div>

      {/* Main Interactive Diagram Canvas (Clean Light Canvas with Animated SVG Conduits) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl p-6 sm:p-10 bg-white border border-slate-200 shadow-[0_25px_70px_rgba(15,23,42,0.08)] overflow-hidden"
      >
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.35] pointer-events-none bg-tech-grid" />

        {/* Live telemetry ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200 text-xs font-semibold relative z-10">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-slate-500">SYSTEM ARCHITECTURE:</span>
            <span className="text-slate-900 font-bold">Third Eye & PAS Connected Digital Mesh</span>
          </div>
          <div className="px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-cyan-800 font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-pulse" />
            <span>{currentStage.telemetryMetric}</span>
          </div>
        </div>

        {/* 3-Column Diagram Grid with Connected Graphic Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* LEFT: Input Signals */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-500" /> Field Ingestion Streams
            </div>

            {leftNodes.map((node, idx) => {
              const isHighlighted = idx === currentStage.activeInput;
              return (
                <motion.div
                  key={node.title}
                  animate={{
                    scale: isHighlighted ? 1.02 : 1,
                    x: isHighlighted ? 6 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`p-4 rounded-2xl border transition-all duration-300 relative cursor-pointer ${
                    isHighlighted
                      ? 'bg-blue-50/90 border-blue-500 shadow-md shadow-blue-500/10'
                      : 'bg-slate-50/70 border-slate-200/90 hover:bg-white hover:border-slate-300'
                  }`}
                  onClick={() => {
                    setIsPlaying(false);
                    const matchStage = stages.findIndex((s) => s.activeInput === idx);
                    if (matchStage !== -1) setActiveStageIndex(matchStage);
                  }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-xs">
                        {node.icon}
                      </div>
                      <span className="text-xs font-bold text-slate-900">{node.title}</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                      {node.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-8">{node.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* CENTER: High-Contrast Engine with Real-Time Animated Conduits */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center my-4 lg:my-0 relative">
            {/* SVG Cable Conduits Background (visible on desktop) */}
            <div className="hidden lg:block absolute inset-0 -z-1 pointer-events-none overflow-visible">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 300 320" fill="none">
                {/* Connecting lines from left */}
                <path
                  d="M -120 40 C -40 40, -20 160, 60 160"
                  stroke={currentStage.activeInput === 0 ? currentStage.cableColor : '#CBD5E1'}
                  strokeWidth={currentStage.activeInput === 0 ? 3 : 1.5}
                  className={currentStage.activeInput === 0 ? 'animate-cable-flow' : ''}
                />
                <path
                  d="M -120 110 C -40 110, -20 160, 60 160"
                  stroke={currentStage.activeInput === 1 ? currentStage.cableColor : '#CBD5E1'}
                  strokeWidth={currentStage.activeInput === 1 ? 3 : 1.5}
                  className={currentStage.activeInput === 1 ? 'animate-cable-flow' : ''}
                />
                <path
                  d="M -120 190 C -40 190, -20 160, 60 160"
                  stroke={currentStage.activeInput === 2 ? currentStage.cableColor : '#CBD5E1'}
                  strokeWidth={currentStage.activeInput === 2 ? 3 : 1.5}
                  className={currentStage.activeInput === 2 ? 'animate-cable-flow' : ''}
                />
                <path
                  d="M -120 270 C -40 270, -20 160, 60 160"
                  stroke={currentStage.activeInput === 3 ? currentStage.cableColor : '#CBD5E1'}
                  strokeWidth={currentStage.activeInput === 3 ? 3 : 1.5}
                  className={currentStage.activeInput === 3 ? 'animate-cable-flow' : ''}
                />

                {/* Connecting lines to right */}
                <path
                  d="M 240 160 C 280 160, 320 60, 420 60"
                  stroke={currentStage.activeOutput === 0 ? '#10B981' : '#CBD5E1'}
                  strokeWidth={currentStage.activeOutput === 0 ? 3 : 1.5}
                  className={currentStage.activeOutput === 0 ? 'animate-cable-flow-fast' : ''}
                />
                <path
                  d="M 240 160 C 280 160, 320 160, 420 160"
                  stroke={currentStage.activeOutput === 1 ? '#10B981' : '#CBD5E1'}
                  strokeWidth={currentStage.activeOutput === 1 ? 3 : 1.5}
                  className={currentStage.activeOutput === 1 ? 'animate-cable-flow-fast' : ''}
                />
                <path
                  d="M 240 160 C 280 160, 320 260, 420 260"
                  stroke={currentStage.activeOutput === 2 ? '#10B981' : '#CBD5E1'}
                  strokeWidth={currentStage.activeOutput === 2 ? 3 : 1.5}
                  className={currentStage.activeOutput === 2 ? 'animate-cable-flow-fast' : ''}
                />
              </svg>
            </div>

            {/* Central Illuminated Core (Exact Rezo.ai visual homage) */}
            <div className="relative group flex flex-col items-center">
              {/* Outer glowing pulsing aura */}
              <div className="absolute -inset-6 rounded-full bg-cyan-500/15 blur-2xl animate-pulse pointer-events-none" />
              <div className="w-56 h-56 rounded-full border border-slate-800 bg-[#071126] flex flex-col items-center justify-center p-6 text-center relative shadow-[0_15px_40px_rgba(7,17,38,0.25)]">
                {/* Circuit tracer icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/40 mb-3 flex items-center justify-center animate-bounce-slow">
                  <div className="w-full h-full bg-[#071126] rounded-[14px] flex items-center justify-center">
                    <Cpu className="w-8 h-8 text-cyan-400" />
                  </div>
                </div>

                <div className="font-extrabold text-white text-base tracking-wide">
                  FOCUS ENGINE
                </div>
                <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mt-0.5">
                  Third Eye & PAS Core
                </div>

                <div className="mt-3 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-[10px] text-cyan-300 font-mono">
                  ● Processing Real-Time
                </div>
              </div>

              {/* Connecting badge */}
              <div className="mt-5 text-center">
                <span className="text-xs text-slate-500 font-semibold">Stage {currentStage.number}: </span>
                <span className="text-xs text-slate-900 font-extrabold">{currentStage.title}</span>
                <p className="text-[11px] text-slate-600 max-w-[240px] mt-1 font-medium">
                  {currentStage.highlightDescription}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Realized Impact & Outcomes */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" /> Realized Impact & Outcomes
            </div>

            {rightNodes.map((node, idx) => {
              const isHighlighted = idx === currentStage.activeOutput;
              return (
                <motion.div
                  key={node.title}
                  animate={{
                    scale: isHighlighted ? 1.02 : 1,
                    x: isHighlighted ? 6 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`p-4 rounded-2xl border transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-emerald-50/90 border-emerald-500 shadow-md shadow-emerald-500/10'
                      : 'bg-slate-50/70 border-slate-200/90 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-xs">
                        {node.icon}
                      </div>
                      <span className="text-xs font-bold text-slate-900">{node.title}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded">
                      {node.stat}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-8">{node.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Audio/Scrubber Player Bar (Exact Rezo.ai layout homage!) */}
        <div className="mt-12 pt-6 border-t border-slate-200 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-sm transition-all"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <div className="text-xs font-mono font-bold text-slate-600">
                0:0{activeStageIndex + 1} <span className="text-slate-400">/ 0:05</span>
              </div>
            </div>

            {/* Scrubber indicator line */}
            <div className="flex-1 mx-6 hidden sm:block">
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                  animate={{ width: `${((activeStageIndex + 1) / stages.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <span>Interactive Workflow</span>
            </div>
          </div>

          {/* 5 Step Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {stages.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => {
                    setActiveStageIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`p-3 rounded-xl text-left border transition-all duration-200 ${
                    isActive
                      ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 mb-1">
                    <span>{stage.number}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>
                  <div className="text-xs font-bold truncate">{stage.title}</div>
                  <div className={`text-[10px] truncate ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
