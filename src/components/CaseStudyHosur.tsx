import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, TrendingUp, Sparkles, MapPin } from 'lucide-react';

export const CaseStudyHosur: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left: Case Story & Details */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Verified Field Case Proof
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">
              Dispatch-Stage Quality Inspection Performance Improved from{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                47% to 84%
              </span>
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
              At a major automotive manufacturing operation in Hosur, Focus Engineering deployed trained final quality
              inspection specialists at the pre-dispatch stage to evaluate outgoing components against defined quality
              criteria, strengthen documentation, and enforce zero-defect detection discipline.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-700 font-semibold">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Hosur Manufacturing Operation</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Trained Final QA Specialists</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-medium">
            *Actual project outcome from our Hosur deployment; specific client results depend on operational scope and
            baseline maturity.
          </p>
        </div>

        {/* Right: High-Contrast Visual Comparison (Rezo-style comparison card) */}
        <div className="lg:col-span-5 bg-[#071126] p-8 sm:p-12 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 mb-2">
            Measured Inspection Lift
          </div>
          <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-emerald-400 mb-2">
            47% → 84%
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-8">
            Dispatch-stage quality inspection performance post-Focus deployment.
          </p>

          {/* Progress Bars */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1.5">
                <span>Baseline Inspection Performance</span>
                <span className="font-mono text-slate-300">47%</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                <div className="h-full bg-slate-500 rounded-full w-[47%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-white mb-1.5">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Post-Focus Deployment
                </span>
                <span className="font-mono text-emerald-400 font-extrabold text-sm">84%</span>
              </div>
              <div className="h-3.5 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: '47%' }}
                  whileInView={{ width: '84%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full shadow-md shadow-emerald-500/30"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
