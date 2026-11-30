import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Users, Cpu, Check, ArrowRight, Sparkles } from 'lucide-react';

interface PillarItem {
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
}

interface Pillar {
  id: string;
  tabLabel: string;
  tagline: string;
  overview: string;
  icon: React.ReactNode;
  items: PillarItem[];
}

const pillarsData: Pillar[] = [
  {
    id: 'business',
    tabLabel: '01. Business Solutions',
    tagline: 'Operational & Process Excellence',
    overview:
      'Rather than fragmented consulting, we deploy experienced field specialists who diagnose, re-engineer, and govern plant floor processes with quantified cost and throughput gains.',
    icon: <Briefcase className="w-5 h-5" />,
    items: [
      {
        title: 'Audits & Assessments',
        badge: 'Field-Verified Intelligence',
        description: 'Structured Parts, Process, Mystery, and Infrastructure audits alongside OEM vs. aftermarket parts pricing benchmarking.',
        deliverables: ['Mystery Shopping & CX Surveys', 'Tier-1 Supplier Quality Audits', 'OEM Compliance Checklists'],
      },
      {
        title: 'Operational & Process Excellence',
        badge: 'Diagnosis to Implementation',
        description: 'Lean Manufacturing, Six Sigma, gap & root-cause analysis, practical SOP development, and KPI governance.',
        deliverables: ['VSM (Value Stream Mapping)', 'Cycle-Time & Line Balancing', 'SOP Standardization'],
      },
      {
        title: 'ISO Implementation & Readiness',
        badge: 'Compliance & QMS Governance',
        description: 'Documentation, internal audit preparation, and readiness consulting for ISO 9001, 14001, 45001, 17025, 26000, and ISO 56000.',
        deliverables: ['Zero Non-Conformance Prep', 'IMS Integration', 'Auditor Training Drills'],
      },
      {
        title: 'Final Quality Inspection & Dealer Dev',
        badge: 'OEM & Network Standards',
        description: 'Pre-dispatch quality control inspection on manufacturing floors plus dealer network development and performance lift.',
        deliverables: ['Yard & Dispatch Clearance', 'Dealer Profitability Audits', 'Go-To-Market Execution'],
      },
    ],
  },
  {
    id: 'people',
    tabLabel: '02. People Solutions',
    tagline: 'Workforce Capability & Technical Upskilling',
    overview:
      'Tools fail without skilled hands. We bridge shop-floor skill gaps by training operators, supervisors, and plant managers in modern quality disciplines and leadership rigor.',
    icon: <Users className="w-5 h-5" />,
    items: [
      {
        title: 'Technical & Shop-Floor Training',
        badge: 'Hands-on Skill Drills',
        description: 'Rigorous modular curricula covering blueprint reading, GD&T, measurement instruments, torque verification, and poka-yoke error proofing.',
        deliverables: ['Certified Inspector Bootcamps', 'Zero-Defect Operator Mindset', 'Practical SOP Drills'],
      },
      {
        title: 'Competency Mapping & Skills Matrix',
        badge: 'Human Capital Analytics',
        description: 'Objective grading of station operators to balance line assembly speeds and prevent single-point operator dependencies.',
        deliverables: ['Multi-Skill Matrix Matrix', 'Shift Capability Balancing', 'Certification Tracking'],
      },
      {
        title: 'Quality Culture & Kaizen Leadership',
        badge: 'Mindset Transformation',
        description: 'Instilling bottom-up continuous improvement where operators identify and solve defects before line stoppage occurs.',
        deliverables: ['Daily Gemba Walks', '5S Workspace Audits', 'Kaizen Idea Implementation'],
      },
      {
        title: 'Specialized Dispatch QA Manpower',
        badge: 'On-Site Deployment',
        description: 'Focus Engineering provides trained, certified quality inspectors ready to staff final gate inspections without internal hiring latency.',
        deliverables: ['Dedicated QA Crews', 'Turnkey Station Staffing', 'Shift Coverage SLAs'],
      },
    ],
  },
  {
    id: 'technology',
    tabLabel: '03. Technology Solutions',
    tagline: 'Proprietary Digital Platforms & Execution Software',
    overview:
      'We build purpose-driven software built specifically for automotive plants and dealer networks, eliminating paper and offering real-time actionable visibility.',
    icon: <Cpu className="w-5 h-5" />,
    items: [
      {
        title: 'Third Eye Digital Inspection Platform',
        badge: 'Photo-Verified QA',
        description: 'Mobile-first inspection platform capturing photo evidence, defect classification, and instant non-conformance ticket generation.',
        deliverables: ['Offline-capable Tablet App', 'Timestamped Photo Verification', 'Instant Line Stoppage Alerts'],
      },
      {
        title: 'PAS Process & Inventory Platform',
        badge: 'Enterprise Warehouse Suite',
        description: 'Digital auditing system ensuring 100% reconciliation between physical inventory and enterprise ERP systems.',
        deliverables: ['Cycle Count Automation', 'Discrepancy Root-Cause', 'Barcoding & QR Tracking'],
      },
      {
        title: 'Executive Quality & Root-Cause Dashboards',
        badge: 'Live Operations Center',
        description: 'Visual BI displays revealing plant-by-plant defect Pareto charts, first-time-through (FTT) metrics, and supplier defect ratings.',
        deliverables: ['Plant Pareto Analytics', 'Supplier Quality Scorecards', 'Warranty Cost Forecasting'],
      },
      {
        title: 'Custom Automotive Digital Applications',
        badge: 'Bespoke Software Delivery',
        description: 'Tailored web and mobile apps built to integrate with existing legacy ERPs (SAP, Oracle) and plant SCADA systems.',
        deliverables: ['Custom API Gateways', 'Dealer Portal Development', 'Cross-Platform Mobile Apps'],
      },
    ],
  },
];

