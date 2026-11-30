import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote:
        '“DJ is a true Automotive Expert, with solid commercial acumen, his focus is on Service Excellence and his products deliver just that. DJ is not another supplier; his focus is on added value and relationships — a rare quality in the supply chain.”',
      name: 'Steve Faulkner',
      title: 'CEO Automotive Solutions MENA · CEO at Peeled UK & Ireland',
      initials: 'SF',
      color: 'bg-blue-600',
    },
    {
      quote:
        '“Mr. Dhananjayan is a humble and inspiring leader, known for his dedication, smart thinking, and ability to mentor others... he continues to be an asset wherever he serves.”',
      name: 'Murli Iyer',
      title: 'President & CEO, Global Advisory Group LLC',
      initials: 'MI',
      color: 'bg-indigo-600',
    },
    {
      quote:
        '“Dhananjayan has an eye for detail, is a meticulous planner, and was a great trainer also... The commitment level he shows to the task at hand is well appreciated by his colleagues all the time.”',
      name: 'Mukesh Sharma',
      title: 'Assistant Manager, Mahindra & Mahindra',
      initials: 'MS',
      color: 'bg-cyan-600',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> Executive Endorsements
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Trusted by{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
            automotive & advisory leaders.
          </span>
        </h2>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Direct executive endorsements from automotive OEMs, Tier-1 suppliers, and global consulting partners.
        </p>
      </motion.div>

      {/* 3 Testimonials Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.12 }}
            className="p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-[0_10px_35px_rgba(15,23,42,0.04)] flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
          >
            <div>
              <Quote className="w-8 h-8 text-cyan-500/30 mb-4 group-hover:text-cyan-500/60 transition-colors" />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium mb-6">
                {t.quote}
              </p>
            </div>

            <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
              <div
                className={`w-10 h-10 rounded-full ${t.color} text-white font-black text-xs flex items-center justify-center shrink-0 shadow-sm`}
              >
                {t.initials}
              </div>
              <div>
                <div className="font-extrabold text-slate-900 text-xs sm:text-sm">{t.name}</div>
                <div className="text-[11px] text-slate-500 leading-tight mt-0.5">{t.title}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
