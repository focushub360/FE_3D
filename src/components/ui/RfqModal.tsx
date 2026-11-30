import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Building, Mail, User, FileUp, Sparkles } from 'lucide-react';
import { PRODUCTION_TIERS, RFQ_MATERIALS } from '../../data/specsData';
import { RfqFormData } from '../../types';

interface RfqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RfqModal: React.FC<RfqModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<RfqFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    volumeTier: 'pilot',
    material: RFQ_MATERIALS[0],
    leadTimeWeeks: 4,
    projectBrief: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4 text-emerald-600">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Request for Quote Received</h3>
            <p className="text-sm text-slate-600 max-w-md mb-6 font-medium">
              Thank you, {formData.fullName}. A senior Focus Engineering application engineer will review your CAD
              specifications and provide a DFM (Design for Manufacturability) quotation within 24 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> B2B Engineering Quotation
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-1">Request for Quote (RFQ)</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 font-medium">
              Direct CAD submission and production scheduling for automotive OEMs and tier suppliers.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@oem-auto.com"
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Company / Plant</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Automotive OEM / Tier-1 Supplier"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                />
              </div>

              {/* Volume Tier Radio Cards */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Production Volume Tier</label>
                <div className="grid grid-cols-3 gap-2">
                  {PRODUCTION_TIERS.map((tier) => (
                    <button
                      type="button"
                      key={tier.id}
                      onClick={() => setFormData({ ...formData, volumeTier: tier.id })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        formData.volumeTier === tier.id
                          ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="text-[11px] font-bold">{tier.label}</div>
                      <div className="text-[10px] opacity-75 mt-0.5">{tier.qty}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Material Spec</label>
                <select
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                >
                  {RFQ_MATERIALS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Project Scope & Tolerances</label>
                <textarea
                  rows={3}
                  placeholder="Outline component geometry, CMM inspection criteria, and delivery deadlines..."
                  value={formData.projectBrief}
                  onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20 hover:scale-[1.01] transition-all mt-4"
              >
                <span>Submit RFQ & CAD Review</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

// Inline Section 4: B2B RFQ On-Page Container
export const RfqSection: React.FC<{ onOpenRfq: () => void }> = ({ onOpenRfq }) => {
  return (
    <section id="rfq" className="relative min-h-screen py-24 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col justify-center pointer-events-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Empty space where assembly docks at x: -1.8 */}
        <div className="lg:col-span-6 pointer-events-none" />

        {/* Right Side: The B2B RFQ Card Entering */}
        <div className="lg:col-span-6 flex flex-col pointer-events-auto">
          <div className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-slate-200/90 shadow-[0_25px_60px_rgba(15,23,42,0.1)] backdrop-blur-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" /> Phase 4: Production Sourcing
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
              Request an Automotive{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Production Quote.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-medium">
              Submit your engineering files for rapid DFM evaluation. We provide turnkey tooling, CMM inspection
              certification, and scalable OEM manufacturing across our facilities in India and the UAE.
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">Prototype to OEM Scaling</div>
                  <div className="text-[11px] text-slate-500 font-medium">Fast-track pilot runs from 1 to 5,000+ units</div>
                </div>
                <span className="text-xs font-extrabold text-blue-600 font-mono">IATF 16949</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">Guaranteed Tolerances</div>
                  <div className="text-[11px] text-slate-500 font-medium">Full CMM laser report with every batch</div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 font-mono">±0.005 mm</span>
              </div>
            </div>

            <button
              onClick={onOpenRfq}
              className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-slate-900/15 hover:scale-[1.01] transition-all"
            >
              <span>Launch Full RFQ Configurator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