interface ThreePillarsProps {
  onOpenConsultation: () => void;
}

export const ThreePillars: React.FC<ThreePillarsProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<string>('business');
  const activePillar = pillarsData.find((p) => p.id === activeTab) || pillarsData[0];

  return (
    <section id="pillars" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header with Scroll Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
          Integrated Capabilities
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Three Interconnected Pillars.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            Built for Measurable Execution.
          </span>
        </h2>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Rather than fragmented vendors for consulting, training, and software, Focus Engineering aligns business
          processes, human capability, and practical digital tools under one roof.
        </p>
      </motion.div>

      {/* Pill Tab Switcher */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs w-fit mb-10"
      >
        {pillarsData.map((p) => {
          const isActive = activeTab === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActiveTab(p.id)}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {p.icon}
              <span>{p.tabLabel}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Pillar Overview Header */}
      <motion.div
        key={`overview-${activePillar.id}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-white to-slate-50 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-cyan-700">
            {activePillar.tagline}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">{activePillar.tabLabel}</h3>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mt-2 leading-relaxed">
            {activePillar.overview}
          </p>
        </div>
        <button
          onClick={onOpenConsultation}
          className="shrink-0 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
        >
          Deploy This Pillar <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </motion.div>

      {/* 4 Cards Grid for Active Pillar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`grid-${activePillar.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {activePillar.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="text-[10px] font-mono uppercase text-cyan-700 font-bold tracking-wider mb-2">
                  {item.badge}
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-2">Key Deliverables</div>
                <ul className="space-y-1.5">
                  {item.deliverables.map((deliv, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Authentic Original Integrated Growth Extensions Banner (from Image 7) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl p-4 sm:p-5 bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-bold uppercase tracking-wider shrink-0">
            Integrated Growth Extensions
          </span>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Brand Activation, Digital Marketing, Corporate Events & Video Production are available as integrated client
            support extensions alongside core consulting engagements.
          </p>
        </div>
        <button
          onClick={onOpenConsultation}
          className="shrink-0 text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 group"
        >
          <span>Discuss Business Solutions</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};
