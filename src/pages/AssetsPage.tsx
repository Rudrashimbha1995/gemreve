import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Gem, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  SlidersHorizontal,
  Lock,
  FileCheck2,
  QrCode,
  Layers,
  ChevronRight,
  TrendingUp,
  Download,
  Check
} from 'lucide-react';
import { CANONICAL_GEMSTONES, CanonicalGemstone } from '../data/canonicalGemstones';
import { getGemstoneAssetImage } from '../data/gemstoneAssetImages';
import { IndividualGemstoneView } from '../components/IndividualGemstoneView';

interface AssetsPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
  onInitiateRedemption: (gemstone: CanonicalGemstone) => void;
}

export const AssetsPage: React.FC<AssetsPageProps> = ({
  currentSubroute = 'explore',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier,
  onInitiateRedemption
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLab, setSelectedLab] = useState<string>('All');
  const [selectedGemstoneForPassport, setSelectedGemstoneForPassport] = useState<CanonicalGemstone>(CANONICAL_GEMSTONES[0]);

  // Check if current subroute matches an individual gemstone slug
  const matchedGemstone = CANONICAL_GEMSTONES.find(g => g.slug === currentSubroute);

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  if (matchedGemstone) {
    return (
      <IndividualGemstoneView
        gemstone={matchedGemstone}
        onNavigate={onNavigate}
        onOpenWaitlist={onOpenWaitlist}
        onOpenCalculator={onOpenCalculator}
        onOpenVerifier={onOpenVerifier}
        onInitiateRedemption={onInitiateRedemption}
      />
    );
  }

  // Filter logic
  const filteredGemstones = CANONICAL_GEMSTONES.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || g.category === selectedCategory;
    const matchesLab = selectedLab === 'All' || g.certificationLab === selectedLab;
    return matchesSearch && matchesCategory && matchesLab;
  });

  const navItems = [
    { id: 'explore', label: 'Explore Gemstones', count: CANONICAL_GEMSTONES.length },
    { id: 'programs', label: 'All Gemstone Programs' },
    { id: 'registry', label: 'Asset Registry Ledger' },
    { id: 'passports', label: 'Digital Asset Passports' }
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
    'explore': {
      eyebrow: 'FLAGSHIP GEMSTONE RESERVES',
      breadcrumb: 'EXPLORE GEMSTONES',
      title: <>Certified Lithuanian Vault <br /><span className="gold-gradient-text">Gemstone Assets</span></>,
      subtitle: 'Browse, inspect, and verify the reference collection of 10 museum-grade loose natural precious gemstones currently held in dual-custodian Lithuanian secure custody storage, certified by SSEF, Gübelin, and GIA.',
      image: '/explore-gemstone-assets/imagery/open-vault-gem-collection-3840x2160.png',
      fallbackImage: '/explore-gemstone-assets/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Flagship Gemstone Reserves',
      primaryBtn: { text: 'Reserve Allocation (20% Off)', action: onOpenWaitlist },
      secondaryBtn: { text: 'Discount Calculator', action: onOpenCalculator },
      bullets: ['10 Reference Gemstones', '$75.3M Total Valuation', '20.0% Early Discount']
    },
    'programs': {
      eyebrow: 'STRUCTURED RESERVE COHORTS',
      breadcrumb: 'GEMSTONE PROGRAMS',
      title: <>Curated Program Suites <br /><span className="gold-gradient-text">& Reserve Cohorts</span></>,
      subtitle: 'Explore structured asset cohorts spanning the Heritage Ruby Collection, Imperial Sapphire Suite, Muzo Emerald Vault, and Ultra-Rare Diamond Reserves.',
      image: '/all-gemstone-programs/imagery/camera-certificate-ruby-3840x2160.png',
      fallbackImage: '/all-gemstone-programs/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Structured Gemstone Program Suites',
      primaryBtn: { text: 'Apply for Program Allocation', action: onOpenWaitlist },
      secondaryBtn: { text: 'Calculate Portfolio Discount', action: onOpenCalculator },
      bullets: ['Curated Suites', 'Segregated Vaulting', 'Direct 1:1 Redemption']
    },
    'registry': {
      eyebrow: 'ON-CHAIN PHYSICAL ASSET LEDGER',
      breadcrumb: 'ASSET REGISTRY LEDGER',
      title: <>Vault Asset Registry & <br /><span className="gold-gradient-text">Physical Ledger Records</span></>,
      subtitle: 'Immutable cryptographic ledger recording safe-deposit box allocations, Lloyd\'s insurance certificates, weight verifications, and on-chain token ID mappings for all vaulted gemstones.',
      image: '/asset-registry/imagery/emerald-record-3840x2160.png',
      fallbackImage: '/asset-registry/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Vault Asset Registry and Physical Ledger',
      primaryBtn: { text: 'Verify Physical Ledger', action: onOpenVerifier },
      secondaryBtn: { text: 'Request Allocation', action: onOpenWaitlist },
      bullets: ['Dual-Custodian secure custody facilities', '100% Lloyd\'s Specie Policy', 'Merkle Leaf Audited']
    },
    'passports': {
      eyebrow: 'DIGITAL IDENTITY CONTAINERS',
      breadcrumb: 'DIGITAL ASSET PASSPORTS',
      title: <>Cryptographic Digital <br /><span className="gold-gradient-text">Asset Passports</span></>,
      subtitle: 'Interactive cryptographic identity containers binding certified SSEF/Gübelin laboratory PDFs, spectroscopic Raman fingerprints, and ERC-3643 smart contract tokens.',
      image: '/digital-asset-passports/imagery/emerald-record-3840x2160.png',
      fallbackImage: '/digital-asset-passports/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Digital Gemstone Passports',
      primaryBtn: { text: 'Verify Passport Hashes', action: onOpenVerifier },
      secondaryBtn: { text: 'Join Early Cohort', action: onOpenWaitlist },
      bullets: ['ERC-3643 Identity Linked', 'SSEF & Gübelin PDFs', 'Spectroscopic Fingerprints']
    }
  };

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['explore'];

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
                <img src="/explore-gemstone-assets/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/assets/explore')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  ASSETS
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
                  onNavigate(`/assets/${item.id}`);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === item.id || (item.id === 'explore' && activeTab === 'individual')
                    ? 'bg-[#E5B54E] text-black font-bold shadow-[0_0_15px_rgba(229,181,78,0.3)]'
                    : 'bg-[#10121A] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${activeTab === item.id ? 'bg-black text-[#E5B54E]' : 'bg-slate-800 text-slate-300'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        {/* 1. EXPLORE GEMSTONES (GALLERY & FILTERS) */}
        {(activeTab === 'explore' || activeTab === 'individual') && (
          <div className="space-y-8">
            
            {/* Filter Bar */}
            <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                
                {/* Search input */}
                <div className="md:col-span-6 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by gemstone name, ID (e.g. GR-RB-00109), or origin..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#E5B54E]"
                  />
                </div>

                {/* Category Select */}
                <div className="md:col-span-3">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-[#E5B54E] cursor-pointer"
                  >
                    <option value="All">All Gemstone Types</option>
                    <option value="Ruby">Ruby</option>
                    <option value="Emerald">Emerald</option>
                    <option value="Sapphire">Blue Sapphire</option>
                    <option value="Padparadscha">Padparadscha</option>
                    <option value="Diamond">Pink Diamond</option>
                    <option value="Alexandrite">Alexandrite</option>
                    <option value="Opal">Black Opal</option>
                    <option value="Spinel">Spinel</option>
                    <option value="Aquamarine">Aquamarine</option>
                    <option value="Garnet">Garnet Collection</option>
                  </select>
                </div>

                {/* Lab Select */}
                <div className="md:col-span-3">
                  <select
                    value={selectedLab}
                    onChange={(e) => setSelectedLab(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 focus:outline-none focus:border-[#E5B54E] cursor-pointer"
                  >
                    <option value="All">All Certifying Labs</option>
                    <option value="SSEF">SSEF (Basel)</option>
                    <option value="Gübelin">Gübelin (Lucerne)</option>
                    <option value="GIA">GIA (Carlsbad/NY)</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Gemstones Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGemstones.map(gem => (
                <div
                  key={gem.id}
                  onClick={() => onNavigate(`/assets/${gem.slug}`)}
                  className="rounded-2xl bg-[#0B0D13] border border-slate-800 hover:border-[#E5B54E]/60 p-5 space-y-4 transition-all duration-300 cursor-pointer group shadow-xl flex flex-col justify-between"
                >
                  <div>
                    {/* Image */}
                    <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-black border border-slate-800 mb-4">
                      <img
                        src={getGemstoneAssetImage(gem.slug, gem.imageUrl)}
                        alt={gem.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-[#E5B54E]/50 text-[#E5B54E] text-[10px] font-mono font-semibold">
                        {gem.id}
                      </div>
                      <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-emerald-950/80 backdrop-blur-md border border-emerald-500/50 text-emerald-400 text-[10px] font-mono flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>{gem.certificationLab}</span>
                      </div>
                      <div className="absolute bottom-2 left-2 right-2 p-2 rounded-lg bg-black/80 backdrop-blur-md border border-slate-800 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-300">{gem.origin.split(',')[0]}</span>
                        <span className="text-[#E5B54E] font-bold">{gem.carat} ct</span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-[#E5B54E] font-bold uppercase tracking-wider">
                        {gem.category} • {gem.colorGrade.split('(')[0]}
                      </div>
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#E5B54E] transition-colors leading-snug">
                        {gem.name}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                        {gem.description}
                      </p>
                    </div>
                  </div>

                  {/* Valuation & Action */}
                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 block">APPRAISED VALUE</span>
                        <span className="font-serif text-lg font-bold text-white">
                          ${gem.appraisedValuationUsd.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-emerald-400 block">20% PRE-LAUNCH</span>
                        <span className="font-serif text-sm font-bold text-emerald-400">
                          ${gem.discountPriceUsd.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(`/assets/${gem.slug}`);
                        }}
                        className="py-2 px-3 rounded-md bg-[#12141E] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold tracking-wide transition-colors text-center"
                      >
                        Inspect Specs
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenWaitlist();
                        }}
                        className="py-2 px-3 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wide transition-colors text-center"
                      >
                        Reserve Tranche
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* 2. ALL GEMSTONE PROGRAMS */}
        {activeTab === 'programs' && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#E5B54E]">All Gemstone Asset Programs</h2>
              <p className="text-xs text-slate-300">Structured investment tiers covering the Big Four precious colored gemstones and phenomenal collector mineral varieties.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'The Royal Corundum Suite (Ruby & Sapphire)', assets: 'Burmese Ruby, Ceylon Blue Sapphire, Padparadscha Sapphire', totalValuation: '$3,990,000 USD', desc: 'Unheated corundum specimens exhibiting exceptional chromium and iron trace element purity.' },
                { title: 'The Imperial Beryl Suite (Emerald & Aquamarine)', assets: 'Muzo Colombian Emerald, Santa Maria Aquamarine', totalValuation: '$1,760,000 USD', desc: 'Hydrothermal beryl crystals displaying legendary saturated color origins with verified low-enhancement.' },
                { title: 'The Phenomenal & Diamond Masterworks', assets: 'Argyle Pink Diamond, Ural Alexandrite, Lightning Ridge Black Opal', totalValuation: '$7,230,000 USD', desc: 'Ultra-rare optical phenomenon gemstones including 100% color-change chrysoberyl and closed-mine Argyle diamonds.' },
                { title: 'The Pure Crystal Suite (Spinel & Green Garnet)', assets: 'Mahenge Neon Spinel, Tsavorite & Demantoid Master Collection', totalValuation: '$1,010,000 USD', desc: 'Singly refractive natural crystals requiring zero thermal enhancement with extreme refractive brilliance.' }
              ].map((prog, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
                  <div className="text-[10px] font-mono text-[#E5B54E] uppercase font-bold">PROGRAM TIER {idx + 1}</div>
                  <h3 className="font-serif text-lg font-bold text-white">{prog.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{prog.desc}</p>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono">
                    <span className="text-slate-400 block text-[10px]">TOTAL PROGRAM POOL</span>
                    <span className="text-[#E5B54E] font-bold text-sm">{prog.totalValuation}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="w-full py-2 rounded-md bg-[#12141E] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                  >
                    View Program Assets →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. ASSET REGISTRY LEDGER */}
        {activeTab === 'registry' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-white">Canonical Asset Registry</h2>
                <p className="text-xs text-slate-400">Verifiable live state ledger of every registered precious gemstone holding.</p>
              </div>
              <button
                onClick={onOpenVerifier}
                className="px-4 py-2 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify Merkle Root</span>
              </button>
            </div>

            {/* Responsive Table */}
            <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 overflow-x-auto shadow-2xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0E1017] text-slate-400 border-b border-slate-800 font-mono text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Asset ID</th>
                    <th className="py-3.5 px-4">Gemstone Name</th>
                    <th className="py-3.5 px-4">Weight</th>
                    <th className="py-3.5 px-4">Laboratory Cert</th>
                    <th className="py-3.5 px-4">Vault Location</th>
                    <th className="py-3.5 px-4 text-right">Appraised Valuation</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {CANONICAL_GEMSTONES.map(gem => (
                    <tr key={gem.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#E5B54E]">{gem.id}</td>
                      <td className="py-3.5 px-4 font-serif font-bold text-white">{gem.name}</td>
                      <td className="py-3.5 px-4 font-mono">{gem.carat} ct</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                          {gem.certificationLab} #{gem.certNumber.split('-')[1] || gem.certNumber}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{gem.vaultLocation.split('(')[0]}</td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                        ${gem.appraisedValuationUsd.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono">
                          Vaulted 100%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onNavigate(`/assets/${gem.slug}`)}
                          className="text-[#E5B54E] hover:underline font-semibold cursor-pointer"
                        >
                          View Asset →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. DIGITAL ASSET PASSPORTS */}
        {activeTab === 'passports' && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#E5B54E]">Interactive Digital Asset Passport Viewer</h2>
              <p className="text-xs text-slate-300">Select any vaulted gemstone to inspect its on-chain cryptographic passport identity container.</p>
            </div>

            {/* Passport Selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {CANONICAL_GEMSTONES.map(gem => (
                <button
                  key={gem.id}
                  onClick={() => setSelectedGemstoneForPassport(gem)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap cursor-pointer transition-all ${
                    selectedGemstoneForPassport.id === gem.id
                      ? 'bg-[#E5B54E] text-black font-bold'
                      : 'bg-[#0E1017] border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {gem.id} ({gem.category})
                </button>
              ))}
            </div>

            {/* Passport Card View */}
            <div className="rounded-2xl bg-[#0B0D13] border border-[#C59B27]/50 p-6 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                <div className="lg:col-span-4 aspect-square rounded-xl overflow-hidden bg-black border border-slate-800">
                  <img
                    src={getGemstoneAssetImage(selectedGemstoneForPassport.slug, selectedGemstoneForPassport.imageUrl)}
                    alt={selectedGemstoneForPassport.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[10px] font-mono text-[#E5B54E] font-bold">DIGITAL ASSET PASSPORT CONTAINER</div>
                      <h3 className="font-serif text-2xl font-bold text-white">{selectedGemstoneForPassport.name}</h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-mono">
                      ERC-3643 Minted
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">CARAT</span>
                      <span className="text-white font-bold">{selectedGemstoneForPassport.carat} ct</span>
                    </div>
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">LAB CERT</span>
                      <span className="text-white font-bold">{selectedGemstoneForPassport.certificationLab}</span>
                    </div>
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">VALUATION</span>
                      <span className="text-white font-bold">${selectedGemstoneForPassport.appraisedValuationUsd.toLocaleString()}</span>
                    </div>
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px]">VAULT</span>
                      <span className="text-white font-bold">GemVault Capital Vilnius / GemVault Capital Vilnius</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-black border border-slate-800 font-mono text-[11px] text-slate-400 truncate">
                    <span className="text-slate-500">Merkle Leaf: </span>
                    <span className="text-[#E5B54E]">{selectedGemstoneForPassport.merkleLeafHash}</span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => onNavigate(`/assets/${selectedGemstoneForPassport.slug}`)}
                      className="px-5 py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer"
                    >
                      View Full Evidence Dossier
                    </button>
                    <button
                      onClick={onOpenVerifier}
                      className="px-5 py-2.5 rounded-md bg-[#12141E] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                    >
                      Verify On-Chain Hash
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
