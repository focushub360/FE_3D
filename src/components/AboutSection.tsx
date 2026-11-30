import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, TrendingUp, CheckCircle, ArrowRight, Compass, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80">
      {/* Top Tag & Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Compass className="w-3.5 h-3.5 text-cyan-600" /> Executive Overview
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          About{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Focus Engineering
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
          Delivering Operational Excellence and Sustainable Business Results.
        </p>
      </div>

      {/* Main Grid: Story + 3 Pillars of Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        {/* Left Copy (Exact Content Words from Old Website) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_10px_35px_rgba(15,23,42,0.03)] space-y-5">
            <p className="text-base sm:text-lg text-slate-800 font-semibold leading-relaxed">
              At Focus Engineering, we believe growth is driven by{' '}
              <span className="text-cyan-700 underline decoration-cyan-300 decoration-2 underline-offset-4">
                clarity, capability, and execution
              </span>
              .
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We work closely with leadership teams to identify challenges, design practical solutions, and support
              implementation across business processes, digital systems, people capabilities, and governance frameworks.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our approach blends engineering rigor, strategic insight, and digital innovation, ensuring every engagement
              delivers tangible business outcomes.
            </p>
            <div className="pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-500 font-medium italic">
              "Focus Engineering is a multidisciplinary consulting and engineering firm delivering business consulting,
              digital solutions, capability building, audits, and sustainability services to automotive OEMs, suppliers,
              startups, and technology-led enterprises."
            </div>
          </div>
        </div>

        {/* Right 3 Stat Highlights (500+, 18+, 100+) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/90 shadow-sm hover:border-cyan-400 transition-all group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors">
                500+
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            </div>
            <div className="text-sm font-bold text-slate-800">Successful Projects</div>
            <div className="text-xs text-slate-500 mt-0.5">Delivered across automotive & engineering</div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/90 shadow-sm hover:border-cyan-400 transition-all group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors">
                18+
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
            <div className="text-sm font-bold text-slate-800">Years of Operations</div>
            <div className="text-xs text-slate-500 mt-0.5">Continuous leadership & on-ground execution</div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/90 shadow-sm hover:border-cyan-400 transition-all group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-cyan-600 transition-colors">
                100+
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
            </div>
            <div className="text-sm font-bold text-slate-800">Multi-country Client Presence</div>
            <div className="text-xs text-slate-500 mt-0.5">UAE, India, Australia, GCC, and ASEAN</div>
          </div>
        </div>
      </div>

      {/* The Focus Advantage (Timeline & Stepper from Image 5) */}
      <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-cyan-400 text-xs font-mono uppercase tracking-widest font-bold">
              The Focus Advantage
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Why Global Automotive Leaders Partner With Us
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 transition-all">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg mb-4">
                01
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Proven Multi-Domain Experience</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Proven experience across automotive, engineering, and digital domains with deep on-ground field execution.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/50 transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg mb-4">
                02
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Execution-Focused Approach</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Practical, execution-focused consulting approach delivering measurable plant and dealer outcomes—not just slide decks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
