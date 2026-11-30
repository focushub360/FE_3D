import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Building2, ShieldCheck } from 'lucide-react';

export const PartnersAndClients: React.FC = () => {
  const partners = [
    {
      name: 'CitNOW',
      category: 'Automotive Video Presentation Platform',
      desc: 'Global video presentation and transparent customer communication software powering automotive dealerships.',
      accent: 'from-amber-500 to-yellow-400',
    },
    {
      name: 'TEROTAM',
      category: 'Enterprise Asset Management',
      desc: 'Cloud-based asset tracking, preventive maintenance scheduling, and operational equipment monitoring.',
      accent: 'from-orange-600 to-amber-500',
    },
  ];

  const clients = [
    {
      name: 'AGMC (BMW & MINI)',
      region: 'UAE & Middle East',
      desc: 'Exclusive importer of BMW Group vehicles in Dubai, Sharjah, and Northern Emirates.',
      badge: 'Automotive OEM / Dealer',
    },
    {
      name: 'Gargash Group',
      region: 'UAE & MENA',
      desc: 'Leading automotive distributor managing Mercedes-Benz and Alfa Romeo luxury networks.',
      badge: 'Luxury Automotive Group',
    },
    {
      name: 'S.S. Lootah Group',
      region: 'Dubai, UAE',
      desc: 'Premier diversified industrial conglomerate spanning construction, logistics, and engineering fleets.',
      badge: 'Diversified Conglomerate',
    },
    {
      name: 'Abu Dhabi Government',
      region: 'Abu Dhabi, UAE',
      desc: 'Municipal transport, government fleet standards, and regional infrastructure process evaluations.',
      badge: 'Public Sector & Fleet Audits',
    },
  ];

  return (
    <section id="clients" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200/80">
      {/* 1. OUR PARTNERS (Image 7) */}
      <div className="mb-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Handshake className="w-3.5 h-3.5 text-cyan-600" /> Strategic Alliances
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Partners
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Collaborating with world-class technology and platform innovators to deliver measurable field outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {partners.map((p) => (
            <div
              key={p.name}
              className="p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight group-hover:text-cyan-700 transition-colors">
                    {p.name}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    Technology Partner
                  </span>
                </div>
                <div className="text-xs font-bold text-cyan-700 mb-2 uppercase tracking-wider">
                  {p.category}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. OUR CLIENTS (Image 8) */}
      <div>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Building2 className="w-3.5 h-3.5 text-cyan-600" /> Enterprise Credibility
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Clients
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Trusted by premier automotive dealerships, multinational OEMs, and state infrastructure bodies across 40+ countries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((c) => (
            <div
              key={c.name}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-cyan-400 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                  {c.region}
                </span>
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1 group-hover:text-cyan-700 transition-colors">
                {c.name}
              </h3>
              <div className="text-[11px] font-bold text-cyan-600 mb-2">{c.badge}</div>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
