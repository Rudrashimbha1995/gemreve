import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Gem, 
  Lock, 
  Cpu, 
  FileCheck2, 
  Building2, 
  CheckCircle2, 
  Layers, 
  RefreshCw, 
  QrCode, 
  Search, 
  Database,
  BarChart3,
  Check,
  ChevronRight,
  ExternalLink,
  Zap,
  Globe,
  Sliders
} from 'lucide-react';
import { CANONICAL_GEMSTONES } from '../data/canonicalGemstones';
import { CustodyVaultPage } from './CustodyVaultPage';
import { IndependentVerificationPage } from './IndependentVerificationPage';

interface PlatformPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({
  currentSubroute = 'how-it-works',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);

  // Synchronize with prop changes if any
  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  if (currentSubroute === 'custody' || activeTab === 'custody') {
    return (
      <CustodyVaultPage
        onNavigate={onNavigate}
        onOpenWaitlist={onOpenWaitlist}
        onOpenVerifier={onOpenVerifier}
      />
    );
  }

  if (currentSubroute === 'verification' || activeTab === 'verification') {
    return (
      <IndependentVerificationPage
        onNavigate={onNavigate}
        onOpenWaitlist={onOpenWaitlist}
        onOpenVerifier={onOpenVerifier}
      />
    );
  }

  const navItems = [
    { id: 'how-it-works', label: 'How GemReserve Works', icon: <RefreshCw className="w-4 h-4" /> },
    { id: 'infrastructure', label: 'Platform Infrastructure', icon: <Layers className="w-4 h-4" /> },
    { id: 'tokenization', label: 'Gemstone Tokenization', icon: <Gem className="w-4 h-4" /> },
    { id: 'technology', label: 'Technology Architecture', icon: <Cpu className="w-4 h-4" /> },
    { id: 'verification', label: 'Independent Verification', icon: <FileCheck2 className="w-4 h-4" /> },
    { id: 'custody', label: 'Custody & Vault Structure', icon: <Lock className="w-4 h-4" /> },
    { id: 'proof-of-reserves', label: 'Proof of Reserves (PoR)', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'redemption', label: 'Physical Redemption', icon: <Building2 className="w-4 h-4" /> }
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
    'how-it-works': {
      eyebrow: 'LIFECYCLE PIPELINE',
      breadcrumb: 'HOW IT WORKS',
      title: <>From Physical Gemstone <br /><span className="gold-gradient-text">To Digital Reserve Asset</span></>,
      subtitle: 'A mathematically verifiable 10-step pipeline linking licensed mine concessions, SSEF and Gübelin laboratory verification, Lithuanian secure custody custody, and ERC-3643 smart contracts.',
      image: '/how-gemreserve-io-works/imagery/vault-sapphire-3840x2160.png',
      fallbackImage: '/how-gemreserve-io-works/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve 10-Step Gemstone Lifecycle Pipeline',
      primaryBtn: { text: 'Join Early Cohort', action: onOpenWaitlist },
      secondaryBtn: { text: 'Verify Cryptographic Proofs', action: onOpenVerifier },
      bullets: ['10-Step Pipeline', '100% 1:1 Physical Backing', 'Armored Logistics']
    },
    'infrastructure': {
      eyebrow: 'SYSTEM TOPOLOGY',
      breadcrumb: '12-LAYER INFRASTRUCTURE',
      title: <>12-Layer Institutional <br /><span className="gold-gradient-text">Infrastructure Stack</span></>,
      subtitle: 'Comprehensive multi-layer technical, legal, and cryptographic stack spanning physical mineral verification, Lithuanian secure custody custody, and decentralized oracle networks.',
      image: '/platform-infrastructure/imagery/open-vault-gem-collection-3840x2160.png',
      fallbackImage: '/platform-infrastructure/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve 12-Layer DLT Infrastructure Topology',
      primaryBtn: { text: 'Join Early Program', action: onOpenWaitlist },
      secondaryBtn: { text: 'Verify Cryptographic Proofs', action: onOpenVerifier },
      bullets: ['12-Layer Modular Architecture', 'Lithuanian digital-asset Compliance', 'Zero Counterparty Risk']
    },
    'tokenization': {
      eyebrow: 'SECURITY TOKEN STANDARD',
      breadcrumb: 'GEMSTONE TOKENIZATION',
      title: <>ERC-3643 Permissioned <br /><span className="gold-gradient-text">Gemstone Tokenization</span></>,
      subtitle: 'T-REX compliant security tokens with automated on-chain KYC/AML validation, jurisdictional whitelisting, and cryptographically verified underlying mineral reserves.',
      image: '/gemstone-tokenization/imagery/token-coin-2048x2048.png',
      fallbackImage: '/gemstone-tokenization/hero/desktop-3840x2160.png',
      imageAlt: 'ERC-3643 T-REX Gemstone Tokenization',
      primaryBtn: { text: 'Reserve Allocation', action: onOpenWaitlist },
      secondaryBtn: { text: 'Calculate 20% Discount', action: onOpenCalculator },
      bullets: ['ERC-3643 Standard', 'Automated Identity Rules', '1:1 Asset Pegging']
    },
    'technology': {
      eyebrow: 'DECENTRALIZED ARCHITECTURE',
      breadcrumb: 'TECHNOLOGY ARCHITECTURE',
      title: <>Decentralized Ledger & <br /><span className="gold-gradient-text">Oracle Network Stack</span></>,
      subtitle: 'Multi-signature administrative contracts, time-locked upgrades, and continuous Chainlink Proof of Reserves feeds bridging physical vaults directly to the EVM blockchain.',
      image: '/technology/imagery/server-racks-shield-3840x2160.png',
      fallbackImage: '/technology/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Decentralized Architecture',
      primaryBtn: { text: 'Verify On-Chain Data', action: onOpenVerifier },
      secondaryBtn: { text: 'Join Early Program', action: onOpenWaitlist },
      bullets: ['Chainlink PoR Oracles', 'Multi-Sig Governance', 'Time-Locked Upgrades']
    },
    'verification': {
      eyebrow: 'LABORATORY CERTIFICATION',
      breadcrumb: 'INDEPENDENT VERIFICATION',
      title: <>Independent Lab Verification <br /><span className="gold-gradient-text">& Raman Spectroscopy</span></>,
      subtitle: 'Tri-lab consensus reports from SSEF, Gübelin, and GIA with Raman, UV-Vis, and FTIR spectroscopic fingerprinting guaranteeing unheated natural origin and physical authenticity.',
      image: '/independent-verification/imagery/open-vault-gem-collection-3840x2160.png',
      fallbackImage: '/independent-verification/hero/desktop-3840x2160.png',
      imageAlt: 'Spectroscopic Verification and Lab Certification',
      primaryBtn: { text: 'Verify Certificate Proofs', action: onOpenVerifier },
      secondaryBtn: { text: 'Join Early Program', action: onOpenWaitlist },
      bullets: ['SSEF & Gübelin & GIA', 'Raman Spectroscopy', 'Unheated 100% Natural']
    },
    'custody': {
      eyebrow: 'LITHUANIAN HIGH-SECURITY CUSTODY',
      breadcrumb: 'LITHUANIAN SECURE CUSTODY',
      title: <>Dual-Custodian Lithuanian <br /><span className="gold-gradient-text">Vault Custody Architecture</span></>,
      subtitle: 'Segregated safe-deposit box custody in Vilnius secure custody facilities managed by UAB GemVault Capital International with 100% Lloyd\'s of London replacement insurance.',
      image: '/custody-and-vault-structure/imagery/emerald-record-3840x2160.png',
      fallbackImage: '/custody-and-vault-structure/hero/desktop-3840x2160.png',
      imageAlt: 'Lithuanian secure custody Vault Custody',
      primaryBtn: { text: 'Join Early Program', action: onOpenWaitlist },
      secondaryBtn: { text: 'Verify Custody Logs', action: onOpenVerifier },
      bullets: ['Vilnius secure custody facilities', 'UAB GemVault Capital & UAB GemVault Capital', '100% Lloyd\'s Insured']
    },
    'proof-of-reserves': {
      eyebrow: 'CRYPTOGRAPHIC ATTESTATION',
      breadcrumb: 'PROOF OF RESERVES',
      title: <>Continuous Automated <br /><span className="gold-gradient-text">Proof of Reserves (PoR)</span></>,
      subtitle: 'Real-time automated reconciliation of vaulted physical gemstone assets with circulating token supply via Chainlink decentralized oracle networks and cryptographic Merkle roots.',
      image: '/proof-of-gemstone-reserves/imagery/digital-passport-device-3840x2160.png',
      fallbackImage: '/proof-of-gemstone-reserves/hero/desktop-3840x2160.png',
      imageAlt: 'Chainlink Proof of Reserves and Real-Time Reconciliation',
      primaryBtn: { text: 'Verify Merkle Proofs', action: onOpenVerifier },
      secondaryBtn: { text: 'Calculate Allocation', action: onOpenCalculator },
      bullets: ['100.00% Physical Reserves', 'Automated Daily Reconciliation', 'Decentralized Oracles']
    },
    'redemption': {
      eyebrow: 'PHYSICAL REDEMPTION',
      breadcrumb: 'PHYSICAL REDEMPTION',
      title: <>1:1 Physical Redemption <br /><span className="gold-gradient-text">& Armored Delivery</span></>,
      subtitle: 'Burn smart contract tokens at any time to take physical delivery of certified loose gemstones via armored courier or personal secure handover at Vilnius secure custody facilities.',
      image: '/physical-redemption/imagery/gems-shield-banner-3840x2160.png',
      fallbackImage: '/physical-redemption/hero/desktop-3840x2160.png',
      imageAlt: '1:1 Physical Gemstone Redemption and Insured Logistics',
      primaryBtn: { text: 'Request Physical Redemption', action: onOpenWaitlist },
      secondaryBtn: { text: 'View All Assets', action: () => onNavigate('/assets/programs') },
      bullets: ['1:1 Direct Redemption', 'Armored Courier Transit', 'Zero Exit Penalties']
    }
  };

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['how-it-works'];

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
                <img src="/platform-infrastructure/icons/scalable-svg/announcement-gem.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/platform/how-it-works')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  PLATFORM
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

              {/* Bullet Points */}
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

      {/* ========================================================================= */}
      {/* 2. FIVE COLUMN FEATURE BAR */}
      {/* ========================================================================= */}
      <section className="border-b border-[#1A1C24] bg-[#07080C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-800/80">
            
            <div className="flex flex-col items-center text-center px-4 space-y-1.5">
              <div className="w-9 h-9 rounded-lg bg-[#14161F] border border-slate-800 flex items-center justify-center p-2 text-[#E5B54E]">
                <img src="/platform-infrastructure/icons/scalable-svg/hero-secure-shield.svg" alt="SSEF & Gübelin" className="w-4 h-4 object-contain" />
              </div>
              <h3 className="text-xs font-semibold text-slate-100">Lab Authentication</h3>
              <p className="text-[11px] text-slate-400">SSEF, Gübelin, & GIA</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 space-y-1.5">
              <div className="w-9 h-9 rounded-lg bg-[#14161F] border border-slate-800 flex items-center justify-center p-2 text-[#E5B54E]">
                <img src="/platform-infrastructure/icons/scalable-svg/core-vault-integration.svg" alt="Lithuanian Vault" className="w-4 h-4 object-contain" />
              </div>
              <h3 className="text-xs font-semibold text-slate-100">Lithuanian Custody</h3>
              <p className="text-[11px] text-slate-400">Vilnius secure custody facilities</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 space-y-1.5">
              <div className="w-9 h-9 rounded-lg bg-[#14161F] border border-slate-800 flex items-center justify-center p-2 text-[#E5B54E]">
                <img src="/platform-infrastructure/icons/scalable-svg/infra-registry.svg" alt="Proof of Reserves" className="w-4 h-4 object-contain" />
              </div>
              <h3 className="text-xs font-semibold text-slate-100">Proof of Reserves</h3>
              <p className="text-[11px] text-slate-400">Chainlink Automated PoR</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 space-y-1.5">
              <div className="w-9 h-9 rounded-lg bg-[#14161F] border border-slate-800 flex items-center justify-center p-2 text-[#E5B54E]">
                <img src="/platform-infrastructure/icons/scalable-svg/hero-global-globe.svg" alt="ERC-3643" className="w-4 h-4 object-contain" />
              </div>
              <h3 className="text-xs font-semibold text-slate-100">ERC-3643 Standard</h3>
              <p className="text-[11px] text-slate-400">Permissioned Compliance</p>
            </div>

            <div className="flex flex-col items-center text-center px-4 space-y-1.5">
              <div className="w-9 h-9 rounded-lg bg-[#14161F] border border-slate-800 flex items-center justify-center p-2 text-[#E5B54E]">
                <img src="/platform-infrastructure/icons/scalable-svg/architecture-network.svg" alt="Redemption" className="w-4 h-4 object-contain" />
              </div>
              <h3 className="text-xs font-semibold text-slate-100">1:1 Physical Redemption</h3>
              <p className="text-[11px] text-slate-400">Armored Insured Delivery</p>
            </div>

          </div>
        </div>
      </section>

      {/* Sticky Secondary Navigation for 8 Platform Sub-Pages */}
      <div className="sticky top-16 sm:top-18 z-30 bg-[#0A0C12]/95 backdrop-blur-md border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onNavigate(`/platform/${item.id}`);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#E5B54E] text-black font-bold shadow-[0_0_15px_rgba(229,181,78,0.3)]'
                    : 'bg-[#10121A] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        {/* 1. HOW GEMRESERVE WORKS */}
        {activeTab === 'how-it-works' && (
          <div className="space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">From Physical Gemstone to Digital Asset</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                GemReserve implements a rigid, mathematically verifiable 10-step pipeline converting high-value loose natural gemstones into institutional-grade digital reserves.
              </p>
            </div>

            {/* 10 Step Vertical/Grid Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { step: '01', title: 'Ethical Origin Sourcing', desc: 'Acquisition directly from licensed artisanal concessions and historic estate collections with clear chain of title.' },
                { step: '02', title: 'Laboratory Submission', desc: 'Secure transit to world-renowned gemological laboratories (SSEF, Gübelin, GIA) for origin and authenticity verification.' },
                { step: '03', title: 'Advanced Spectroscopy', desc: 'Raman, micro-FTIR, and UV-Vis spectroscopy confirming absence of beryllium diffusion, synthetic growth, or fracture glass filling.' },
                { step: '04', title: 'Independent Valuation', desc: 'Multi-party consensus appraisal by certified ASA/NAJA master gemologists based on auction index comps.' },
                { step: '05', title: 'Lithuanian secure custody Custody', desc: 'Vaulting in dual-custodian segregated safe-deposit boxes in GemVault Capital Vilnius or GemVault Capital Vilnius duty-free zones with 100% Lloyds specie insurance.' },
                { step: '06', title: 'Digital Asset Passport', desc: 'Minting of an immutable cryptographic identity container binding laboratory PDF hashes, high-res 3D micro-scans, and serial numbers.' },
                { step: '07', title: 'ERC-3643 Tokenization', desc: 'Smart contract deployment on Ethereum mainnet enforcing strict on-chain identity compliance and transfer rules.' },
                { step: '08', title: 'Chainlink PoR Attestation', desc: 'Continuous automated oracle feeds monitoring vault custody records, updating on-chain reserve ratios in real-time.' },
                { step: '09', title: 'Participant Allocation', desc: 'Whitelisted KYC/KYB participants acquire fractional or whole digital ownership with transparent 1:1 backing.' },
                { step: '10', title: 'Physical Redemption', desc: 'Token holders can burn smart contract tokens at any time to take physical possession with armored insured courier delivery.' }
              ].map((s) => (
                <div key={s.step} className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800/90 hover:border-[#C59B27]/60 transition-all space-y-2">
                  <div className="font-mono text-xl font-bold text-[#E5B54E]">{s.step}</div>
                  <h3 className="font-serif text-sm font-bold text-white">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. PLATFORM INFRASTRUCTURE */}
        {activeTab === 'infrastructure' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">12-Layer Architectural Stack</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                A modular enterprise architecture separating physical asset custody from programmable cryptographic logic.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { layer: 'Layer 1: Physical Asset Depository', tech: 'Vilnius secure custody facilities', desc: 'Dual-control high security vaults with seismographic and biometric access controls.' },
                { layer: 'Layer 2: Gemological Verification', tech: 'SSEF / Gübelin / GIA', desc: 'Standardized laboratory certificates and spectroscopic fingerprint records.' },
                { layer: 'Layer 3: Valuation Ledger', tech: 'Consensus Valuation Oracle', desc: 'Multi-party appraisal aggregation incorporating Sotheby\'s and Christie\'s comps.' },
                { layer: 'Layer 4: Custodial Integration API', tech: 'UAB GemVault Capital & UAB GemVault Capital APIs', desc: 'Real-time inventory reconciliation and vault entry/exit telemetry hooks.' },
                { layer: 'Layer 5: Digital Asset Passport', tech: 'IPFS / Arweave / Merkle Trees', desc: 'Decentralized permanent storage of gemological reports and micro-CT tomographies.' },
                { layer: 'Layer 6: Tokenization Engine', tech: 'ERC-3643 Standard', desc: 'Identity-gated security token smart contracts compliant with Lithuanian digital-asset law.' },
                { layer: 'Layer 7: Proof of Reserves Oracle', tech: 'Chainlink PoR Networks', desc: 'Decentralized cryptographic verification of 100% physical asset backing.' },
                { layer: 'Layer 8: Compliance & Identity', tech: 'On-Chain KYC / KYB Whitelisting', desc: 'ERC-3643 claim topics enforcing jurisdictional and sanctions eligibility.' },
                { layer: 'Layer 9: Participant Portal', tech: 'React / Web3 / Ethers.js', desc: 'Intuitive investor interface for portfolio monitoring, transfers, and voting.' },
                { layer: 'Layer 10: Physical Redemption Protocol', tech: 'Burn & Release Smart Contracts', desc: 'Irreversible token burning triggering automated physical release orders.' },
                { layer: 'Layer 11: Enterprise REST / GraphQL APIs', tech: 'Subgraphs & Webhooks', desc: 'Direct B2B integration endpoints for asset originators and private banks.' },
                { layer: 'Layer 12: Independent Financial Audit', tech: 'Big 4 Annual Attestation', desc: 'Comprehensive financial, regulatory, and inventory balance sheet audits.' }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                  <span className="text-[10px] font-mono text-[#E5B54E] uppercase font-bold">{item.tech}</span>
                  <h3 className="font-serif text-base font-bold text-white">{item.layer}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. GEMSTONE TOKENIZATION */}
        {activeTab === 'tokenization' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Transforming Physical Gemstones into Digital Infrastructure</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                How Lithuanian digital-asset ledger-based securities legally represent underlying physical assets without synthetic counterparty risk.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-4 text-xs text-slate-300 leading-relaxed">
                <h3 className="font-serif text-lg font-bold text-white">ERC-3643 Permissioned Standard</h3>
                <p>
                  Unlike standard ERC-20 or ERC-721 tokens which can be transferred to any arbitrary wallet address, GemReserve tokens utilize the ERC-3643 protocol (T-REX).
                </p>
                <p>
                  Every token transfer executes an automated on-chain compliance check verifying that both sender and receiver hold valid, non-expired KYC/KYB identity claims.
                </p>
                <div className="p-4 rounded-xl bg-black/60 border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
                  <div>// Smart Contract Transfer Hook Verification</div>
                  <div className="text-emerald-400">isTransferCompliant(from, to, value) == TRUE</div>
                  <div className="text-[#E5B54E]">identityRegistry.hasClaim(to, CLAIM_KYC_APPROVED)</div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">Token Lifecycle States</h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-200">1. Pre-Mint / Depository Ingestion</span>
                    <span className="px-2 py-0.5 rounded bg-amber-950 text-[#E5B54E] text-[10px]">Pending Lab Attestation</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-200">2. Minted & Vault Anchored</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px]">100% PoR Backed</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-200">3. Active Trading & Custody</span>
                    <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-400 text-[10px]">Permissioned ERC-3643</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-200">4. Burn on Physical Redemption</span>
                    <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-400 text-[10px]">Irreversible Supply Reduction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. TECHNOLOGY ARCHITECTURE */}
        {activeTab === 'technology' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">The Technology Powering Gemstone Tokenization</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Decentralized oracles, high-frequency cryptographic state trees, and enterprise API interfaces.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">Merkle Tree Ledger</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every gemstone's serial number, carat weight, color grade, and lab certificate hash forms a leaf in a cryptographic Merkle tree published to the Ethereum blockchain.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">Chainlink PoR Oracles</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Decentralized oracle networks continuously query depository inventory data to ensure smart contract token supply never exceeds physical vault holdings.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#141620] border border-slate-800 flex items-center justify-center text-[#E5B54E]">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-white text-base">REST & Webhook APIs</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Institutional partners integrate directly with our JSON API endpoints for programmatic custody reconciliation, passport inspection, and compliance checking.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. INDEPENDENT VERIFICATION */}
        {activeTab === 'verification' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Trust Is Built Before an Asset Is Tokenized</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Rigorous gemological verification protocols in partnership with SSEF, Gübelin, and GIA.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <span className="px-2.5 py-1 rounded bg-[#E5B54E]/20 text-[#E5B54E] text-[10px] font-mono font-bold">VILNIUS, LITHUANIA</span>
                <h3 className="font-serif text-lg font-bold text-white">SSEF Lithuanian Gemmological Institute</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Specialized in master colored gemstone origin identification, laser ablation trace element analysis, and pearl radiography.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <span className="px-2.5 py-1 rounded bg-[#E5B54E]/20 text-[#E5B54E] text-[10px] font-mono font-bold">VILNIUS, LITHUANIA</span>
                <h3 className="font-serif text-lg font-bold text-white">Gübelin Gem Lab</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  World standard in emerald origin determination, treatment classification, and proprietary Gemtelligence AI color analysis.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <span className="px-2.5 py-1 rounded bg-[#E5B54E]/20 text-[#E5B54E] text-[10px] font-mono font-bold">CARLSBAD / NEW YORK</span>
                <h3 className="font-serif text-lg font-bold text-white">Gemological Institute of America (GIA)</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Creator of the 4Cs grading system and undisputed authority in colored diamond and fine opal origin verification.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 6. CUSTODY & VAULT STRUCTURE */}
        {activeTab === 'custody' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Secure. Controlled. Auditable.</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Institutional-grade physical custody across Vilnius Lithuanian secure custodys.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">GemVault Capital Vilnius secure custody facility Depository</h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <p>• Operated by UAB GemVault Capital High Security Vaults.</p>
                  <p>• Segregated individual safe-deposit boxes for each registered asset.</p>
                  <p>• 24/7 biometric and seismic perimeter sensors with direct police linkage.</p>
                  <p>• 100% full-value replacement insurance underwritten by Lloyd's of London.</p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">GemVault Capital Vilnius secure custody facility (Ports Francs)</h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <p>• Operated by UAB GemVault Capital International Security.</p>
                  <p>• Lithuanian Federal Customs oversight in duty-free bonded storage.</p>
                  <p>• Temperature and humidity micro-controlled rooms for organic gems.</p>
                  <p>• Independent quarterly dual-control physical audit inspections.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. PROOF OF RESERVES */}
        {activeTab === 'proof-of-reserves' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Transparent. Verifiable. On-Chain.</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Real-time cryptographic reconciliation proving 100% 1:1 physical backing.
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500">TOTAL ASSETS IN VAULT</span>
                  <div className="font-serif text-2xl font-bold text-white">10 Gemstones</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500">TOTAL VAULT VALUATION</span>
                  <div className="font-serif text-2xl font-bold text-[#E5B54E]">$14,390,000</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500">RESERVE COVERAGE</span>
                  <div className="font-serif text-2xl font-bold text-emerald-400">100.00%</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500">ORACLE STATUS</span>
                  <div className="font-serif text-2xl font-bold text-emerald-400 flex items-center gap-1">
                    <Check className="w-5 h-5" /> Live Attested
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={onOpenVerifier}
                  className="px-6 py-3 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer"
                >
                  Verify Merkle Tree Proof
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 8. PHYSICAL REDEMPTION */}
        {activeTab === 'redemption' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">From Digital Ownership to Physical Gemstone</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Exercise your physical redemption rights at any time to take direct custody of your underlying gemstone.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { step: '1', title: 'Submit Redemption Request', desc: 'Connect your whitelisted wallet and specify the target gemstone for physical settlement.' },
                { step: '2', title: 'Identity & Customs Check', desc: 'Confirm delivery address, destination customs clearance protocols, and identity verification.' },
                { step: '3', title: 'Smart Contract Token Burn', desc: 'Tokens are irrevocably burned on-chain, permanently decreasing the total supply.' },
                { step: '4', title: 'secure custody facility Custody Release', desc: 'Dual-authorized release order issued to UAB GemVault Capital or UAB GemVault Capital Lithuanian secure custody.' },
                { step: '5', title: 'Armored Insured Shipping', desc: 'Direct door-to-door courier dispatch via armored transport with 100% full-value insurance coverage.' },
                { step: '6', title: 'Physical Handover & Signing', desc: 'Receive your natural gemstone alongside the original SSEF, Gübelin, or GIA laboratory certificates.' }
              ].map(s => (
                <div key={s.step} className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                  <div className="w-8 h-8 rounded-full bg-[#E5B54E]/20 text-[#E5B54E] font-mono font-bold flex items-center justify-center text-xs">
                    {s.step}
                  </div>
                  <h3 className="font-serif font-bold text-white text-base">{s.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center pt-4">
              <button
                onClick={() => onNavigate('/portal/redemption')}
                className="px-8 py-3.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer"
              >
                Access Redemption Portal
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
