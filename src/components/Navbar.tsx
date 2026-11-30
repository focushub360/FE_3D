import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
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
            ? 'bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.08)]'
            : 'bg-white/80 backdrop-blur-md border-slate-200/60 shadow-sm'
        }`}
      >
        {/* Brand Logo - Primary Focus Engineering Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/focus-logo.png"
            alt="Focus Engineering"
            className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs xl:text-sm font-semibold text-slate-600">
          <a href="#pipeline" className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors">
            Transformation Engine
          </a>
          <a href="#platforms" className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors">
            Third Eye Platform
          </a>
          <a href="#pillars" className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors">
            3 Pillars
          </a>
          <a href="#reach" className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors">
            Global Reach
          </a>
          <a href="#compliance" className="px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-slate-100 transition-colors">
            Trust & Rigor
          </a>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenConsultation}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-md shadow-slate-900/10 hover:shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>Book Consultation</span>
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
        <div className="absolute top-20 left-4 right-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xl backdrop-blur-2xl flex flex-col gap-3 lg:hidden">
          <a
            href="#pipeline"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Transformation Engine
          </a>
          <a
            href="#platforms"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Third Eye Platform
          </a>
          <a
            href="#pillars"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            3 Interconnected Pillars
          </a>
          <a
            href="#reach"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Global Footprint (40+ Countries)
          </a>
          <a
            href="#compliance"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-cyan-600 rounded-lg hover:bg-slate-50"
          >
            Trust & Compliance
          </a>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 text-center text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl"
            >
              Book an Outcome Review
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
