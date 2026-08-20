import React, { useState } from 'react';
import { 
  Sparkles, 
  Calculator, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Globe, 
  FileText, 
  UserCheck, 
  Building2, 
  AlertTriangle,
  HelpCircle,
  Gem,
  Check
} from 'lucide-react';
import { CANONICAL_GEMSTONES, RESTRICTED_JURISDICTIONS } from '../data/canonicalGemstones';
import { DiscountMethodologyView } from '../components/DiscountMethodologyView';

interface ParticipationPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
}

export const ParticipationPage: React.FC<ParticipationPageProps> = ({
  currentSubroute = 'program',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);
  
  // Interactive Discount Calculator State
  const [calcCarats, setCalcCarats] = useState<number>(5.0);
  const [calcPPU, setCalcPPU] = useState<number>(150000); // Price per carat USD

  const totalAppraised = calcCarats * calcPPU;
  const earlyDiscountPrice = totalAppraised * 0.80; // 20% discount
  const equityBuffer = totalAppraised - earlyDiscountPrice;
  const bufferPercentage = 25.0; // 20% discount from nominal equals 25% upside to nominal

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  const navItems = [
    { id: 'program', label: 'Early Participation Program' },
    { id: 'acquisition', label: 'How Acquisition Works' },
    { id: 'discount-methodology', label: '20% Discount Methodology' },
    { id: 'eligibility', label: 'Eligibility & KYC / KYB' },
    { id: 'restricted-jurisdictions', label: 'Restricted Jurisdictions' },
    { id: 'waitlist', label: 'Join the Waitlist' }
  ];

  const subpageHeroes: Record<string, {
    eyebrow: string;
    breadcrumb: string;
    title: React.ReactNode;
    subtitle: string;
    image: string;
    fallbackImage: string;
    imageAlt: string;
    primaryBtn: { text: string; action: () => void };
    secondaryBtn: { text: string; action: () => void };
    bullets: string[];
  }> = {
    'program': {
      eyebrow: 'EARLY ALLOCATION PROGRAM',
      breadcrumb: 'EARLY PARTICIPATION',
      title: <>Early Participation <br /><span className="gold-gradient-text">& 20% Discount Program</span></>,
      subtitle: 'Eligible early participants acquire whole or fractional ownership in the 10 reference gemstone cohorts at a 20% discount from certified independent appraisals, providing immediate intrinsic collateral backing.',
      image: '/early-participation-program/imagery/secure-vault-and-gems-3840x2160.png',
      fallbackImage: '/early-participation-program/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Early Participation Token Allocation',
      primaryBtn: { text: 'Apply for Allocation', action: onOpenWaitlist },
      secondaryBtn: { text: 'Interactive Calculator', action: onOpenCalculator },
      bullets: ['20.0% Entry Discount', '+25.0% Built-in Buffer', '100% Reserve Backing']
    },
    'acquisition': {
      eyebrow: 'TOKEN ACQUISITION MECHANICS',
      breadcrumb: 'HOW ACQUISITION WORKS',
      title: <>Primary Acquisition & <br /><span className="gold-gradient-text">Secondary Settlement</span></>,
      subtitle: 'Comprehensive acquisition lifecycle spanning accredited investor onboarding, USDC and EUR fiat settlement, cryptographic token delivery to whitelisted ERC-3643 addresses, and secondary liquidity.',
      image: '/how-token-acquisition/imagery/open-vault-gem-collection-3840x2160.png',
      fallbackImage: '/how-token-acquisition/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Asset Token Acquisition',
      primaryBtn: { text: 'Start Acquisition Flow', action: onOpenWaitlist },
      secondaryBtn: { text: 'Discount Calculator', action: onOpenCalculator },
      bullets: ['USDC / Wire Settlement', 'ERC-3643 Delivery', 'Zero Lockup Penalty']
    },
    'discount-methodology': {
      eyebrow: 'VALUATION & DISCOUNT MATH',
      breadcrumb: '20% DISCOUNT METHODOLOGY',
      title: <>20% Discount Model & <br /><span className="gold-gradient-text">Intrinsic Collateral Math</span></>,
      subtitle: 'Mathematical proof showing how acquiring asset tokens at $0.80 on the certified dollar creates an immediate +25.0% upside buffer relative to conservative independent appraisal benchmarks.',
      image: '/20-percent-discount-methodology/imagery/vault-door-gemstone-reserves-3840x2160.png',
      fallbackImage: '/20-percent-discount-methodology/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve 20% Discount Valuation Model',
      primaryBtn: { text: 'Calculate Allocation Value', action: onOpenCalculator },
      secondaryBtn: { text: 'Apply for Discount', action: onOpenWaitlist },
      bullets: ['$0.80 On The Dollar', '+25.0% Upside Buffer', 'Consensus Appraisals']
    },
    'eligibility': {
      eyebrow: 'COMPLIANCE ONBOARDING',
      breadcrumb: 'ELIGIBILITY & KYC / KYB',
      title: <>Accredited Eligibility & <br /><span className="gold-gradient-text">Institutional KYC / KYB</span></>,
      subtitle: 'Lithuanian digital-asset and international AML compliance standards for accredited high-net-worth individuals, family offices, wealth managers, and corporate treasury entities.',
      image: '/eligibility-and-kyc/imagery/privacy-lock-cyber-grid-2048x2048.png',
      fallbackImage: '/eligibility-and-kyc/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Investor Compliance and Eligibility',
      primaryBtn: { text: 'Submit KYC Application', action: onOpenWaitlist },
      secondaryBtn: { text: 'Review Restricted Jurisdictions', action: () => onNavigate('/participation/restricted-jurisdictions') },
      bullets: ['Accredited Investors', 'Automated KYC / KYB', 'On-Chain Whitelist']
    },
    'restricted-jurisdictions': {
      eyebrow: 'GLOBAL REGULATORY JURISDICTIONS',
      breadcrumb: 'RESTRICTED JURISDICTIONS',
      title: <>Jurisdictional Compliance & <br /><span className="gold-gradient-text">Geographic Safeguards</span></>,
      subtitle: 'Detailed jurisdictional taxonomy outlining eligible countries and restricted regions under FATF, OFAC, and Lithuanian Lithuanian and EU regulatory regulatory guidance.',
      image: '/restricted-jurisdictions/imagery/compliance-gemstone-row-3840x2160.png',
      fallbackImage: '/restricted-jurisdictions/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Global Compliance and Jurisdictions',
      primaryBtn: { text: 'Apply for Exemption/Check', action: onOpenWaitlist },
      secondaryBtn: { text: 'View Early Program', action: () => onNavigate('/participation/program') },
      bullets: ['OFAC & FATF Compliant', 'Automated Geo-Fencing', 'Institutional Safe Harbor']
    },
    'waitlist': {
      eyebrow: 'PRIORITY ALLOCATION',
      breadcrumb: 'JOIN THE WAITLIST',
      title: <>Priority Whitelist <br /><span className="gold-gradient-text">Allocation Application</span></>,
      subtitle: 'Submit your credentials to secure early access to the $14.39M reference gemstone allocation with guaranteed 20% discount entry pricing prior to public tranche opening.',
      image: '/join-the-early-participation-waitlist/hero/desktop-3840x2160.png',
      fallbackImage: '/join-the-early-participation-waitlist/hero/mobile-2160x3840.png',
      imageAlt: 'GemReserve Priority Whitelist Allocation',
      primaryBtn: { text: 'Complete Application Form', action: onOpenWaitlist },
      secondaryBtn: { text: 'Interactive Calculator', action: onOpenCalculator },
      bullets: ['Strict Tranche Caps', 'Guaranteed 20% Discount', 'Direct Vault Allocation']
    }
  };

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['program'];

  return (
    <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans pb-24 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3]">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (Individual Subpage Hero with Custom Title, Image & Copy) */}
      {/* ========================================================================= */}
      <section className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 overflow-hidden border-b border-[#1A1C24] bg-[#07080A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              
              {/* Breadcrumb & Eyebrow */}
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-2">
                <img src="/early-participation-program/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/participation/program')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  PARTICIPATION
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <span className="text-[#F3E0A3]">{currentHero.breadcrumb}</span>
              </div>

              {/* Display Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-white leading-[1.12]">
                {currentHero.title}
              </h1>

              {/* Body Text */}
              <p className="text-sm sm:text-[15px] text-slate-300 max-w-xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={currentHero.primaryBtn.action}
                  className="enterprise-btn !min-w-0 sm:!min-w-[220px]"
                >
                  <span>{currentHero.primaryBtn.text}</span>
                  <span className="arrow">→</span>
                </button>

                <button
                  onClick={currentHero.secondaryBtn.action}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-[7px] bg-[#0D0E14] hover:bg-slate-800/90 border border-slate-700/80 hover:border-slate-500 text-slate-200 font-sans font-bold text-[14px] transition-all cursor-pointer text-center"
                >
                  {currentHero.secondaryBtn.text}
                </button>
              </div>

              {/* Stats pill */}
              <div className="pt-2 flex flex-wrap items-center gap-6 text-[11px] text-slate-400 font-mono">
                {currentHero.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="text-[#E5B54E]">✓</span> {b}
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Hero Visual Asset Composition (Extended Width, Aligned Right) */}
            <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end lg:pl-6">
              <div className="relative w-full lg:max-w-none lg:ml-auto h-[320px] xs:h-[360px] sm:h-[390px] lg:h-[400px] flex items-center justify-center lg:justify-end overflow-hidden">
                {activeTab === 'discount-methodology' ? (
                  <picture className="w-full h-full flex items-center justify-center lg:justify-end">
                    <source
                      media="(max-width: 640px)"
                      srcSet="/20-percent-discount-methodology/hero/mobile-2160x3840.png"
                    />
                    <source
                      media="(max-width: 1024px) and (orientation: portrait)"
                      srcSet="/20-percent-discount-methodology/hero/tablet-portrait-2048x2732.png"
                    />
                    <source
                      media="(max-width: 1280px)"
                      srcSet="/20-percent-discount-methodology/hero/tablet-landscape-2732x2048.png"
                    />
                    <img
                      src="/20-percent-discount-methodology/hero/desktop-3840x2160.png"
                      alt="GemReserve 20% Discount Valuation Model Hero"
                      className="w-full h-full object-cover sm:object-contain lg:object-cover object-center lg:object-right filter brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] lg:translate-x-3 transition-opacity duration-300"
                      style={{
                        maskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)'
                      }}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = '/early-participation-program/imagery/secure-vault-and-gems-3840x2160.png';
                      }}
                    />
                  </picture>
                ) : (
                  <img
                    key={currentHero.image}
                    src={currentHero.image}
                    alt={currentHero.imageAlt}
                    className="w-full h-full object-cover sm:object-contain lg:object-cover object-center lg:object-right filter brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] lg:translate-x-3 transition-opacity duration-300"
                    style={{
                      maskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)'
                    }}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = currentHero.fallbackImage;
                    }}
                  />
                )}

                {/* Seamless edge mesh dark gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-[#07080A]/20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07080A]/60 via-transparent to-[#07080A]/40 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#07080A_95%)] pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <div className="sticky top-16 sm:top-18 z-30 bg-[#0A0C12]/95 backdrop-blur-md border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onNavigate(`/participation/${item.id}`);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#E5B54E] text-black font-bold shadow-[0_0_15px_rgba(229,181,78,0.3)]'
                    : 'bg-[#10121A] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        {/* 1. EARLY PARTICIPATION PROGRAM */}
        {activeTab === 'program' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">For GemReserve's Early Platform Participants</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                A structured pre-launch allocation designed for accredited individuals, family offices, and professional gemstone collectors.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">20% Nominal Discount</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Early participants acquire tokens at a 20% discount against the certified appraisal valuation, creating an initial 25% nominal equity buffer upon platform liquidity activation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Lithuanian digital-asset Legal Certainty</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Structured in strict alignment with Lithuanian Federal DLT legislation (Art. 973c CO) as uncertificated ledger-based securities backed 100% by physical depository holdings.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">Full Physical Redemption</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Tokens are never purely speculative. Holders can burn their digital tokens at any stage to take direct physical possession of the underlying vaulted gemstone.
                </p>
              </div>
            </div>

            <div className="text-center pt-4">
              <button
                onClick={onOpenWaitlist}
                className="px-8 py-3.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer"
              >
                Register for Whitelist Allocation
              </button>
            </div>
          </div>
        )}

        {/* 2. HOW TOKEN ACQUISITION WILL WORK */}
        {activeTab === 'acquisition' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Step-by-Step Token Acquisition Flow</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                A seamless institutional onboarding journey from KYC verification to self-custody and physical settlement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '1', title: 'Registration & Waitlist', desc: 'Submit initial registration of interest and indicate desired allocation sizing.' },
                { step: '2', title: 'Identity & KYC/KYB Check', desc: 'Complete fast biometric identity verification or corporate beneficial owner review.' },
                { step: '3', title: 'Asset Selection', desc: 'Select specific gemstone cohorts or programmatic index baskets from the catalog.' },
                { step: '4', title: 'Review Legal Dossier', desc: 'Review the digital asset passport, laboratory certificates, and custodial agreement.' },
                { step: '5', title: 'Settlement / Wire / Crypto', desc: 'Fund allocation via institutional Lithuanian bank wire (CHF/USD/EUR) or compliant stablecoin.' },
                { step: '6', title: 'ERC-3643 Token Minting', desc: 'Smart contract tokens are minted directly to your whitelisted self-custody or portal wallet.' },
                { step: '7', title: 'Portfolio Management', desc: 'Monitor real-time appraisal updates, Chainlink PoR attestations, and governance notices.' },
                { step: '8', title: 'Transfer or Physical Delivery', desc: 'Freely trade with other whitelisted participants or execute physical redemption.' }
              ].map(s => (
                <div key={s.step} className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-[#E5B54E]/20 text-[#E5B54E] font-mono font-bold flex items-center justify-center text-xs">
                    {s.step}
                  </div>
                  <h3 className="font-serif font-bold text-white text-sm">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. 20% DISCOUNT METHODOLOGY */}
        {activeTab === 'discount-methodology' && (
          <DiscountMethodologyView
            onOpenWaitlist={onOpenWaitlist}
            onOpenCalculator={onOpenCalculator}
            onNavigate={onNavigate}
          />
        )}

        {/* 4. ELIGIBILITY & KYC */}
        {activeTab === 'eligibility' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Identity. Compliance. Access.</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Institutional standards designed to satisfy Lithuanian AMLA regulations and FATF recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#E5B54E]" />
                  <span>Individual Participants (KYC)</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Valid government-issued biometric passport or national ID</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Proof of residential address (utility bill within 90 days)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Automated real-time facial liveness check</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> PEP (Politically Exposed Person) and global sanctions screening</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#E5B54E]" />
                  <span>Corporate & Institutional (KYB)</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Certificate of Incorporation and Articles of Association</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Register of Directors and Ultimate Beneficial Owners (UBO &gt;25%)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Authorized Signatory Board Resolution</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Source of Funds (SoF) declaration and banking validation</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 5. RESTRICTED JURISDICTIONS */}
        {activeTab === 'restricted-jurisdictions' && (
          <div className="space-y-6">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Jurisdictional Eligibility & Access Restrictions</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                In compliance with Lithuanian SECO, Lithuanian and EU regulatory guidelines, and international sanctions regimes, participation is prohibited or restricted in specific territories.
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 overflow-x-auto shadow-2xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0E1017] text-slate-400 border-b border-slate-800 font-mono text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Jurisdiction / Territory</th>
                    <th className="py-3.5 px-4">ISO Code</th>
                    <th className="py-3.5 px-4">Classification</th>
                    <th className="py-3.5 px-4">Regulatory Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {RESTRICTED_JURISDICTIONS.map(item => (
                    <tr key={item.code} className="hover:bg-slate-900/50">
                      <td className="py-3.5 px-4 font-bold text-white">{item.country}</td>
                      <td className="py-3.5 px-4 font-mono text-[#E5B54E]">{item.code}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                          item.status.includes('Prohibited')
                            ? 'bg-rose-950 text-rose-400 border border-rose-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-400">{item.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. JOIN WAITLIST */}
        {activeTab === 'waitlist' && (
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-[#0B0D13] border border-[#C59B27]/50 space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <h2 className="font-serif text-2xl font-bold text-white">Join the Early Participation Waitlist</h2>
              <p className="text-xs text-slate-400">Lock in your 20% discount priority queue before public platform launch.</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="text-slate-300 block mb-1">Full Legal Name / Entity</label>
                <input type="text" placeholder="e.g. Lord Alexander Wright / GemVault Capital Vilnius Asset Management AG" className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]" />
              </div>
              <div>
                <label className="text-slate-300 block mb-1">Institutional Email Address</label>
                <input type="email" placeholder="alexander@domain.com" className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]" />
              </div>
              <div>
                <label className="text-slate-300 block mb-1">Target Allocation Sizing</label>
                <select className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]">
                  <option>$25,000 - $100,000 USD</option>
                  <option>$100,000 - $500,000 USD</option>
                  <option>$500,000 - $2,000,000 USD</option>
                  <option>$2,000,000+ USD (Institutional Bespoke Cohort)</option>
                </select>
              </div>

              <button
                onClick={onOpenWaitlist}
                className="w-full py-3.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer transition-all shadow-md"
              >
                Submit Registration of Interest
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
