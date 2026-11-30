import React from 'react';
import { ArrowRight, MapPin, Phone, Mail, Globe, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  return (
    <footer className="border-t border-slate-200 bg-[#070e20] text-slate-300 text-xs pt-16 pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Direct Executive Desk & WhatsApp/LinkedIn Bar (From Image 1) */}
        <div className="rounded-2xl p-6 sm:p-8 bg-white/[0.04] border border-white/10 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-2 sm:p-2.5 rounded-2xl bg-white shadow-lg shadow-white/5 shrink-0 flex items-center justify-center">
              <img
                src="/focus-logo.png"
                alt="Focus Engineering"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs text-slate-300 mt-0.5 max-w-md">
                Multidisciplinary business transformation, auditing, capability building, and technology partner
                serving automotive OEMs, suppliers, and global enterprises.
              </p>
            </div>
          </div>

          {/* Executive Direct Contacts & Socials */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <div className="text-left sm:text-right">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Direct Executive Desk
              </div>
              <a
                href="mailto:info@focusengineering.in"
                className="text-xs font-bold text-cyan-300 hover:text-white transition-colors block mt-0.5"
              >
                info@focusengineering.in
              </a>
              <div className="text-[11px] text-slate-400 mt-0.5">
                UAE: +971 50 528 6755 · India: +91 9686679955
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://wa.me/971505286755"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2m1.4 9.74V9.89H5.06v8.61h2.8z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Physical Office Addresses Grid (From Image 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-white/10">
          {/* UAE Office */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Corporate Office — Middle East (UAE)
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              48 Burj Gate, 1609 — Sofitel Building,
              <br />
              Dubai Downtown, Dubai
            </p>
            <div className="text-[11px] font-mono text-slate-400 mt-3 flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-slate-500" /> +971 50 528 6755
            </div>
          </div>

          {/* India Regional Office */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Regional Office — India
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              149, Thangam Nagar,
              <br />
              Gudiyattam, Tamil Nadu, India
            </p>
            <div className="text-[11px] font-mono text-slate-400 mt-3 flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-slate-500" /> +91 9686679955
            </div>
          </div>

          {/* Australia Office */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Regional Office — Australia
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              12 Tussock St, Aintree VIC 3336,
              <br />
              Victoria, Australia
            </p>
            <div className="text-[11px] text-slate-400 mt-3 font-semibold text-emerald-400">
              ● Active Field Engagement
            </div>
          </div>

          {/* Training Centre */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Corporate Training Centre
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Old No. 13, New No. 40, Murugan Temple Stop,
              <br />
              Athanavoor Main Road, Yelagiri Hills - 635853
            </p>
            <div className="text-[11px] text-slate-400 mt-3 font-semibold text-cyan-400">
              ● Focus Learning Academy
            </div>
          </div>
        </div>

        {/* Focus Group Sister Sites Bar (From Image 1) */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-3">
              Focus Group Websites:
            </span>
            <div className="inline-flex flex-wrap gap-4 font-mono text-slate-400">
              <span className="hover:text-cyan-400 cursor-pointer transition-colors">focusengineering.in</span>
              <span>·</span>
              <span className="hover:text-cyan-400 cursor-pointer transition-colors">focustechnologies.ae</span>
              <span>·</span>
              <span className="hover:text-cyan-400 cursor-pointer transition-colors">focusonskill.com</span>
              <span>·</span>
              <span className="hover:text-cyan-400 cursor-pointer transition-colors">focusfc.com.au</span>
            </div>
          </div>

          <div className="text-slate-500 text-[11px]">
            © {new Date().getFullYear()} Focus Engineering. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
