import React from 'react';
import { ShieldCheck, Gem, Lock, Sparkles, Building2, RefreshCw } from 'lucide-react';

export const ValuePillars: React.FC = () => {
  const pillars = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      tag: 'Lithuanian and EU regulatory & DLT ACT',
      title: 'Lithuanian Legal Title Protection',
      desc: 'Token holders own direct, bankruptcy-remote legal title under Lithuanian Code of Obligations Art. 973d with segregated custodial status.'
    },
    {
      icon: <Lock className="w-6 h-6" />,
      tag: 'VILNIUS',
      title: 'secure custody facility Vault Custody',
      desc: 'Physical gems secured in UAB GemVault Capital and UAB GemVault Capital duty-free depositories with biometric multi-sig clearance and 100% Lloyd\'s insurance.'
    },
    {
      icon: <Gem className="w-6 h-6" />,
      tag: 'SSEF • GÜBELIN • GIA',
      title: 'Master Lab Certification',
      desc: 'Every stone authenticated with Raman spectroscopy, origin chemical profiling, and invisible sub-surface laser micro-inscription.'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      tag: 'PRE-LAUNCH BENEFIT',
      title: '20% Arbitrage Discount',
      desc: 'Early waitlist participants acquire tokenized physical stones at a guaranteed 20% discount below independent retail appraised valuations.'
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      tag: 'CHAINLINK ORACLES',
      title: 'Real-Time Merkle Proofs',
      desc: 'Automated cryptographic proof of reserves verify physical vault balances on-chain every block, preventing fractionalization.'
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      tag: 'ARMORED DELIVERY',
      title: '100% Physical Redemption',
      desc: 'Burn digital tokens at any time to trigger insured armored delivery to your designated doorstep or private bank worldwide.'
    }
  ];

  return (
    <section className="py-20 bg-[#07080B] border-b border-[#D4AF37]/20 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/8 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D77F] text-xs font-serif font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E6B042]" />
            INSTITUTIONAL TRUST ARCHITECTURE
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Six Pillars of Lithuanian Asset Tokenization
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Eliminating historical friction in the $80B gemstone industry with institutional security, regulatory clarity, and 24/7 global liquidity.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                  {pillar.icon}
                </div>
                <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                  {pillar.tag}
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
