import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface TrustComplianceProps {
  onOpenConsultation: () => void;
}

export const TrustCompliance: React.FC<TrustComplianceProps> = ({ onOpenConsultation }) => {
  const certifications = [
    {
      code: 'ISO 9001:2015',
      name: 'Quality Management System',
      description: 'End-to-end quality governance, internal audits, corrective actions & continuous shop-floor improvement.',
      status: 'Fully Accredited Advisory',
    },
    {
      code: 'ISO 14001:2015',
      name: 'Environmental Management',
      description: 'Zero-waste industrial guidelines, environmental impact mitigation, and hazardous material compliance.',
      status: 'Field Validated',
    },
    {
      code: 'ISO 45001:2018',
      name: 'Occupational Health & Safety',
      description: 'Zero-accident safety framework, ergonomic shop-floor work setups, and emergency hazard protocols.',
      status: 'Certified Compliance',
    },
    {
      code: 'ISO 56000',
      name: 'Innovation Management System',
      description: 'Structured framework for deploying proprietary technologies and scalable business process innovation.',
      status: 'Category Leader',
    },
    {
      code: 'ISO/IEC 17025',
      name: 'Testing & Calibration Labs',
      description: 'Instrument gauge precision, calibration tracking, and automotive test lab competence standards.',
      status: 'Audit Ready',
    },
    {
      code: 'ISO 26000',
      name: 'Social Responsibility & ESG',
      description: 'Ethical labor governance, supply chain transparency, and sustainable enterprise operations.',
      status: 'Governance Aligned',
    },
  ];

  return (
    <section id="compliance" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header with Scroll Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-4 h-4 text-cyan-600" /> Operational Rigor & Global Compliance
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Trust & Compliance,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            Engineered In.
          </span>
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Built for India, UAE & global automotive manufacturing environments. Certified for how our methodologies
          are audited, trained, and executed on the physical manufacturing floor.
        </p>
      </motion.div>

      {/* Signature Rezo.ai Split Feature Card with Scroll Spring Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl bg-white border border-slate-200 shadow-[0_15px_40px_rgba(15,23,42,0.06)] overflow-hidden mb-8 grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Side: Featured Certification */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
                Featured Standard
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                Rigorous OEM Benchmark
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
                ISO
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                ISO 9001 & ISO 56000: Operational & Innovation Rigor
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Certifies how manufacturing processes, defect inspections, and continuous operator improvements are
              monitored and corrected. It covers human oversight, supplier audits, line QA verification, and rapid
              escalation workflows that modern automotive OEM compliance teams demand.
            </p>
          </div>

          <div>
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all"
            >
              <span>Explore Trust & Compliance Pathway</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Deep Navy Focal Box with Concentric Radial Seal (Rezo-style graphic focal point) */}
        <div className="lg:col-span-5 bg-[#051128] p-8 sm:p-12 flex items-center justify-center relative overflow-hidden">
          <div className="relative group w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Outer animated rotating rings on scroll */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-cyan-500/20"
            />
            <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/30" />
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#030919] via-[#07173b] to-[#0c245c] shadow-[0_0_60px_rgba(6,182,212,0.25)] flex flex-col items-center justify-center p-6 text-center border border-cyan-400/40"
            >
              <ShieldCheck className="w-10 h-10 text-cyan-400 mb-2" />
              <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                VERIFIED STANDARD
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white tracking-wider my-0.5">
                ISO 9001
              </div>
              <div className="text-xs font-bold text-cyan-300">
                & ISO 56000
              </div>
              <div className="text-[10px] text-slate-300 mt-2 max-w-[170px] leading-tight">
                Quality & Innovation Management Governance
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* 6 Certifications Clean White Cards Grid with Staggered Scroll Reveal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.code}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-blue-600 font-mono">{cert.code}</span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                {cert.status}
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1.5">{cert.name}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
