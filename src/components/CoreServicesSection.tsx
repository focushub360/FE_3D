import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  GraduationCap,
  Sparkles,
  Layers,
  FileCheck2,
  Code,
  TrendingUp,
  Video,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface CoreServiceItem {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  desc: string;
  bullets: string[];
}

const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'audits',
    name: 'Auditings',
    category: 'Governance & Quality',
    icon: <ClipboardCheck className="w-6 h-6 text-cyan-600" />,
    desc: 'We conduct parts, process, mystery, and infrastructure audits to ensure compliance, quality, and operational excellence.',
    bullets: ['Parts Quality Audits', 'Process Adherence Reviews', 'Mystery Shopping Evaluations', 'Infrastructure Compliance'],
  },
  {
    id: 'trainings',
    name: 'Trainings',
    category: 'Capability Building',
    icon: <GraduationCap className="w-6 h-6 text-blue-600" />,
    desc: 'Industry-focused training programs designed to upskill teams and improve performance.',
    bullets: ['Shop-Floor Technical Training', 'Service Advisor Programs', 'Leadership & SOP Alignment', 'Hands-on VR Workshops'],
  },
  {
    id: 'process',
    name: 'Process Excellence',
    category: 'Operational Rigor',
    icon: <Sparkles className="w-6 h-6 text-indigo-600" />,
    desc: 'Optimizing business processes to enhance efficiency, quality, and continuous improvement.',
    bullets: ['Lean Manufacturing Protocols', 'Cycle Time Optimization', 'Root Cause Kaizen Sprints', 'Standard Operating Procedures'],
  },
  {
    id: 'products',
    name: 'Products',
    category: 'Proprietary Platforms',
    icon: <Layers className="w-6 h-6 text-emerald-600" />,
    desc: 'Reliable and scalable products tailored to meet specific business and operational needs.',
    bullets: ['Third Eye Inspection Platform', 'PAS Inventory Reconciliation', 'Dealer Field Audit Engine', 'CMM Quality Hub'],
  },
  {
    id: 'iso',
    name: 'ISO Certifications',
    category: 'Standards & Compliance',
    icon: <FileCheck2 className="w-6 h-6 text-rose-600" />,
    desc: 'End-to-end support for ISO implementation, documentation, audits, and certification readiness.',
    bullets: ['IATF 16949:2016 Automotive', 'ISO 9001:2015 Quality', 'ISO 14001:2015 Environmental', 'ISO/IEC 17025 Metrology'],
  },
  {
    id: 'software',
    name: 'Website & Softwares Solutions',
    category: 'Digital Engineering',
    icon: <Code className="w-6 h-6 text-teal-600" />,
    desc: 'Custom websites and software applications built to drive efficiency and digital growth.',
    bullets: ['Enterprise Web Applications', 'Cloud Data Portals', '3D WebGL Showcases', 'ERP & API Integrations'],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    category: 'Brand & Growth',
    icon: <TrendingUp className="w-6 h-6 text-amber-600" />,
    desc: 'Strategic marketing solutions to boost brand visibility, engagement, and business growth.',
    bullets: ['B2B Brand Positioning', 'Automotive Distribution Growth', 'Digital Channel Funnels', 'Customer Journey Mapping'],
  },
  {
    id: 'video',
    name: 'Events & Video',
    category: 'Media Production',
    icon: <Video className="w-6 h-6 text-purple-600" />,
    desc: 'Professional event coverage and video production to enhance brand communication.',
    bullets: ['Automotive Video Presentation (CitNOW)', 'Corporate Event Coverage', 'Technical SOP Training Videos', 'Executive Brand Films'],
  },
  {
    id: 'tech',
    name: 'Technology',
    category: 'Industry 4.0',
    icon: <Cpu className="w-6 h-6 text-cyan-600" />,
    desc: 'Innovative technology solutions to support digital transformation and business scalability.',
    bullets: ['Industry 4.0 IoT Sensors', 'Predictive Asset Maintenance', 'Automated QA Machine Vision', 'Cloud Analytics Dashboards'],
  },
];

interface CoreServicesSectionProps {
  onOpenConsultation?: () => void;
}

export const CoreServicesSection: React.FC<CoreServicesSectionProps> = ({ onOpenConsultation }) => {
  const [selectedService, setSelectedService] = useState<CoreServiceItem>(CORE_SERVICES[0]);

  return (
    <section id="services" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Layers className="w-3.5 h-3.5 text-cyan-600" /> End-to-End Capabilities
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Our Core{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            Services
          </span>
        </h2>
        <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Comprehensive consulting, capability building, and digital engineering solutions built specifically for automotive OEMs and industrial enterprises.
        </p>
      </div>

      {/* 9 Core Services Modern Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {CORE_SERVICES.map((s) => {
          const isSelected = selectedService.id === s.id;
          return (
            <div
              key={s.id}
              onClick={() => setSelectedService(s)}
              className={`p-7 rounded-3xl cursor-pointer transition-all duration-300 relative group flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-2 border-cyan-500 shadow-[0_12px_40px_rgba(6,182,212,0.12)] -translate-y-1'
                  : 'bg-white border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform">
                    {s.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold">
                    {s.category}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                  {s.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                  {s.desc}
                </p>
              </div>

              {/* Sub-Bullets */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                {s.bullets.slice(0, 2).map((b) => (
                  <div key={b} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-blue-950 text-white gap-6 shadow-xl">
        <div>
          <h4 className="text-xl font-bold">Need a Custom Operational Audit or Technology Deployment?</h4>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Explore how our multidisciplinary team deploys on-site across India, UAE, and Australia.
          </p>
        </div>
        <button
          onClick={onOpenConsultation}
          className="shrink-0 px-6 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
        >
          <span>Request an Outcome Review</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
