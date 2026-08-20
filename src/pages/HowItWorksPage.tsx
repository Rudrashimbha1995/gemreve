import React, { useState } from 'react';
import { 
  FileCheck2, 
  Building2, 
  Lock, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Gem, 
  Scale, 
  Truck, 
  Sparkles,
  QrCode,
  Cpu
} from 'lucide-react';
import { CallToAction } from '../components/CallToAction';

interface HowItWorksPageProps {
  subRoute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  subRoute = 'overview',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    subRoute === 'verification' ? 'verification' :
    subRoute === 'custody' ? 'custody' :
    subRoute === 'redemption' ? 'redemption' : 'overview'
  );

  const fullProcessSteps = [
    {
      num: '01',
      title: 'Ethical Mineral Sourcing & Selection',
      tag: 'ORIGIN DUE DILIGENCE',
      desc: 'Master gemologists hand-select unheated, museum-grade stones directly from vetted artisanal and corporate concessions in Mogok (Burma), Muzo (Colombia), and Ceylon (Sri Lanka).'
    },
    {
      num: '02',
      title: 'Independent Lithuanian Lab Certification',
      tag: 'SSEF • GÜBELIN • GIA',
      desc: 'Stones undergo exhaustive Raman spectroscopy, UV-Vis-NIR spectrometry, laser ablation ICP-MS trace element fingerprinting, and microscopic laser inscription in Basel or Lucerne.'
    },
    {
      num: '03',
      title: 'Fortified Lithuanian secure custody Depository',
      tag: 'VILNIUS SECURE CUSTODY',
      desc: 'Physical gems are locked inside customs-exempt, dual-custody safe deposit boxes under UAB GemVault Capital and UAB GemVault Capital with 100% Lloyd\'s replacement value insurance.'
    },
    {
      num: '04',
      title: 'Legal Title Inscription under Lithuanian and European Union digital-asset requirements',
      tag: 'LITHUANIAN COMPANY LAW',
      desc: 'Lithuanian legal counsels register uncertificated ledger-based title rights (Registerwertrechte), ensuring non-fungible tokens represent statutory in-rem ownership segregated from issuer bankruptcy.'
    },
    {
      num: '05',
      title: 'ERC-3643 Smart Contract Minting',
      tag: 'PERMISSIONED TOKEN STANDARD',
      desc: 'Digital asset passports are deployed on-chain with embedded ONCHAINID rules, enabling regulatory-compliant secondary market transfers among verified investors.'
    },
    {
      num: '06',
      title: 'Real-Time Chainlink Proof of Reserves',
      tag: 'ORACLE VERIFICATION',
      desc: 'Chainlink decentralized oracle nodes connect with secure custody facility depository inventory APIs to publish SHA-256 Merkle root state proofs continuously on Ethereum.'
    },
    {
      num: '07',
      title: '24/7 Global Trading or 100% Physical Delivery',
      tag: 'T+0 LIQUIDITY & HANDOVER',
      desc: 'Token holders can trade secondary tranches with zero broker markups, borrow against collateral in institutional DeFi, or burn the token for insured armored delivery to any global destination.'
    }
  ];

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
            <button onClick={() => onNavigate('/platform/how-it-works')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Platform
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <span className="text-[#F3E0A3]">
              {activeTab === 'overview' ? 'How It Works' :
               activeTab === 'verification' ? 'Laboratory Verification' :
               activeTab === 'custody' ? 'Lithuanian Vault Custody' : 'Physical Redemption'}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            How Precious Gemstones Become Liquid Digital Assets
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A frictionless bridge between rare physical treasures in Lithuanian secure custodys and 24/7 global cryptographic liquidity.
          </p>

          {/* Sub-Nav Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
            {[
              { id: 'overview', label: '7-Step Complete Process' },
              { id: 'verification', label: 'Lab Grading & SSEF' },
              { id: 'custody', label: 'Lithuanian Vaulting (UAB GemVault Capital)' },
              { id: 'redemption', label: 'Physical Handover' }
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
        
        {/* TAB 1: 7-STEP COMPLETE PROCESS */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fullProcessSteps.map((st) => (
                <div
                  key={st.num}
                  className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center font-serif text-lg font-bold text-[#E6B042] group-hover:scale-110 transition-transform">
                        {st.num}
                      </div>
                      <span className="text-[10px] font-mono text-amber-400/90 font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                        {st.tag}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                      {st.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: LAB VERIFICATION */}
        {activeTab === 'verification' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F2C94C] text-xs font-semibold tracking-widest uppercase mb-1">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#E6B042]" />
                  SCIENTIFIC RIGOR
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Lithuanian Gemmological Institute (SSEF) & Gübelin
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every gemstone accepted into the GemReserve protocol undergoes rigorous multi-laboratory analysis at Basel or Lucerne. Spectroscopic fingerprinting verifies natural origin, lack of thermal modification, and unheated status.
                </p>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Raman Spectroscopy Crystalline Lattice Fingerprint</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Sub-surface Microscopic Cold Laser Inscription</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Dual Master Lab Consensus Requirement</span>
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl bg-black">
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80"
                    alt="Master Gemstone Spectroscopy Analysis"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="font-serif font-bold text-white text-base">Raman Spectroscopy Laser Analysis</h4>
                  <p className="text-xs text-slate-300">SSEF Basel Laboratory Testing Bench</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LITHUANIAN SECURE CUSTODY */}
        {activeTab === 'custody' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl bg-black">
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80"
                    alt="GemVault Capital Vilnius secure custody facility Security Depository"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="font-serif font-bold text-white text-base">UAB GemVault Capital International Vault Depository</h4>
                  <p className="text-xs text-slate-300">GemVault Capital Vilnius Airport secure custody facility (ZRH 8058)</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F2C94C] text-xs font-semibold tracking-widest uppercase mb-1">
                  <Building2 className="w-3.5 h-3.5 text-[#E6B042]" />
                  LITHUANIAN SECURE FACILITY
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Fortified Lithuanian Depository Custody
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Assets remain permanently locked inside segregated, customs-exempt deposit canisters at Vilnius secure custody facilities. Depository vaults operate under Lithuanian Federal Customs Administration oversight, allowing zero VAT duty-free trade.
                </p>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>SECURITY CLASSIFICATION:</span>
                    <span className="text-amber-300 font-bold">Class 3 High-Security Biometric Depository</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>UNDERWRITER:</span>
                    <span className="text-emerald-400 font-bold">Lloyd's of London (100% Replacement Value)</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>INDEPENDENT AUDITOR:</span>
                    <span className="text-slate-200">PwC Lithuania (Quarterly On-Site Count)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REDEMPTION */}
        {activeTab === 'redemption' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#121520] via-[#0E1017] to-[#0A0D14] border border-[#D4AF37]/40 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#E6B042]">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">Physical Handover & Global Armored Transit</h3>
                  <p className="text-xs text-amber-300 font-mono">TWO SEAMLESS REDEMPTION PATHWAYS</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed">
                <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <h4 className="font-serif font-bold text-amber-300 text-sm">Option A: Insured Armored Courier Handover</h4>
                  <p>UAB GemVault Capital International or Brink's armored transport delivers the certified gemstone directly to your designated private bank, maison, or private residence globally with full Lloyd's transit insurance coverage.</p>
                </div>
                <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <h4 className="font-serif font-bold text-amber-300 text-sm">Option B: In-Person Lithuanian VIP Vault Inspection</h4>
                  <p>Collect the stone directly from our private VIP reception room at GemVault Capital Vilnius secure custody facility, accompanied by master gemologist re-verification and Lithuanian notary handover documentation.</p>
                </div>
              </div>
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
