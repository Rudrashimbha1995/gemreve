import React, { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Cpu, 
  Code2, 
  Gem, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Globe, 
  FileCheck2,
  Lock,
  Sparkles,
  Zap,
  TrendingUp,
  Mail,
  Headphones
} from 'lucide-react';
import { EnterpriseButton } from '../components/EnterpriseButton';
import { EnterpriseTokenizationPage } from './EnterpriseTokenizationPage';

interface BusinessPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
}

export const BusinessPage: React.FC<BusinessPageProps> = ({
  currentSubroute = 'owners',
  onNavigate,
  onOpenWaitlist
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  if (currentSubroute === 'enterprise' || activeTab === 'enterprise') {
    return <EnterpriseTokenizationPage onNavigate={onNavigate} onOpenWaitlist={onOpenWaitlist} />;
  }

  const navItems = [
    { id: 'owners', label: 'Gemstone Owners & Originators' },
    { id: 'buyers', label: 'Buyers & Collectors' },
    { id: 'enterprise', label: 'Enterprise Tokenization Services' },
    { id: 'white-label', label: 'Technology Licensing & White-Label' },
    { id: 'future', label: 'Future of Infrastructure' }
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
    'owners': {
      eyebrow: 'MINING & CONCESSION LIQUIDITY',
      breadcrumb: 'GEMSTONE OWNERS',
      title: <>Gemstone Owners & <br /><span className="gold-gradient-text">Concession Onboarding</span></>,
      subtitle: 'Unlock upfront liquidity for verified natural gemstone reserves through Lithuanian secure custody consignment, multi-lab certification, and automated DLT issuance.',
      image: '/gemstone-owners-and-originators/imagery/emerald-ring-2048x2048.png',
      fallbackImage: '/gemstone-owners-and-originators/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Gemstone Owner Liquidity',
      primaryBtn: { text: 'Consign Asset Portfolio', action: onOpenWaitlist },
      secondaryBtn: { text: 'Explore Enterprise Services', action: () => { setActiveTab('enterprise'); onNavigate('/business/enterprise'); } },
      bullets: ['Upfront Liquidity', 'Zero Market Dump Impact', 'Segregated Safe Boxes']
    },
    'buyers': {
      eyebrow: 'LUXURY MAISONS & COLLECTORS',
      breadcrumb: 'BUYERS & COLLECTORS',
      title: <>Institutional Buyers, <br /><span className="gold-gradient-text">Family Offices & Maisons</span></>,
      subtitle: 'Direct cryptographic access to investment-grade certified loose gemstones with institutional pricing, cryptographic authenticity passports, and guaranteed 1:1 physical redemption.',
      image: '/gemstone-buyers-and-collectors/imagery/gallery-collector-emerald-pendant-2048x2048.png',
      fallbackImage: '/gemstone-buyers-and-collectors/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Institutional Buyers and Maisons',
      primaryBtn: { text: 'Apply for Institutional Desk', action: onOpenWaitlist },
      secondaryBtn: { text: 'Explore Gemstone Reserves', action: () => onNavigate('/assets/explore') },
      bullets: ['20% Value Advantage', 'Direct Lithuanian Vault Collection', 'Uncompromised Provenance']
    },
    'enterprise': {
      eyebrow: 'ENTERPRISE TOKENIZATION',
      breadcrumb: 'ENTERPRISE SERVICES',
      title: <>Enterprise Tokenization <br /><span className="gold-gradient-text">& Asset Management</span></>,
      subtitle: 'Full-suite RWA infrastructure for private banks, family offices, and wealth managers seeking turnkey tokenization of physical gemstone assets under Lithuanian law.',
      image: '/enterprise-services/imagery/network-sapphire-2048x2048.png',
      fallbackImage: '/enterprise-services/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Enterprise Tokenization Services',
      primaryBtn: { text: 'Request Institutional Demo', action: onOpenWaitlist },
      secondaryBtn: { text: 'White-Label Architecture', action: () => { setActiveTab('white-label'); onNavigate('/business/white-label'); } },
      bullets: ['End-to-End Custody Integration', 'ERC-3643 Permissioned Layer', 'Custom Smart Contracts']
    },
    'white-label': {
      eyebrow: 'DLT LICENSING & INFRASTRUCTURE',
      breadcrumb: 'WHITE-LABEL LICENSING',
      title: <>White-Label DLT <br /><span className="gold-gradient-text">Infrastructure & API Platform</span></>,
      subtitle: 'Deploy custom-branded physical asset tokenization portals, compliance engines, and Chainlink Proof of Reserves feeds with GemReserve\'s audited modular architecture.',
      image: '/technology-licensing-and-white-label/imagery/white-label-devices-3840x2160.png',
      fallbackImage: '/technology-licensing-and-white-label/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve White-Label DLT Platform',
      primaryBtn: { text: 'Request Developer API Access', action: onOpenWaitlist },
      secondaryBtn: { text: 'Review Architecture', action: () => onNavigate('/platform/infrastructure') },
      bullets: ['Modular REST / GraphQL APIs', 'Custom Domain Deployment', 'Audited Smart Contracts']
    },
    'future': {
      eyebrow: 'RWA ROADMAP & EXPANSION',
      breadcrumb: 'FUTURE INFRASTRUCTURE',
      title: <>Future of RWA Infrastructure <br /><span className="gold-gradient-text">& Precious Minerals</span></>,
      subtitle: 'GemReserve\'s multi-year roadmap expanding into rare colored diamonds, historic estate jewels, and multi-jurisdictional secure custody facility vault networks across Singapore and Dubai.',
      image: '/the-future-of-gemstone-asset-infrastructure/imagery/infrastructure-layer-stack-2048x2048.png',
      fallbackImage: '/the-future-of-gemstone-asset-infrastructure/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Future RWA Expansion Roadmap',
      primaryBtn: { text: 'Join Partner Ecosystem', action: onOpenWaitlist },
      secondaryBtn: { text: 'Explore Reference Assets', action: () => onNavigate('/assets/explore') },
      bullets: ['Cross-Border secure custody facility Expansion', 'Multi-Chain DLT Scaling', 'Institutional Secondary AMMs']
    }
  };

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['owners'];

  return (
    <div className="min-h-screen bg-black text-slate-100 font-sans pb-24 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3]">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (Individual Subpage Hero with Custom Title, Image & Copy) */}
      {/* ========================================================================= */}
      <section className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 overflow-hidden border-b border-[#1A1C24] bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              
              {/* Breadcrumb & Eyebrow */}
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-2">
                <img src="/gemstone-buyers-and-collectors/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/business/owners')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  BUSINESS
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
                  onNavigate(`/business/${item.id}`);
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

        {/* 1. GEMSTONE OWNERS & ORIGINATORS */}
        {activeTab === 'owners' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Bring Verified Gemstones Into Digital Infrastructure</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Unlock global liquidity and programmable ownership for your rough mineral yields, cut gemstone reserves, and historic collections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Gem className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">Mining Concessions</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Monetize high-yield production runs directly through tokenized pre-sales backed by bonded Lithuanian secure custody custody.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">Private Estates & Family Offices</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Fractionalize legacy jewelry estates or institutional vaults without relinquishing ultimate physical security.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">Dealers & Wholesalers</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Deploy collateralized liquidity strategies against unencumbered gemstone inventory certified by SSEF or Gübelin.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. BUYERS & COLLECTORS */}
        {activeTab === 'buyers' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Access Verified, Documented Gemstone Assets</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Direct institutional access to the world\'s rarest natural minerals without retail markups or provenance ambiguity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white">Full Transparency & Laboratory Pedigree</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every gemstone listed on GemReserve includes original high-resolution laboratory PDF reports, Raman spectroscopic validation curves, and high-security secure custody facility custody records.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white">Guaranteed Physical Delivery</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Holders of whole token balances can execute physical redemption at any time, receiving their natural stone via armored transport directly to their home, vault, or private bank.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. ENTERPRISE TOKENIZATION */}
        {activeTab === 'enterprise' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Tokenize Real-World Gemstone Assets</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                End-to-end B2B tokenization suites for sovereign wealth funds, luxury jewelry maisons, and commodity funds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Asset Onboarding & Ingestion', desc: 'Secure transit coordination, lab grading bookings, and dual-custodian secure custody facility vaulting.' },
                { title: 'Smart Contract Architecture', desc: 'Custom ERC-3643 or ERC-1400 token deployments with customized claim topics and whitelisting.' },
                { title: 'Automated Oracle Networks', desc: 'Chainlink Proof of Reserves configuration binding physical vault records to live blockchain state.' }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                  <h3 className="font-serif font-bold text-white text-base">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. WHITE-LABEL PLATFORM */}
        {activeTab === 'white-label' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Launch Your Own Gemstone Digital Asset Platform</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Turnkey SaaS and on-premise infrastructure for luxury brands and private banks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">Turnkey Modular Components</h3>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#E5B54E]" /> Custom branded web & mobile portals</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#E5B54E]" /> Integrated KYC/KYB identity verification engine</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#E5B54E]" /> Real-time Chainlink Proof of Reserves dashboards</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#E5B54E]" /> Multi-custody API adapters for UAB GemVault Capital, UAB GemVault Capital, and Brink\'s</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-[#C59B27]/50 space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#E5B54E]">Enterprise Inquiries</h3>
                  <p className="text-xs text-slate-300 mt-2">
                    Schedule a private architectural consultation with our Lithuanian technical and legal engineering teams.
                  </p>
                </div>
                <EnterpriseButton
                  onClick={() => onNavigate('/company/contact')}
                  className="w-full !min-w-0"
                >
                  Contact Our Enterprise Team
                </EnterpriseButton>
              </div>
            </div>
          </div>
        )}

        {/* 5. FUTURE OF INFRASTRUCTURE */}
        {activeTab === 'future' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">The Future of Gemstone Asset Infrastructure</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Transforming an opaque $25B annual trade into a transparent, liquid, and programmable global asset class.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4 text-xs text-slate-300 leading-relaxed max-w-4xl mx-auto">
              <p>
                Colored gemstones have historically exhibited higher resilience against inflation and geopolitical crises than precious metals, yet have suffered from lack of standardized pricing, provenance opacity, and high illiquidity barriers.
              </p>
              <p>
                By combining Lithuanian Federal DLT legal protections, world-class laboratory certification (SSEF, Gübelin, GIA), and decentralized oracle verification (Chainlink PoR), GemReserve establishes the institutional rail connecting mineral scarcity to global digital capital.
              </p>
            </div>
          </div>
        )}

        {/* Dedicated Enterprise Team Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#141824] via-[#0E1017] to-[#0A0C12] border border-[#D4AF37]/40 shadow-[0_0_50px_rgba(212,175,55,0.12)] text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D77F] text-xs font-serif font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#E6B042]" />
            INSTITUTIONAL CLIENT SERVICES
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Ready to Tokenize or Integrate with GemReserve?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
              Direct access to our Vilnius structuring desks, legal counsel, and protocol architects for institutional integration.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <EnterpriseButton
              onClick={() => onNavigate('/company/contact')}
            >
              Contact Our Enterprise Team
            </EnterpriseButton>
            
            <button
              onClick={() => onNavigate('/resources/whitepaper')}
              className="px-6 py-3.5 rounded-[7px] bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-sans font-bold text-[14px] flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Download Whitepaper</span>
              <ArrowRight className="w-4 h-4 text-[#E6B042]" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
