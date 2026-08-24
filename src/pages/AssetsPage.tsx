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
import { CANONICAL_GEMSTONES, CanonicalGemstone, NATURAL_ROUGH_PROGRAM_SLUGS } from '../data/canonicalGemstones';
import { getGemstoneAssetImage } from '../data/gemstoneAssetImages';
import { GemstoneProfilePage } from '../components/GemstoneProfilePage';

interface AssetsPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
  onInitiateRedemption: (gemstone: CanonicalGemstone) => void;
}

export const AssetsPage: React.FC<AssetsPageProps> = ({
  currentSubroute = 'programs',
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
      <GemstoneProfilePage
        gemstone={matchedGemstone}
        onNavigate={onNavigate}
        onOpenWaitlist={onOpenWaitlist}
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
    { id: 'programs', label: 'All Gemstone Programs' },
    { id: 'registry', label: 'Asset Registry' },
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

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['programs'];
  const gemstoneProgramRoutes: Record<string, string> = {
    RUBY: 'burmese-ruby',
    'BLUE SAPPHIRE': 'blue-sapphire',
    EMERALD: 'colombian-emerald',
    DIAMOND: 'pink-diamond',
    'PINK SAPPHIRE': 'pink-sapphire',
    'YELLOW SAPPHIRE': 'yellow-sapphire',
    AMETHYST: 'amethyst',
    AQUAMARINE: 'aquamarine',
    SPINEL: 'spinel',
    'TSAVORITE GARNET': 'tsavorite-garnet'
  };
  const naturalPrograms = NATURAL_ROUGH_PROGRAM_SLUGS
    .map(slug => CANONICAL_GEMSTONES.find(gemstone => gemstone.slug === slug))
    .filter(Boolean) as CanonicalGemstone[];
  const polishedPrograms = ['burmese-ruby', 'aquamarine', 'peridot', 'tourmaline']
    .map(slug => CANONICAL_GEMSTONES.find(gemstone => gemstone.slug === slug))
    .filter(Boolean) as CanonicalGemstone[];

  return (
    <div className="min-h-screen bg-black text-slate-100 font-sans pb-24 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3]">
      
      {activeTab !== 'programs' && activeTab !== 'registry' && activeTab !== 'passports' && (
        <>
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
                <img src="/explore-gemstone-assets/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/assets/programs')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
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
      {activeTab !== 'programs' && activeTab !== 'registry' && activeTab !== 'passports' && <div className="sticky top-16 sm:top-18 z-30 bg-[#0A0C12]/95 backdrop-blur-md border-b border-slate-800 shadow-md">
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
                  activeTab === item.id || (item.id === 'programs' && activeTab === 'individual')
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
      </div>}
        </>
      )}

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${activeTab === 'registry' || activeTab === 'programs' || activeTab === 'passports' ? 'pt-0' : 'pt-10'}`}>

        {/* Gemstone gallery and filters */}
        {activeTab === 'individual' && (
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
          <div className="space-y-5 pb-8 text-[#eee8dc]">
            <section className="programs-page-hero relative min-h-[380px] overflow-hidden bg-black px-1 py-5 sm:py-7">
              <div className="absolute inset-y-0 right-0 w-full opacity-60 sm:w-[72%] lg:w-[62%]">
                <picture>
                  <source media="(min-width: 1280px)" srcSet="/all-gemstone-programs/hero/desktop-3840x2160.png" />
                  <source media="(min-width: 768px)" srcSet="/all-gemstone-programs/hero/tablet-landscape-2732x2048.png" />
                  <source media="(max-width: 767px)" srcSet="/all-gemstone-programs/hero/mobile-2160x3840.png" />
                  <img src="/all-gemstone-programs/hero/desktop-3840x2160.png" alt="Gemstone programs vault" className="h-full min-h-[380px] w-full object-cover object-right" />
                </picture>
              </div>
              <div className="absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-black via-black/90 to-transparent sm:w-[62%] lg:w-[52%]" />
              <div className="absolute inset-y-0 right-0 z-[1] w-[24%] bg-gradient-to-l from-black/80 to-transparent" />
              <div className="relative z-10 min-h-[360px] max-w-[590px] py-3 sm:py-8">
                <div className="mb-6 text-[11px] text-[#f2a716]">HOME <span className="ml-2 text-[#ddd]">›</span> <span className="ml-2">ASSETS</span> <span className="ml-2 text-[#ddd]">›</span> <span className="ml-2 text-[#ddd]">ALL GEMSTONE PROGRAMS</span></div>
                <h1 className="font-serif text-4xl font-medium leading-[1.04] text-[#f4eee5] sm:text-5xl lg:text-[51px]">All <em className="not-italic text-[#e7a11b]">Gemstone</em> Programs</h1>
                <p className="mt-4 text-[11px] tracking-[0.08em] text-[#e6a31b]">RARE BY NATURE. VERIFIED BY SCIENCE. BACKED BY REAL ASSETS.</p>
                <p className="mt-3 max-w-[590px] text-[12px] leading-[1.65] text-[#e1ddd5] sm:text-[14px]">Discover our complete suite of tokenized gemstone programs. Every gemstone is 100% backed by real, physical assets securely vaulted and independently verified. Choose from the world's most desirable gemstones, each tokenized for true ownership, liquidity and global accessibility.</p>
              </div>
            </section>

            <section className="grid grid-cols-1 overflow-hidden rounded-md border border-[#744908] bg-[#061118] md:grid-cols-2 lg:grid-cols-3">
              {[
                ['feature-backed-diamond.svg', '100% BACKED', 'Every token is backed by real, physical gemstones.'],
                ['feature-verified-shield.svg', 'INDEPENDENTLY VERIFIED', 'Gemological reports from leading laboratories and auditors.'],
                ['feature-liquid-globe.svg', 'LIQUID & BORDERLESS', 'Own, trade and transfer tokenized gemstones anywhere.'],
                ['feature-redeem-cycle.svg', 'REDEEMABLE', 'Redeem your gemstone and receive the physical asset you own.'],
                ['feature-vault-lock.svg', 'SECURE VAULTS', 'Institution-grade vaults with monitoring and insurance.'],
                ['program-certificate.svg', 'TRANSPARENT', 'On-chain data, digital passports and a full audit trail.']
              ].map(([icon, title, text]) => (
                <div key={title} className="home-box-line relative flex min-h-[106px] items-center gap-3 border-[#5d3b0c] px-4 py-3 text-left">
                  <img src={`/all-gemstone-programs/icons/scalable-svg/${icon}`} alt="" className="h-9 w-9 shrink-0 object-contain" />
                  <div><h2 className="text-[10px] font-medium text-[#f0a819]">{title}</h2><p className="mt-1 text-[10px] leading-[1.45] text-[#ddd]">{text}</p></div>
                </div>
              ))}
            </section>

            <h2 className="my-2 flex items-center gap-3 text-center font-serif text-[20px] font-medium text-[#e7a01a]"><span className="home-heading-line" /><span className="shrink-0 bg-black px-1">OUR GEMSTONE PROGRAMS</span><span className="home-heading-line home-heading-line-right" /></h2>

            <div className="mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#e5a51a]">Core Gemstone Programs</div>

            <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {[...polishedPrograms, ...naturalPrograms].map((gemstone) => {
                const polishedFolder = { 'burmese-ruby': 'ruby', aquamarine: 'aquamarine', peridot: 'peridot', tourmaline: 'tourmaline' }[gemstone.slug];
                const folder = polishedFolder || (gemstone.slug === 'charoite' ? 'natural-raw-charoite' : gemstone.slug === 'alexandrite' ? 'natural-rough-alexandrite' : gemstone.slug === 'rutilated-quartz' ? 'natural-rough-rutilated-quartz' : gemstone.slug);
                const image = polishedFolder ? (gemstone.slug === 'aquamarine' ? 'details-aquamarine-square.png' : 'about-gem-lineup.png') : gemstone.slug === 'alexandrite' ? 'daylight-green-alexandrite-2048x2048.png' : 'about-rough-lineup.png';
                const icon = folder === 'aquamarine' ? '/aquamarine/icons/scalable-svg/investment-scarcity-sunburst.svg' : `/${folder}/icons/scalable-svg/faceted-gem.svg`;
                return (
                    <article key={gemstone.slug} onClick={() => onNavigate(`/assets/${gemstone.slug}`)} className="home-box-line relative flex min-h-[320px] cursor-pointer flex-col rounded-md border border-[#714709] bg-gradient-to-br from-[#0a181e] to-[#030c10] p-3 text-left transition hover:border-[#e6a31b]">
                    <div className="grid min-h-[125px] grid-cols-[78px_1fr] gap-2"><img src={`/${folder}/imagery/${image}`} alt={gemstone.name} className="h-[105px] w-full object-contain" /><div><img src={icon} alt="" className="mb-1 h-6 w-6" /><h3 className="font-serif text-[13px] font-semibold text-[#f3eee7]">{gemstone.name}</h3><div className="mt-1 text-[9px] leading-[1.45] text-[#e5a51a]">{gemstone.tagline}</div><p className="mt-2 text-[9px] leading-[1.5] text-[#d2cdc5]">{gemstone.description}</p></div></div>
                    <div className="mt-2 border-t border-[#273136] text-[9px] text-[#bbb]"><div className="flex justify-between border-b border-[#172126] py-1.5"><span>Origin</span><strong className="font-normal text-[#e1ddd7]">{gemstone.origin}</strong></div><div className="flex justify-between border-b border-[#172126] py-1.5"><span>Form</span><strong className="font-normal text-[#e1ddd7]">{gemstone.cutShape}</strong></div><div className="flex justify-between py-1.5"><span>Certification</span><strong className="font-normal text-[#e1ddd7]">{gemstone.certificationLab}</strong></div></div>
                    <button type="button" onClick={(event) => { event.stopPropagation(); onNavigate(`/assets/${gemstone.slug}`); }} className="mt-auto block w-full rounded border border-[#b46b08] bg-[#081116] py-1.5 text-center text-[10px] text-[#efa918]">VIEW PROGRAM</button>
                  </article>
                );
              })}
              {false && [
                ['gem-ruby-2048x2048.png', 'RUBY', 'The King of Gemstones', 'Symbol of passion, power and vitality.', 'Mozambique / Myanmar', '9 Mohs', '0.50 - 10+ ct'],
                ['gem-sapphire-2048x2048.png', 'BLUE SAPPHIRE', 'Wisdom, Loyalty, Nobility.', 'Exceptional blue sapphires from Sri Lanka and Madagascar.', 'Sri Lanka / Madagascar', '9 Mohs', '0.50 - 10+ ct'],
                ['gem-emerald-2048x2048.png', 'EMERALD', 'Growth, Renewal, Legacy.', 'Premium emeralds from Zambia and Colombia.', 'Zambia / Colombia', '7.5 - 8 Mohs', '0.50 - 8+ ct'],
                ['gem-diamond-2048x2048.png', 'DIAMOND', 'Eternity, Strength, Purity.', 'Certified natural diamonds with excellent cut.', 'Global', '10 Mohs', '0.30 - 10+ ct'],
                ['gem-pink-sapphire-2048x2048.png', 'PINK SAPPHIRE', 'Love, Compassion, Grace.', 'Rare pink sapphires from Madagascar and Tanzania.', 'Madagascar / Tanzania', '9 Mohs', '0.50 - 8+ ct'],
                ['gem-yellow-sapphire-2048x2048.png', 'YELLOW SAPPHIRE', 'Prosperity, Energy, Joy.', 'Vibrant yellow sapphires from Thailand and Madagascar.', 'Thailand / Madagascar', '9 Mohs', '0.50 - 8+ ct'],
                ['gem-amethyst-2048x2048.png', 'AMETHYST', 'Calm, Clarity, Protection.', 'Fine amethysts from Brazil and Uruguay.', 'Brazil / Uruguay', '7 Mohs', '1.00 - 20+ ct'],
                ['gem-aquamarine-2048x2048.png', 'AQUAMARINE', 'Tranquility, Courage, Clarity.', 'Premium aquamarines from Brazil and Mozambique.', 'Brazil / Mozambique', '7.5 - 8 Mohs', '1.00 - 20+ ct'],
                ['gem-spinel-2048x2048.png', 'SPINEL', 'Vitality, Endurance, Renewal.', 'Exceptional spinels from Tanzania and Myanmar.', 'Tanzania / Myanmar', '8 Mohs', '0.50 - 8+ ct'],
                ['gem-tsavorite-2048x2048.png', 'TSAVORITE GARNET', 'Abundance, Vibrant, Growth.', 'Rare tsavorites from Kenya with exceptional vibrancy.', 'Kenya', '7 - 7.5 Mohs', '0.50 - 5+ ct']
              ].map(([image, name, tagline, description, origin, hardness, size]) => {
                const slug = gemstoneProgramRoutes[name as string] || 'burmese-ruby';
                return (
                  <article
                    key={name}
                    onClick={() => onNavigate(`/assets/${slug}`)}
                    className="home-box-line relative min-h-[320px] cursor-pointer rounded-md border border-[#714709] bg-gradient-to-br from-[#0a181e] to-[#030c10] p-3 shadow-inner text-left transition hover:border-[#e6a31b]"
                  >
                    <div className="grid min-h-[125px] grid-cols-[78px_1fr] gap-2"><div><img src={`/all-gemstone-programs/imagery/${image}`} alt={name} className="h-[105px] w-full object-contain" /></div><div><h3 className="font-serif text-[13px] font-semibold text-[#f3eee7]"><span className="mr-1 text-[#e6a31b]">♢</span>{name}</h3><div className="mt-1 text-[9px] leading-[1.45] text-[#e5a51a]">{tagline}</div><p className="mt-2 text-[9px] leading-[1.5] text-[#d2cdc5]">{description}</p></div></div>
                    <div className="mt-2 border-t border-[#273136] text-[9px] text-[#bbb]"><div className="flex justify-between border-b border-[#172126] py-1.5"><span>Origin</span><strong className="font-normal text-[#e1ddd7]">{origin}</strong></div><div className="flex justify-between border-b border-[#172126] py-1.5"><span>Hardness</span><strong className="font-normal text-[#e1ddd7]">{hardness}</strong></div><div className="flex justify-between border-b border-[#172126] py-1.5"><span>Typical Size</span><strong className="font-normal text-[#e1ddd7]">{size}</strong></div><div className="flex justify-between py-1.5"><span>Token Standard</span><strong className="font-normal text-[#e1ddd7]">ERC-20</strong></div></div>
                    <button type="button" onClick={(event) => { event.stopPropagation(); onNavigate(`/assets/${slug}`); }} className="mt-2 block w-full rounded border border-[#b46b08] bg-[#081116] py-1.5 text-center text-[10px] text-[#efa918]">VIEW PROGRAM</button>
                  </article>
                );
              })}
            </section>

            <section className="grid grid-cols-1 gap-2 lg:grid-cols-[2.6fr_1fr]">
              <div className="grid overflow-hidden rounded-md border border-[#744908] bg-[#041017] md:grid-cols-2"><div className="min-h-[220px] bg-cover bg-center" style={{ backgroundImage: 'url("/all-gemstone-programs/imagery/camera-certificate-ruby-3840x2160.png")' }} /><div className="p-5"><h2 className="font-serif text-xl font-medium text-[#eca21a]">Every Gemstone. Every Detail. Every Time.</h2><p className="mt-2 text-[11px] leading-[1.6] text-[#d3d0ca]">Each gemstone in our programs is carefully selected, gemologically verified, and securely vaulted. Our Digital Asset Passport provides complete transparency including origin, treatment, weight, images, and certification, all recorded on-chain.</p><div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-[#d8d3ca]">{['Gemological Certificate', 'Weight & Measurements', 'High Resolution Images', 'Treatment Disclosure', 'Origin & Provenance', 'Vault & Insurance Details'].map((item) => <span key={item} className="before:mr-1 before:text-[#efaa18] before:content-['✓']">{item}</span>)}</div></div></div>
              <div className="rounded-md border border-[#744908] bg-[#041017] p-5"><h3 className="font-serif text-[15px] text-[#eca21a]">Program Highlights</h3>{[['highlight-gem-types.svg', '10+', 'Gemstone Programs'], ['highlight-backed-star.svg', '25+', 'Gemstone Types Available'], ['feature-vault-lock.svg', '1,850+', 'Verified Assets in Vaults'], ['highlight-country-pin.svg', '18', 'Countries Served'], ['feature-backed-diamond.svg', '100%', 'Backed by Real Assets']].map(([icon, value, label]) => <div key={label} className="my-3 grid grid-cols-[30px_58px_1fr] items-center"><img src={`/all-gemstone-programs/icons/scalable-svg/${icon}`} alt="" className="h-6 w-6" /><b className="text-lg font-normal text-[#eee]">{value}</b><span className="text-[9px] text-[#c9c6c0]">{label}</span></div>)}</div>
            </section>

            <section className="grid grid-cols-1 items-center gap-4 rounded-md border border-[#744908] bg-gradient-to-r from-[#07151b] to-[#041015] p-5 md:grid-cols-[55px_1.4fr_1.3fr_190px]"><img src="/all-gemstone-programs/icons/scalable-svg/cta-gem-shield.svg" alt="" className="mx-auto h-12 w-12" /><h2 className="font-serif text-2xl font-medium text-[#f2eee7]">Own the World's Most<br />Precious Gemstones</h2><p className="text-[12px] leading-[1.6] text-[#ded9d0]">Join thousands of investors building real wealth with tokenized gemstone assets.</p><button onClick={onOpenWaitlist} className="rounded bg-gradient-to-b from-[#efad34] to-[#b76d0d] px-4 py-3 text-center text-white">Join the Waitlist<span className="mt-1 block text-[9px] text-[#f4eee5]">Early access. Exclusive benefits.</span></button></section>
          </div>
        )}

        {/* 3. ASSET REGISTRY */}
        {activeTab === 'registry' && (
          <div className="registry-page-hero home-reference space-y-6 bg-black pb-8 text-[#f4f2ee]">
            <section className="home-hero relative -mx-4 mb-4 min-h-[390px] overflow-hidden bg-black sm:-mx-6 lg:-mx-8">
              <div className="absolute inset-y-0 right-4 w-[calc(100%-1rem)] sm:right-6 sm:w-[calc(72%+1.5rem)] lg:right-8 lg:w-[calc(62%+2rem)]">
                <picture>
                  <source media="(min-width: 1280px)" srcSet="/asset-registry/hero/desktop-3840x2160.png" />
                  <source media="(min-width: 768px)" srcSet="/asset-registry/hero/tablet-landscape-2732x2048.png" />
                  <source media="(max-width: 767px)" srcSet="/asset-registry/hero/mobile-2160x3840.png" />
                  <img src="/asset-registry/hero/desktop-3840x2160.png" alt="Asset registry gemstone record" className="h-full w-full object-cover object-center opacity-90" />
                </picture>
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[62%] bg-gradient-to-r from-black via-black/90 to-transparent sm:w-[58%] lg:w-[52%]" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[28%] bg-gradient-to-l from-black via-black/80 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 lg:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#e9ad27] uppercase">
                  <button onClick={() => onNavigate('/')} className="hover:text-[#f4d07e]">HOME</button>
                  <span className="text-[#8d6d34]">›</span>
                  <button onClick={() => onNavigate('/assets/programs')} className="hover:text-[#f4d07e]">ASSETS</button>
                  <span className="text-[#8d6d34]">›</span>
                  <span className="text-[#f4f2ee]">ASSET REGISTRY</span>
                </div>
                <h1 className="max-w-[440px] font-serif text-4xl leading-[0.96] text-white sm:text-5xl lg:text-[56px]">
                  Asset <span className="text-[#f0a000]">Registry</span>
                </h1>
                <p className="mt-3 max-w-[420px] text-[13px] text-[#dfd8cf]">
                  Every Asset. Every Detail. On-chain. Verifiable. Permanent.
                </p>
                <p className="mt-4 max-w-[440px] text-[12px] leading-[1.7] text-[#dfe3e4]">
                  The GemReserve Asset Registry is the leading immutable record of every physical gemstone in the ecosystem, linking secure custody, lab verification, blockchain proof, and permanent ownership history.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={onOpenVerifier} className="enterprise-btn-sm !min-w-0 !px-4 !py-2 !text-[11px]">VERIFY LEDGER <span className="arrow">→</span></button>
                  <button onClick={onOpenWaitlist} className="inline-flex items-center justify-center rounded-md border border-[#d8bc77] bg-transparent px-4 py-2 text-[11px] font-bold text-[#d8bc77] transition-colors hover:bg-[#d8bc77]/10">REQUEST ALLOCATION</button>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 overflow-hidden rounded-md border border-[#c37d0d] bg-black md:grid-cols-3 lg:grid-cols-6">
              {[
                ['feature-immutable-shield.svg', 'Immutable Record', 'Every asset record is written on the blockchain and cannot be altered.'],
                ['registry-check.svg', 'Independently Verified', 'Gemological verification by leading laboratories and industry experts.'],
                ['feature-unique-cube.svg', 'Unique Identification', 'Each gemstone has a unique Asset ID for global traceability and authenticity.'],
                ['feature-global-globe.svg', 'Global Access', 'Access verified asset data anytime, anywhere through our public registry.'],
                ['feature-transparency-lock.svg', 'Full Transparency', 'Complete visibility of origin, ownership history and custody status.'],
                ['passport-pdf.svg', 'Trust by Design', 'Built on security, compliance and the highest standards of integrity.']
              ].map(([icon, title, text]) => (
                <div key={title} className="home-box-line relative min-h-[138px] border-[#c37d0d] px-3 py-5 text-center">
                  <img src={`/asset-registry/icons/scalable-svg/${icon}`} alt="" className="mx-auto mb-2 h-10 w-10" />
                  <h2 className="text-[10px] font-medium text-[#f0a000]">{title}</h2>
                  <p className="mx-auto mt-2 max-w-[155px] text-[9px] leading-[1.55] text-[#ddd]">{text}</p>
                </div>
              ))}
            </section>

            <h2 className="my-2 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[#efa00b]">
              <span className="home-heading-line home-heading-line-left" aria-hidden="true" />
              <span className="shrink-0 bg-black px-1">◆ HOW THE ASSET REGISTRY WORKS ◆</span>
              <span className="home-heading-line home-heading-line-right" aria-hidden="true" />
            </h2>

            <section className="grid grid-cols-2 overflow-hidden rounded-md border border-[#704208] bg-[#071116] md:grid-cols-4 lg:grid-cols-7">
              {[
                ['1', 'process-asset-diamond.svg', 'ASSET CREATION', 'A gemstone is selected and physically documented.'],
                ['2', 'process-lab-clipboard.svg', 'LAB VERIFICATION', 'Verified by independent gemological laboratories.'],
                ['3', 'process-digital-camera.svg', 'DIGITAL CAPTURE', 'High-resolution images, measurements and key attributes recorded.'],
                ['4', 'process-registration-cube.svg', 'ON-CHAIN REGISTRATION', 'Asset data is hashed and recorded on the blockchain with a unique Asset ID.'],
                ['5', 'process-custody-institution.svg', 'SECURE CUSTODY', 'The gemstone is stored in insured, high-security vaults.'],
                ['6', 'process-ownership-document.svg', 'OWNERSHIP RECORD', 'Ownership transfers and events are updated on-chain.'],
                ['7', 'process-public-eye.svg', 'PUBLIC VERIFICATION', 'Anyone can verify the authenticity and details of the asset.']
              ].map(([num, image, title, text], index) => (
                <div key={title} className="home-box-line relative min-h-[161px] border-[#4d300d] p-3 text-center">
                  <div className="relative mx-auto mb-2 flex h-[61px] w-12 items-center justify-center">
                    <img src={`/asset-registry/icons/scalable-svg/${image}`} alt="" className="h-full w-full object-contain" />
                    <span className="absolute left-1/2 top-0 inline-flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#f0a000] bg-[#071116] text-[11px] font-medium text-[#f0a000]">{num}</span>
                  </div>
                  <h3 className="text-[11px] font-normal text-[#f0a000]">{title}</h3>
                  <p className="mt-1 text-[10.5px] leading-[1.5] text-[#bbb]">{text}</p>
                </div>
              ))}
            </section>

            <h2 className="my-2 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[#efa00b]">
              <span className="home-heading-line home-heading-line-left" aria-hidden="true" />
              <span className="shrink-0 bg-black px-1">◆ ASSET RECORD EXAMPLE ◆</span>
              <span className="home-heading-line home-heading-line-right" aria-hidden="true" />
            </h2>

            <section className="grid grid-cols-1 gap-5 rounded-md border border-[#704208] bg-[#071116] p-3 lg:grid-cols-[1.05fr_1.7fr_1.25fr]">
              <div className="overflow-hidden rounded-md border border-[#17242a] bg-[#061015]">
                <img
                  src="/asset-registry/imagery/emerald-record-3840x2160.png"
                  alt="Emerald asset record"
                  className="h-[290px] w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/asset-registry/imagery/emerald-record-3840x2160.png';
                  }}
                />
                <div className="p-3 text-center">
                  <button className="enterprise-btn-sm !w-auto !min-w-0 !px-4 !py-2 !text-[10px]">VIEW HIGH-RES IMAGE <span className="arrow">→</span></button>
                </div>
              </div>

              <div className="rounded-md bg-[#071116] p-3">
                {[
                  ['Asset ID', 'GR-EMR-000125'],
                  ['Gemstone Type', 'Emerald'],
                  ['Variety', 'Natural Emerald'],
                  ['Weight', '2.45 ct'],
                  ['Dimensions', '8.21 x 6.45 x 4.12 mm'],
                  ['Shape & Cut', 'Emerald Cut'],
                  ['Color', 'Vivid Green'],
                  ['Clarity', 'Minor Inclusions'],
                  ['Origin', 'Zambia'],
                  ['Treatment', 'Minor Oil'],
                  ['Certificate', 'GRS-2024-EM0125'],
                  ['Lab', 'GRS GemResearch Swisslab®'],
                  ['Date Registered', 'May 12, 2024'],
                  ['Current Status', 'IN VAULT']
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[46%_54%] border-b border-[#1a252a] py-1.5 text-[10px] last:border-b-0">
                    <span className="text-[#ddd]">{label}</span>
                    <span className="text-[#f4f2ee]">{value === 'IN VAULT' ? <span className="inline-block rounded border border-[#4e891c] px-2 py-0.5 text-[10px] font-semibold text-[#76bd2b]">{value}</span> : value}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="rounded-md border border-[#17242a] bg-[#071116] p-3">
                  <h3 className="mb-2 font-serif text-[14px] text-[#f0a000]">BLOCKCHAIN DETAILS</h3>
                  {[
                    ['Blockchain', 'Ethereum'],
                    ['Token Standard', 'ERC-721'],
                    ['Contract Address', '0x7a3b...9c4d2'],
                    ['Token ID', '125'],
                    ['Tx Hash', '0x8f2d...a41b7e'],
                    ['Block Number', '19284567'],
                    ['Date Recorded', 'May 12, 2024 14:32:18 UTC']
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between border-b border-[#172228] py-1 text-[10px] last:border-b-0">
                      <span className="text-[#ddd]">{label}</span>
                      <span className="text-[#f4f2ee]">{value}</span>
                    </div>
                  ))}
                  <button className="mt-3 inline-block w-full rounded-md border border-[#d8bc77] bg-transparent px-3 py-2 text-center text-[10px] font-semibold uppercase text-[#d8bc77]">
                    View on Block Explorer ↗
                  </button>
                </div>

                <div className="rounded-md border border-[#704208] bg-[#071116] p-3">
                  <h3 className="mb-2 font-serif text-[14px] text-[#f0a000]">DIGITAL ASSET PASSPORT</h3>
                  <div className="flex items-center gap-3 text-[10px] text-[#ddd]">
                    <span className="text-4xl text-[#f0a000]">▰</span>
                    <span>Download the full passport including report, metadata, and provenance history.</span>
                  </div>
                  <button className="mt-3 block w-full rounded bg-[#d18b1d] px-3 py-2 text-center text-[10px] font-semibold uppercase text-[#071016]">
                    Download Passport
                  </button>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 overflow-hidden rounded-md border border-[#704208] bg-[#071116] md:grid-cols-3">
              <div className="home-box-line relative border-[#4c2e0c] p-4">
                <h3 className="mb-3 text-center font-serif text-[15px] font-normal text-[#f0a000]">WHAT YOU CAN ACCESS</h3>
                {['Complete gemstone details and specifications', 'Gemological certificates and reports', 'High-resolution images and 360° views', 'Origin and provenance information', 'Treatment and enhancement disclosures', 'Custody and vault location', 'Ownership history and transfer events', 'Insurance coverage information'].map((item) => (
                  <div key={item} className="mb-2 flex items-center text-[11px] text-[#d0d0d0]">
                    <img src="/asset-registry/icons/scalable-svg/registry-check.svg" alt="" className="mr-2 h-3.5 w-3.5" />{item}
                  </div>
                ))}
              </div>

              <div className="home-box-line relative border-[#4c2e0c] p-4">
                <h3 className="mb-3 text-center font-serif text-[15px] font-normal text-[#f0a000]">WHY IT MATTERS</h3>
                <div className="grid grid-cols-1 gap-3 text-[10.5px] text-[#dfe3e4] sm:grid-cols-2">
                  {['Eliminates fraud', 'Protects investors', 'Boosts liquidity', 'Creates trust', 'Improves provenance', 'Enables secure trade'].map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <img src="/asset-registry/icons/scalable-svg/why-provenance-globe.svg" alt="" className="h-5 w-5 object-contain" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 text-center">
                <h3 className="mb-2 font-serif text-[15px] font-normal text-[#f0a000]">SEARCH THE REGISTRY</h3>
                <p className="mb-3 text-[11px] text-[#dfe3e4]">Look up any Asset ID to view verified details<br className="hidden sm:block" /> on the blockchain.</p>
                <div className="flex overflow-hidden rounded-md border border-[#67400e] bg-[#09141a]">
                  <input placeholder="Enter Asset ID (e.g., GR-RUB-000245)" className="w-full border-0 bg-transparent px-3 py-2 text-[10px] text-[#f4f2ee] outline-none placeholder:text-[#7d7d7d]" />
                  <button className="w-[43px] border-0 bg-[#c17c17] text-[18px] text-[#071016]">⌕</button>
                </div>
                <p className="mt-3 text-[11px] text-[#dfe3e4]">or explore by gemstone type</p>
                <div className="mt-2 flex flex-wrap justify-center gap-2 text-[10px]">
                  {['RUBY', 'SAPPHIRE', 'EMERALD', 'DIAMOND', 'OTHER GEMSTONES'].map((tag, index) => (
                    <span key={tag} className={`rounded border px-3 py-1 ${index === 0 ? 'border-[#a20d38] text-[#f27fa3]' : index === 1 ? 'border-[#1478bf] text-[#8ecbf5]' : index === 2 ? 'border-[#3d7b27] text-[#98d774]' : 'border-[#76500d] text-[#d1d1d1]'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 overflow-hidden rounded-md border border-[#704208] bg-[#071116] md:grid-cols-[1.1fr_1.35fr_.75fr]" style={{ minHeight: '104px' }}>
              <div className="min-h-[120px] bg-cover bg-center" style={{ backgroundImage: 'url("/asset-registry/hero/desktop-3840x2160.png")' }} />
              <div className="p-4">
                <h2 className="font-serif text-[17px] font-normal text-[#f0a000]">Transparency is our foundation.<br />The blockchain is our ledger. Trust is our promise.</h2>
                <p className="mt-2 text-[11px] leading-5 text-[#dfe3e4]">The GemReserve Asset Registry ensures every gemstone is real, every record is verifiable and every ownership is protected.</p>
              </div>
              <div className="flex flex-col justify-center p-4 text-center">
                <button onClick={onOpenWaitlist} className="mb-2 inline-block rounded border border-[#82500a] bg-transparent px-3 py-2 text-[10px] font-semibold uppercase text-[#f0a019]">JOIN THE WAITLIST</button>
                <div className="text-[11px] text-[#dfe3e4]">Be among the first to access tokenized gemstone assets.</div>
              </div>
            </section>
          </div>
        )}

        {/* 4. DIGITAL ASSET PASSPORTS */}
        {activeTab === 'passports' && (
          <div
            className="passport-reference space-y-5 pb-8 text-[#E0DBD7]"
            style={{
              '--passport-bg': '#030709',
              '--passport-surface': '#091218',
              '--passport-elevated': '#131B1B',
              '--passport-border': '#443115',
              '--passport-gold': '#B87A28',
              '--passport-gold-bright': '#CFA162',
              '--passport-text': '#E0DBD7',
              '--passport-muted': '#889E95',
              '--passport-ui': '#D8BC77'
            } as React.CSSProperties}
          >
            <section className="passport-page-hero relative min-h-[400px] overflow-hidden bg-black px-1 py-5 sm:py-7">
              <div className="absolute inset-y-0 right-0 w-full sm:w-[70%] lg:w-[62%]">
                <picture>
                  <source media="(min-width: 1280px)" srcSet="/digital-asset-passports/hero/desktop-3840x2160.png" />
                  <source media="(min-width: 768px)" srcSet="/digital-asset-passports/hero/tablet-landscape-2732x2048.png" />
                  <source media="(max-width: 767px)" srcSet="/digital-asset-passports/hero/mobile-2160x3840.png" />
                  <img src="/digital-asset-passports/hero/desktop-3840x2160.png" alt="Digital asset passport gemstone" className="h-full min-h-[400px] w-full object-cover object-right opacity-90" />
                </picture>
              </div>
              <div className="absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-black via-black/90 to-transparent sm:w-[62%] lg:w-[52%]" />
              <div className="relative z-10 max-w-[520px] py-2 sm:py-8">
                <div className="mb-5 text-[10px] text-[#f1a515]">HOME <span className="ml-2 text-[#ddd]">›</span> <span className="ml-2">TECHNOLOGY</span> <span className="ml-2 text-[#ddd]">›</span> <span className="ml-2 text-[#ddd]">DIGITAL ASSET PASSPORTS</span></div>
                <h1 className="font-serif text-4xl font-normal leading-[1.02] text-[#f6f0e7] sm:text-5xl">Digital Asset <em className="block not-italic text-[#eea21b]">Passports</em></h1>
                <p className="mt-4 text-[16px] text-[#eee8dc] sm:text-[18px]">The digital identity for every physical gemstone.</p>
                <p className="mt-3 max-w-[470px] text-[12px] leading-[1.7] text-[#e5e0d9]">GemReserve Digital Asset Passports capture the complete story of each gemstone, from origin to current custody, creating a permanent, tamper-proof record you can trust.</p>
              </div>
            </section>

            <section className="grid grid-cols-1 overflow-hidden border-b border-[#6e440b] bg-black sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['hero-secure-shield.svg', 'UNIQUE & SECURE', 'Each passport is uniquely identified and secured on the blockchain.'],
                ['hero-transparency-magnifier.svg', 'FULL TRANSPARENCY', 'Complete visibility into origin, treatment, custody and ownership.'],
                ['hero-tamper-cube.svg', 'TAMPER-PROOF', 'Immutable records that cannot be altered or deleted.'],
                ['hero-global-globe.svg', 'INSTANT VERIFICATION', 'Verify authenticity and details from anywhere in the world.'],
                ['hero-cloud-download.svg', 'ALWAYS ACCESSIBLE', 'Your passport is stored forever and accessible 24/7 online.']
              ].map(([icon, title, text]) => <div key={title} className="home-box-line relative min-h-[112px] border-[#6d450b] px-4 py-3 text-center"><img src={`/digital-asset-passports/icons/scalable-svg/${icon}`} alt="" className="mx-auto h-9 w-9 object-contain" /><h3 className="mt-2 text-[10px] font-normal text-[#efa417]">{title}</h3><p className="mt-2 text-[9px] leading-[1.5] text-[#ddd8d0]">{text}</p></div>)}
            </section>

            <section className="rounded-md border border-[#83500b] bg-gradient-to-br from-[#051117] to-[#020b0f] p-3 sm:p-4"><h2 className="my-1 flex items-center gap-3 text-center font-serif text-[18px] font-medium text-[#eca31b]"><span className="home-heading-line" /><span className="shrink-0">WHAT IS A DIGITAL ASSET PASSPORT?</span><span className="home-heading-line home-heading-line-right" /></h2><div className="passport-information-grid grid items-center grid-cols-1 md:grid-cols-3 lg:grid-cols-[28%_repeat(5,minmax(0,1fr))]"><p className="home-box-line passport-line relative flex items-center p-3 text-[11px] leading-[1.7] text-[#d1ccc3] lg:col-span-1">A Digital Asset Passport is a comprehensive digital record that contains all critical information about a gemstone. It is created at verification and updated throughout the asset's lifecycle.</p>{[['passport-gem.svg', 'UNIQUE DIGITAL ID', 'Every gemstone gets a unique passport ID for lifetime identification.'], ['passport-certificate.svg', 'COMPLETE RECORD', 'All gemological data, images, reports and provenance details.'], ['passport-chain.svg', 'BLOCKCHAIN SECURED', 'Saved on-chain for immutability and permanent protection.'], ['passport-history.svg', 'LIFECYCLE TRACKING', 'Tracks ownership, custody, insurance and movement history.'], ['hero-global-globe.svg', 'GLOBAL STANDARD', 'Built to international standards for universal recognition.']].map(([icon, title, text]) => <div key={title} className="home-box-line passport-line flex h-full flex-col justify-center p-3 text-center"><img src={`/digital-asset-passports/icons/scalable-svg/${icon}`} alt="" className="mx-auto h-8 w-8" /><h3 className="mt-2 text-[9px] text-[#eda417]">{title}</h3><p className="mt-2 text-[8px] leading-[1.5] text-[#ddd8d0]">{text}</p></div>)}</div></section>

            <section className="grid grid-cols-1 gap-3 lg:grid-cols-[1.8fr_1fr]"><div className="rounded-md border border-[#83500b] bg-gradient-to-br from-[#051117] to-[#020b0f] p-3 sm:p-4"><h2 className="my-1 flex items-center gap-3 text-center font-serif text-[18px] font-medium text-[#eca31b]"><span className="home-heading-line" /><span className="shrink-0">INSIDE EVERY PASSPORT</span><span className="home-heading-line home-heading-line-right" /></h2><div className="grid grid-cols-1 gap-3 md:grid-cols-[150px_170px_1fr]"><div className="hidden rounded-md border border-[#263237] bg-[#071117] text-[9px] text-[#ddd] md:block">{['Overview', 'Gemstone Details', 'Origin & Mining', 'Treatment & Enhancement', 'Gemological Report', 'High-Resolution Images', 'Provenance & History', 'Custody & Vault', 'Ownership Record', 'Insurance Information'].map((item, index) => <div key={item} className={`border-b border-[#1b292e] p-2 ${index === 0 ? 'bg-[#bd7c17] text-white' : ''}`}>{item}</div>)}</div><div className="h-[220px] overflow-hidden rounded-md border border-[#263237] bg-[#061015]"><img src="/digital-asset-passports/imagery/emerald-record-3840x2160.png" alt="Emerald passport sample" className="h-full w-full object-cover" /></div><div className="text-[9px]"><h3 className="font-serif text-lg text-[#eee9e2]">EMERALD</h3><p className="mb-2 text-[10px] text-[#d4cec5]">Natural Beryl</p>{[['PASSPORT ID', 'GR-EMR-000125'], ['WEIGHT', '2.45 ct'], ['DIMENSIONS', '8.21 x 6.45 x 4.12 mm'], ['SHAPE & CUT', 'Emerald Cut'], ['COLOR', 'Vivid Green'], ['ORIGIN', 'Zambia'], ['TREATMENT', 'Minor Oil'], ['LAB', 'GRS GemResearch Swisslab']].map(([label, value]) => <div key={label} className="grid grid-cols-[100px_1fr] border-b border-[#17262c] py-1.5"><span className="text-[#d3cec5]">{label}</span><b className="font-normal text-[#eee9e2]">{value}</b></div>)}<button onClick={() => onNavigate('/assets/emerald')} className="mt-3 rounded border border-[#ad690d] px-3 py-2 text-[9px] text-[#efa417]">VIEW FULL PASSPORT SAMPLE ↗</button></div></div></div><div className="space-y-3"><div className="rounded-md border border-[#83500b] bg-[#061219] p-4"><h2 className="font-serif text-center text-[17px] text-[#eca31b]">VERIFY IN SECONDS</h2><p className="my-3 text-center text-[10px] leading-[1.5]">Enter a Passport ID or scan the QR code to instantly verify any gemstone.</p><div className="flex h-8"><input placeholder="Enter Passport ID" className="min-w-0 flex-1 rounded-l border border-[#27373e] bg-[#071116] px-2 text-[10px] text-white" /><button onClick={onOpenVerifier} className="w-10 rounded-r bg-[#b56f10] text-white">⌕</button></div><button onClick={onOpenVerifier} className="mx-auto mt-3 block rounded border border-[#777] px-4 py-2 text-[9px] text-[#ddd]">▣ OPEN CAMERA</button></div><div className="rounded-md border border-[#83500b] bg-[#061219] p-4"><h2 className="font-serif text-center text-[17px] text-[#eca31b]">PASSPORT VALIDATION</h2><div className="mt-4 flex items-center gap-2"><img src="/digital-asset-passports/icons/scalable-svg/validation-check-green.svg" alt="Verified" className="h-8 w-8" /><div><b className="text-[11px] text-[#69b477]">AUTHENTIC & VERIFIED</b><p className="mt-1 text-[8px] text-[#ddd]">This passport is valid and verified on the blockchain.</p></div></div><div className="mt-3 space-y-2 text-[9px]"><div className="flex justify-between border-b border-[#17262c] pb-1"><span>BLOCKCHAIN</span><b className="font-normal">Ethereum</b></div><div className="flex justify-between border-b border-[#17262c] pb-1"><span>STATUS</span><b className="font-normal text-[#65b97a]">ACTIVE</b></div></div><button onClick={onOpenVerifier} className="mt-3 text-[9px] text-[#efa417]">View on Block Explorer ↗</button></div></div></section>

            <section className="rounded-md border border-[#83500b] bg-gradient-to-br from-[#051117] to-[#020b0f] p-3"><h2 className="my-1 flex items-center gap-3 text-center font-serif text-[18px] font-medium text-[#eca31b]"><span className="home-heading-line" /><span className="shrink-0">BENEFITS OF DIGITAL ASSET PASSPORTS</span><span className="home-heading-line home-heading-line-right" /></h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">{[['benefit-handshake.svg', 'BUILDS TRUST', 'Provides proof of authenticity and origin.'], ['benefit-value-chart.svg', 'PROTECTS VALUE', 'Accurate documentation preserves asset value.'], ['benefit-umbrella.svg', 'REDUCES RISK', 'Helps prevent fraud and misrepresentation.'], ['passport-chain.svg', 'FACILITATES TRADE', 'Speeds due diligence for institutional deals.'], ['benefit-umbrella.svg', 'SIMPLIFIES INSURANCE', 'Provides documentation insurers require.'], ['hero-global-globe.svg', 'ENHANCES LIQUIDITY', 'Verified assets attract buyers globally.']].map(([icon, title, text]) => <div key={title} className="home-box-line border-[#533b0d] p-3 text-center"><img src={`/digital-asset-passports/icons/scalable-svg/${icon}`} alt="" className="mx-auto h-8 w-8" /><h3 className="mt-2 text-[9px] text-[#efa417]">{title}</h3><p className="mt-2 text-[8px] leading-[1.5] text-[#d8d3cb]">{text}</p></div>)}</div></section>

            <section className="grid grid-cols-1 overflow-hidden rounded-md border border-[#83500b] bg-gradient-to-r from-[#07151b] to-[#041015] md:grid-cols-[1fr_1.5fr_1.2fr]"><div className="min-h-[130px] bg-cover bg-center" style={{ backgroundImage: 'url("/digital-asset-passports/imagery/open-vault-gem-collection-3840x2160.png")' }} /><div className="p-5"><h2 className="font-serif text-xl text-[#f0a61a]">Every Gemstone. Every Detail.<br />One Immutable Passport.</h2><p className="mt-2 text-[10px] leading-[1.5] text-[#d6d0c7]">GemReserve Digital Asset Passports bring transparency, trust and technology together to create a new standard for gemstone ownership.</p></div><div className="p-5 text-center"><button onClick={onOpenWaitlist} className="w-full rounded bg-gradient-to-b from-[#eaa52a] to-[#bc7413] px-3 py-2 text-white">Join the Waitlist</button><p className="mt-2 text-[9px] leading-[1.45]">Be among the first to access tokenized gemstone assets backed by real reserves.</p></div></section>
          </div>
        )}

      </div>
    </div>
  );
};
