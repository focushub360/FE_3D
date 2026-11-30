import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, ShieldCheck, Sparkles, Cpu } from 'lucide-react';

interface NavbarProps {
  onOpenRfq: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRfq }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-5 transition-all duration-300">
      <nav
        className={`w-full max-w-6xl rounded-full transition-all duration-300 px-5 sm:px-6 py-3 flex items-center justify-between border ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.08)]'
            : 'bg-white/75 backdrop-blur-md border-slate-200/60 shadow-xs'
        }`}
      >
        {/* Brand Logo - Primary Focus Engineering Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src="/focus-logo.png"
            alt="Focus Engineering"
            className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold text-slate-600">
          <a
            href="#hero"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Overview
          </a>
          <a
            href="#capabilities"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            3D Powertrain
          </a>
          <a
            href="#lifecycle-studio"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors text-cyan-700 font-bold"
          >
            Car Lifecycle 3D
          </a>
          <a
            href="#about"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            About Us
          </a>
          <a
            href="#services"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Services
          </a>
          <a
            href="#impact"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Our Impact
          </a>
          <a
            href="#clients"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Clients & Partners
          </a>
          <a
            href="#reach"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            Global Reach
          </a>
          <a
            href="#rfq"
            className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            RFQ
          </a>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenRfq}
            className="group relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-md shadow-slate-900/10 hover:shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Talk to Experts</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xl backdrop-blur-2xl flex flex-col gap-3 md:hidden">
          <a
            href="#hero"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Overview
          </a>
          <a
            href="#capabilities"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Exploded View
          </a>
          <a
            href="#quality"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Quality & CMM
          </a>
          <a
            href="#rfq"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            B2B RFQ
          </a>
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRfq();
              }}
              className="w-full py-2.5 text-center text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl"
            >
              Start RFQ Submission
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
