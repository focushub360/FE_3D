import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Award, Factory, TrendingUp } from 'lucide-react';

interface MetricItemProps {
  value: string;
  targetNumber: number;
  suffix: string;
  prefix?: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  delay: number;
}

const AnimatedMetricCard: React.FC<MetricItemProps> = ({
  targetNumber,
  suffix,
  prefix = '',
  label,
  sub,
  icon,
  delay,
}) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1600;
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = targetNumber / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-cyan-700 group-hover:scale-105 transition-transform">
          {icon}
        </span>
        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
          Audited Metric
        </span>
      </div>
      <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-1 tracking-tight">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-sm font-bold text-slate-800 mb-0.5">{label}</div>
      <div className="text-xs text-slate-500 font-medium">{sub}</div>
    </motion.div>
  );
};

export const MetricsAndClients: React.FC = () => {
  const clients = [
    { name: 'BMW', tag: 'Automotive OEM' },
    { name: 'CitNOW', tag: 'Digital Video Partner' },
    { name: 'MARUTI SUZUKI', tag: 'OEM Ecosystem' },
    { name: 'MG MOTOR', tag: 'Passenger Vehicles' },
    { name: 'TVS MOTOR', tag: '2-Wheeler Leader' },
    { name: 'OTIS', tag: 'Elevator & Heavy Eng.' },
    { name: 'HONDA', tag: 'Associated Projects' },
  ];

  return (
    <section id="metrics" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* 4 Big Metrics Grid with Scroll-Triggered Animated Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        <AnimatedMetricCard
          targetNumber={16}
          suffix="+ Years"
          value="16+ Years"
          label="Global Industry Experience"
          sub="Automotive & Heavy Engineering"
          icon={<Award className="w-5 h-5 text-cyan-600" />}
          delay={0.1}
        />
        <AnimatedMetricCard
          targetNumber={40}
          suffix="+ Countries"
          value="40+ Countries"
          label="International Field Reach"
          sub="UAE · India · Australia & beyond"
          icon={<Globe className="w-5 h-5 text-blue-600" />}
          delay={0.2}
        />
        <AnimatedMetricCard
          targetNumber={84}
          prefix="47% → "
          suffix="%"
          value="47% → 84%"
          label="Dispatch QA Lift"
          sub="Hosur Plant Verified Proof"
          icon={<TrendingUp className="w-5 h-5 text-emerald-600" />}
          delay={0.3}
        />
        <AnimatedMetricCard
          targetNumber={3}
          suffix=" Pillars"
          value="3 Pillars"
          label="Integrated Capabilities"
          sub="Business · People · Technology"
          icon={<Factory className="w-5 h-5 text-indigo-600" />}
          delay={0.4}
        />
      </div>

      {/* OEM Client Ecosystem Marquee with Staggered Scroll Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-xs"
      >
        <div className="text-center mb-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            PROJECT & ECOSYSTEM EXPERIENCE ACROSS GLOBAL BRANDS
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
          {clients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center group cursor-default transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="text-base sm:text-lg font-black tracking-wider text-slate-700 group-hover:text-blue-600 transition-colors">
                {c.name}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                {c.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
