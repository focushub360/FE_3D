import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, CheckCircle, Factory, ShieldCheck, MapPin } from 'lucide-react';

interface ImpactGaugeProps {
  percentage: number;
  label: string;
  color: string;
  strokeColor: string;
}

const RadialGauge: React.FC<ImpactGaugeProps> = ({ percentage, label, color, strokeColor }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all text-center">
      <div className="relative w-32 h-32 flex items-center justify-center mb-4">
        {/* SVG Circle Gauge */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r={radius}
            className="text-slate-100"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            className={`transition-all duration-1000 ease-out ${strokeColor}`}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-slate-900 tracking-tight">{percentage}%</span>
        </div>
      </div>
      <div className="text-sm font-bold text-slate-800 leading-snug">{label}</div>
    </div>
  );
};

export const OurImpactSection: React.FC = () => {
  const impactStats = [
    {
      percentage: 85,
      label: '100+ Engagements Delivered',
      color: 'bg-pink-500',
      strokeColor: 'text-pink-500',
    },
    {
      percentage: 93,
      label: 'Multi-country Client Presence',
      color: 'bg-amber-500',
      strokeColor: 'text-amber-500',
    },
    {
      percentage: 92,
      label: '15+ Years of Industry Experience',
      color: 'bg-purple-600',
      strokeColor: 'text-purple-600',
    },
    {
      percentage: 92,
      label: 'Cross-functional Expert Team',
      color: 'bg-cyan-500',
      strokeColor: 'text-cyan-500',
    },
  ];

  return (
    <section id="impact" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <TrendingUp className="w-3.5 h-3.5 text-cyan-600" /> Audited Outcomes
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600">
            Impact
          </span>
        </h2>
        <p className="mt-4 text-base text-slate-600 leading-relaxed font-medium">
          Quantifiable performance metrics verified across manufacturing plant floors, dealer franchise networks, and enterprise engagements.
        </p>
      </div>

      {/* 4 Circular Radial Gauges from Image 6 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {impactStats.map((item) => (
          <RadialGauge
            key={item.label}
            percentage={item.percentage}
            label={item.label}
            color={item.color}
            strokeColor={item.strokeColor}
          />
        ))}
      </div>

      {/* Verified Hosur Field Case Proof (Image from previous turn) */}
      <div className="rounded-3xl p-8 sm:p-12 bg-white border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified Field Case Proof
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            Dispatch-Stage Quality Inspection Performance Improved from{' '}
            <span className="text-cyan-700">47% to 84%</span>
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            At a manufacturing operation in Hosur, Focus Engineering deployed trained final quality inspection specialists
            at the pre-dispatch stage to evaluate outgoing components against defined quality criteria, strengthen
            documentation, and improve defect detection discipline.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
              <MapPin className="w-3.5 h-3.5 text-cyan-600" /> Location: Hosur Manufacturing Operation
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
              <Factory className="w-3.5 h-3.5 text-cyan-600" /> Scope: Trained Final Quality Inspection Deployment
            </span>
          </div>
        </div>

        {/* Before / After Comparison Card */}
        <div className="lg:col-span-5 p-7 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white shadow-xl">
          <div className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase font-bold mb-4">
            Measured Inspection Lift
          </div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl sm:text-5xl font-black text-white">47%</span>
            <span className="text-2xl font-bold text-cyan-400">→</span>
            <span className="text-4xl sm:text-5xl font-black text-cyan-400">84%</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                <span>Baseline Inspection Performance</span>
                <span className="font-bold">47%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-slate-500 rounded-full w-[47%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-cyan-300 mb-1">
                <span>Post-Focus Deployment</span>
                <span className="font-bold text-cyan-400">84%</span>
              </div>
              <div className="h-2.5 bg-white/10 rounded-full overflow-hidden p-[1px]">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full w-[84%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
