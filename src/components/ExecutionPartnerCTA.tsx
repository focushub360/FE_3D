import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react';

interface ExecutionPartnerCTAProps {
  onOpenConsultation: () => void;
}

export const ExecutionPartnerCTA: React.FC<ExecutionPartnerCTAProps> = ({ onOpenConsultation }) => {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-[#07132e] via-[#091b42] to-[#040e24] border border-cyan-500/30 text-white relative overflow-hidden shadow-2xl shadow-blue-950/40 flex flex-col lg:flex-row items-center justify-between gap-8"
      >
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/30 text-cyan-300 text-[11px] font-bold tracking-widest uppercase mb-4">
            People · Processes · Technology · Performance
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Let’s Build the Future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
              Your Business
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            If you are looking for a consulting and engineering partner that delivers real outcomes, not just presentations, we would be happy to connect.
          </p>
        </div>

        <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Talk to Our Experts</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
