import React, { useState } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Calculator, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Scale, 
  Coins, 
  BarChart3,
  Calendar,
  Lock
} from 'lucide-react';
import { CallToAction } from '../components/CallToAction';
import { DiscountMethodologyView } from '../components/DiscountMethodologyView';

interface InvestorsPageProps {
  subRoute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
}

export const InvestorsPage: React.FC<InvestorsPageProps> = ({
  subRoute = 'overview',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    subRoute === 'discount-methodology' ? 'discount' :
    subRoute === 'roadmap' ? 'roadmap' : 'overview'
  );

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100">
      
      {/* Standardized Hero Section */}
      <section className="relative pt-12 pb-16 border-b border-[#D4AF37]/20 bg-gradient-to-b from-[#0F121A] via-[#090A10] to-[#07080B] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[320px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/12 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-1.5 justify-center mb-4">
            <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Home
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <button onClick={() => onNavigate('/participation/program')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Participation
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <span className="text-[#F3E0A3]">
              {activeTab === 'overview' ? 'Investor Overview' :
               activeTab === 'discount' ? '20% Discount Methodology' : 'Tokenomics'}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Strategic Investment & Pre-Launch Advantage
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Gain immediate 25% Day-1 equity buffer with a guaranteed 20% discount on physical Lithuanian-vaulted gemstone reserves.
          </p>

          {/* Sub-Nav Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
            {[
              { id: 'overview', label: 'Investor Thesis' },
              { id: 'discount', label: '20% Discount Mechanics' },
              { id: 'roadmap', label: 'Tokenomics & Roadmap' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 sm:px-5 rounded-xl font-serif font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#F5D77F] via-[#E6B042] to-[#C59B27] text-black shadow-[0_0_20px_rgba(212,175,55,0.35)]'
                    : 'bg-[#0E1119] hover:bg-slate-800/80 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            
            {/* Top 2-Column */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F2C94C] text-xs font-semibold tracking-widest uppercase mb-1">
                  <BarChart3 className="w-3.5 h-3.5 text-[#E6B042]" />
                  MACRO ASSET THESIS
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  High-Grade Colored Gemstones vs Traditional RWA
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Historical auction records demonstrate that museum-grade unheated Burmese Rubies and Colombian Muzo Emeralds have delivered a compound annual growth rate (CAGR) of 12% to 16% over the last three decades, with virtually zero correlation to public equity market drawdowns.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Unlike real estate which bears high maintenance costs, or gold which suffers from high bulk transport friction, precious gemstones pack millions of dollars of concentrated value into pocketsize physical mass protected inside Lithuanian secure custodys.
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={onOpenCalculator}
                    className="px-6 py-3 rounded-xl font-serif font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#F5D77F] via-[#E6B042] to-[#C59B27] text-black shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_30px_rgba(212,175,55,0.55)] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Launch 20% Arbitrage Calculator</span>
                  </button>
                  <button
                    onClick={onOpenWaitlist}
                    className="px-6 py-3 rounded-xl font-serif font-bold text-xs uppercase tracking-wider bg-[#0E1119] hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Reserve Allocation Tranche</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Metric Card */}
              <div className="p-6 rounded-2xl bg-[#0E1119] border border-[#D4AF37]/35 space-y-4 font-mono text-xs">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400">HISTORICAL 30-YR CAGR:</span>
                  <span className="text-emerald-400 font-bold text-sm">+14.2% / Year</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400">EQUITY MARKET CORRELATION:</span>
                  <span className="text-slate-200 font-bold">0.08 (Non-correlated)</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400">INITIAL TRANCHE DISCOUNT:</span>
                  <span className="text-amber-300 font-bold">20.0% Guaranteed</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">DAY-1 EQUITY BUFFER:</span>
                  <span className="text-emerald-400 font-bold">+25.0% Net</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: 20% DISCOUNT METHODOLOGY */}
        {activeTab === 'discount' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <DiscountMethodologyView
              onOpenWaitlist={onOpenWaitlist}
              onOpenCalculator={onOpenCalculator}
              onNavigate={onNavigate}
            />
          </div>
        )}

        {/* TAB 3: ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { phase: 'PHASE 1', q: 'Q1 2025', title: 'Lithuanian Regulatory Filing', desc: 'Completion of Lithuanian and European Union digital-asset requirements compliance opinion, UAB GemVault Capital GemVault Capital Vilnius secure custody facility deposit, and Chainlink PoR deployment.' },
                { phase: 'PHASE 2', q: 'Q2 2025', title: 'Seed Waitlist Allocation', desc: '$48.9M initial gemstone tranche opening at 20% discount to accredited Lithuanian and international waitlist participants.' },
                { phase: 'PHASE 3', q: 'Q3 2025', title: 'Secondary DEX & Lending', desc: 'Launch of Lithuanian-regulated secondary trading venue and DeFi Lombard collateral lending integrations.' },
                { phase: 'PHASE 4', q: 'Q4 2025', title: 'Global secure custody facility Expansion', desc: 'Onboarding GemVault Capital Vilnius, Singapore, and Dubai secure custody facility facilities into unified multi-custody Merkle tree.' }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">{item.phase}</span>
                    <span className="text-slate-400">{item.q}</span>
                  </div>
                  <h4 className="font-serif font-bold text-base text-slate-100">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </section>

      {/* Standard Call to Action */}
      <CallToAction
        onOpenWaitlist={onOpenWaitlist}
        onOpenCalculator={onOpenCalculator}
      />

    </div>
  );
};
