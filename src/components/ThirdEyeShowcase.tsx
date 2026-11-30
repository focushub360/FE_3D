import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  CheckCircle,
  AlertTriangle,
  Clock,
  Camera,
  Filter,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface FeedItem {
  id: string;
  station: string;
  note: string;
  time: string;
  status: 'Critical' | 'Passed' | 'CAPA Open';
  photo: boolean;
}

const allFeedItems: FeedItem[] = [
  {
    id: '1',
    station: 'Dispatch Gate 03 — Precision Casting Batch #412',
    note: 'Surface Tolerance Flag · Photo Attached',
    time: '14m ago',
    status: 'Critical',
    photo: true,
  },
  {
    id: '2',
    station: 'Assembly Line B — Final Dispatch QA',
    note: '32/32 Checkpoints Verified',
    time: '22m ago',
    status: 'Passed',
    photo: true,
  },
  {
    id: '3',
    station: 'Regional Dealer #14 — Service Bay Compliance',
    note: '2 Minor SOP Gaps Logged',
    time: '38m ago',
    status: 'CAPA Open',
    photo: false,
  },
  {
    id: '4',
    station: 'Supplier Incoming Lot #889 — Dimensional Audit',
    note: 'Tolerance Drift > 0.2mm · Photo Attached',
    time: '1h ago',
    status: 'Critical',
    photo: true,
  },
  {
    id: '5',
    station: 'Paint & Finish Line 2 — Shift B Audit',
    note: '100% Checklist Sync Completed',
    time: '2h ago',
    status: 'Passed',
    photo: true,
  },
];

interface ThirdEyeShowcaseProps {
  onOpenConsultation: () => void;
}

export const ThirdEyeShowcase: React.FC<ThirdEyeShowcaseProps> = ({ onOpenConsultation }) => {
  const [filter, setFilter] = useState<'All Logs' | 'Critical' | 'CAPA Open' | 'Passed'>('All Logs');

  const filteredItems = allFeedItems.filter((item) => {
    if (filter === 'All Logs') return true;
    return item.status === filter;
  });

  return (
    <section id="platforms" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header with Scroll Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> Mobile & Web Quality Monitoring Platform
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Third Eye —{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            Digital Inspection & Quality Monitoring.
          </span>
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Digitizes manufacturing, pre-dispatch, and dealer inspections into structured workflows with photo evidence,
          instant non-conformance flagging, and executive visibility.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Problem / Solution / Impact Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-5 rounded-2xl bg-white border border-rose-100 shadow-xs"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-rose-600 mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> Problem Area
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Paper-based inspection sheets, delayed defect escalation, missing visual evidence, and blind spots across
              multiple assembly lines or dealership branches.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-5 rounded-2xl bg-white border border-cyan-200 shadow-xs"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-700 mb-1.5 flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-cyan-600" /> The Solution
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Mobile digital checklists with mandatory photo capture, structured defect tagging, timestamped logs, and a
              centralized web quality command dashboard.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-5 rounded-2xl bg-white border border-emerald-200 shadow-xs"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 mb-1.5 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Business Impact
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Clear recurring-defect visibility, verifiable audit accountability across every plant and yard, and
              faster corrective action (CAPA) cycles.
            </p>
          </motion.div>

          <button
            onClick={onOpenConsultation}
            className="mt-2 w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-all"
          >
            <span>Book a Third Eye Live Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Live Interactive Software Mockup (High-Tech Dark Command Frame) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-3xl bg-[#071126] border border-slate-800 p-6 sm:p-7 shadow-[0_20px_60px_rgba(7,17,38,0.25)] text-white"
        >
          {/* Dashboard Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-800 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-extrabold text-sm sm:text-base text-white">
                Third Eye · Quality Command Dashboard
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-400/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Capture: Mobile Photo Sync
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {(['All Logs', 'Critical', 'CAPA Open', 'Passed'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === tab
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 3 Metric Stats */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 mb-6">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Pass / Compliance</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">94.2%</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Showing Records</div>
              <div className="text-xl sm:text-2xl font-black text-cyan-300 mt-0.5">{filteredItems.length}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Action Required</div>
              <div className="text-xl sm:text-2xl font-black text-amber-400 mt-0.5">3</div>
            </div>
          </div>

          {/* Inspection Feed */}
          <div className="space-y-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
              <span>Recent Inspection & Defect Feed</span>
              <span className="text-cyan-400 lowercase font-mono">click filters to sort</span>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="p-3.5 rounded-xl bg-white/[0.04] border border-white/5 hover:border-cyan-500/30 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-white truncate">{item.station}</div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{item.note}</span>
                      <span>·</span>
                      <span className="font-mono text-[10px] text-slate-500">{item.time}</span>
                    </div>
                  </div>

                  <div>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wide uppercase ${
                        item.status === 'Critical'
                          ? 'bg-rose-950/90 text-rose-300 border border-rose-500/40'
                          : item.status === 'Passed'
                          ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-950/90 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
