import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Calculator, Lock, Gem } from 'lucide-react';

interface CallToActionProps {
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({
  onOpenWaitlist,
  onOpenCalculator
}) => {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-b from-[#07080B] via-[#10131E] to-[#08090E] border-t border-[#D4AF37]/25">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[350px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-b from-[#141824] via-[#0E1017] to-[#0A0C12] border border-[#D4AF37]/45 shadow-[0_0_60px_rgba(212,175,55,0.15)] text-center max-w-4xl mx-auto space-y-8">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D77F] text-xs font-serif font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#E6B042]" />
            LIMITED PRE-LAUNCH ALLOCATION TRANCHE
          </div>

          {/* Heading */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Secure Investment-Grade Gemstones with <span className="gold-gradient-text">20% Guaranteed Pre-Launch Discount</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Join ultra-high-net-worth individuals, Lithuanian family offices, and institutional asset managers acquiring tokenized physical reserves under Lithuanian digital-asset legislation.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenWaitlist}
              className="enterprise-btn"
            >
              <span>Join the Waitlist (20% Off)</span>
              <span className="arrow">→</span>
            </button>

            <button
              onClick={onOpenCalculator}
              className="px-6 py-3.5 rounded-[7px] bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-sans font-bold text-[15px] flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-[#E6B042]" />
              <span>Calculate Arbitrage Returns</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Lithuanian digital-asset Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#E6B042]" />
              <span>Segregated secure custody facility Custody</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gem className="w-4 h-4 text-amber-400" />
              <span>SSEF & Gübelin Authenticated</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
