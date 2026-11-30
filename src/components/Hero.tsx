import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Cpu } from 'lucide-react';

interface Bottleneck {
  id: string;
  label: string;
  category: string;
  pillar: string;
  approach: string;
  details: string;
  platform: string;
  targetImpact: string;
}

const bottlenecks: Bottleneck[] = [
  {
    id: 'quality-defects',
    label: 'Quality & Shop-Floor Defects',
    category: 'Dispatch & Line QA',
    pillar: 'Technology + Business Pillar',
    approach: 'Third Eye Digital Inspection + Trained Final Quality Inspectors',
    details: 'Eliminate manual paper checklists with mobile photo-verified inspections, dedicated dispatch-stage QA manpower, and real-time root-cause defect dashboards.',
    platform: 'Third Eye Platform & Final QA Services',
    targetImpact: 'Proven 47% → 84% lift at Hosur plant',
  },
  {
    id: 'inventory-variance',
    label: 'Spare Parts Inventory Variance',
    category: 'Supply Chain & Warehousing',
    pillar: 'Business + Digital Tools',
    approach: 'Automated Cycle Counting & Bin-level QR Audit Systems',
    details: 'Synchronize physical inventory with ERP using handheld smart scanners and automated discrepancy reconciliations for Tier-1 suppliers and dealer hubs.',
    platform: 'PAS Inventory Reconciliation Module',
    targetImpact: '99.4% stock accuracy within 60 days',
  },
  {
    id: 'dealer-audits',
    label: 'Dealer & Process Audits',
    category: 'Dealer Network Performance',
    pillar: 'Business Pillar',
    approach: 'Mystery Shopping & Structured Process Adherence Audits',
    details: 'Deploy certified auditors across 40+ countries to grade OEM standard compliance, mystery evaluations, customer experience metrics, and warranty claim validity.',
    platform: 'Global Field Audit Network & Scoring Engine',
    targetImpact: '+32% compliance lift across 1,200+ outlets',
  },
  {
    id: 'upskilling-hr',
    label: 'Team Upskilling & HR',
    category: 'Human Capability & Culture',
    pillar: 'People Pillar',
    approach: 'Shop-Floor Apprenticeship & Six Sigma Skill Matrix',
    details: 'Custom modular training for assembly operators, line supervisors, and quality heads to build zero-defect mindset and standardized work discipline.',
    platform: 'Focus Learning Academy & Practical SOP Drills',
    targetImpact: '68% reduction in human-induced line reworks',
  },
  {
    id: 'iso-readiness',
    label: 'ISO Readiness & SOPs',
    category: 'Compliance & Governance',
    pillar: 'Governance & Process Pillar',
    approach: 'Rapid ISO 9001, 14001, 45001 & 56000 Certification Pathway',
    details: 'Turnkey gap analysis, SOP documentation, internal pre-audits, and auditor training ensuring 100% first-pass certification with zero non-conformances.',
    platform: 'QMS Digital Document & Audit Trail Suite',
    targetImpact: '100% first-time audit clearance in automotive audits',
  },
  {
    id: 'custom-apps',
    label: 'Custom Digital & Web Apps',
    category: 'Proprietary Tech Deployment',
    pillar: 'Technology Pillar',
    approach: 'Tailored Manufacturing Web & Mobile Execution Tools',
    details: 'Bespoke dashboards, operator mobile terminals, barcode workflows, and real-time executive performance walls tailored to your enterprise ERP.',
    platform: 'Third Eye Enterprise Engine',
    targetImpact: '10x faster defect tracking & dispatch clearance',
  },
];

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  const [selectedBottleneck, setSelectedBottleneck] = useState<Bottleneck>(bottlenecks[0]);

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Background Soft Glows & Clean Pattern */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-cyan-200/40 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none -z-10 bg-tech-grid" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Bold Value Proposition */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 text-cyan-800 text-xs font-semibold tracking-wide mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span>Engineering-Led Transformation · 16+ Years · 40+ Countries</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-6">
            Engineering Excellence.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
              Business Transformation.
            </span>{' '}
            Digital Innovation.
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8">
            Focus Engineering integrates <strong className="text-slate-900 font-semibold">Business Solutions</strong>,{' '}
            <strong className="text-slate-900 font-semibold">People Development</strong>, and{' '}
            <strong className="text-cyan-700 font-semibold">Proprietary Technology</strong> to solve real operational
            bottlenecks and drive measurable, high-margin growth for automotive OEMs, tier suppliers, and enterprises.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-slate-900/15 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Request an Outcome Review
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#pipeline"
              className="px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-semibold text-sm sm:text-base shadow-sm hover:shadow transition-all"
            >
              Explore Transformation Engine
            </a>
          </div>

          {/* Quick proof pills */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 border-t border-slate-200 pt-6 w-full">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-600" />
              <span>Execution-first field specialists</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-600" />
              <span>Third Eye & PAS digital platforms</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-600" />
              <span>UAE · India · Australia</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Rezo-style Interactive Diagnostic Widget */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          id="solutions"
          className="lg:col-span-5 w-full"
        >
          <div className="relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-600 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> Find Your Solution
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                  Select your immediate operational bottleneck
                </h3>
              </div>
              <div className="w-8 h-8 rounded-full bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
                <Cpu className="w-4 h-4" />
              </div>
            </div>

            {/* Chips Grid */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {bottlenecks.map((b) => {
                const isActive = selectedBottleneck.id === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBottleneck(b)}
                    className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-900/10'
                        : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="truncate">{b.label}</div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Solution Card */}
            <motion.div
              key={selectedBottleneck.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl p-5 bg-slate-50 border border-slate-200/90 relative overflow-hidden transition-all duration-300"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-cyan-700 mb-2">
                <span className="uppercase tracking-wider">{selectedBottleneck.pillar}</span>
                <span className="text-slate-500 font-semibold">{selectedBottleneck.category}</span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mb-2.5">
                {selectedBottleneck.approach}
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {selectedBottleneck.details}
              </p>

              {/* Impact Callout */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-white border border-slate-200 mb-4 shadow-sm">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">Relevant Platform</div>
                  <div className="text-xs font-bold text-slate-800 truncate mt-0.5">
                    {selectedBottleneck.platform}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">Target Impact</div>
                  <div className="text-xs font-extrabold text-emerald-600 mt-0.5">
                    {selectedBottleneck.targetImpact}
                  </div>
                </div>
              </div>

              {/* Direct action button */}
              <button
                onClick={onOpenConsultation}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all"
              >
                <span>Discuss This Challenge With Our Specialists</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
