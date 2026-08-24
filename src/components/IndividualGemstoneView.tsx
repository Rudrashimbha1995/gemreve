import React, { useState } from 'react';
import { getGemstoneAssetImage, getGemstoneAssetSet } from '../data/gemstoneAssetImages';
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
  Award, 
  TrendingUp, 
  ExternalLink,
  QrCode,
  Layers,
  Clock,
  ChevronRight,
  Shield,
  Download,
  Share2,
  Eye,
  Check
} from 'lucide-react';
import { CanonicalGemstone, CANONICAL_GEMSTONES } from '../data/canonicalGemstones';

interface IndividualGemstoneViewProps {
  gemstone: CanonicalGemstone;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
  onInitiateRedemption: (gemstone: CanonicalGemstone) => void;
}

export const IndividualGemstoneView: React.FC<IndividualGemstoneViewProps> = ({
  gemstone,
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier,
  onInitiateRedemption
}) => {
  const assetSet = getGemstoneAssetSet(gemstone.slug);
  const localImage = getGemstoneAssetImage(gemstone.slug, gemstone.imageUrl);
  const localGalleryImages = assetSet?.gallery || [];
  const theme = assetSet?.theme;
  const [selectedImage, setSelectedImage] = useState<string>(localImage);
  const [activeTab, setActiveTab] = useState<'overview' | 'gemology' | 'custody' | 'passport' | 'timeline' | 'comparables'>('overview');

  const relatedGemstones = CANONICAL_GEMSTONES
    .filter(g => g.id !== gemstone.id)
    .slice(0, 3);

  return (
    <div
      className="gemstone-detail min-h-screen text-slate-100 font-sans pb-20 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3]"
      style={{
        '--gem-background': theme?.background || '#07080B',
        '--gem-surface': theme?.surface || '#0B0D13',
        '--gem-border': theme?.border || '#1A1C24',
        '--gem-accent': theme?.accent || '#C59B27',
        '--gem-bright': theme?.bright || '#E5B54E',
        '--gem-text': theme?.text || '#F3E0A3',
        '--gem-muted': theme?.muted || '#94A3B8',
        backgroundColor: 'var(--gem-background)',
        color: 'var(--gem-text)'
      } as React.CSSProperties}
    >
      <style>{`
        .gemstone-detail .gemstone-surface { background-color: var(--gem-surface); border-color: var(--gem-border); }
        .gemstone-detail .gemstone-accent { color: var(--gem-bright); }
        .gemstone-detail .gemstone-accent-border { border-color: var(--gem-accent); }
        .gemstone-detail .gemstone-section { border-color: var(--gem-border); }
        .gemstone-detail [class*="bg-[#0B0D13]"] { background-color: var(--gem-surface); }
        .gemstone-detail [class*="border-[#1A1C24]"] { border-color: var(--gem-border); }
        .gemstone-detail [class*="text-[#E5B54E]"] { color: var(--gem-bright); }
        .gemstone-detail [class*="text-[#C59B27]"] { color: var(--gem-accent); }
        .gemstone-detail .gemstone-product-hero-hidden { display: none; }
      `}</style>

      {/* Homepage-style gemstone hero: editorial copy on the left, native pack hero on the right. */}
      <section className="relative pt-10 sm:pt-14 pb-14 sm:pb-16 overflow-hidden border-b gemstone-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[11px] font-semibold tracking-[0.2em] uppercase flex items-center gap-2 gemstone-accent">
                <img src={assetSet?.icons.brand} alt="" className="w-4 h-4 object-contain" />
                <span>{gemstone.category} GEMSTONE RESERVE</span>
              </div>
              <div className="text-[11px] font-semibold tracking-[0.2em] uppercase flex items-center flex-wrap gap-2 gemstone-accent">
                <button onClick={() => onNavigate('/')} className="hover:opacity-80 transition-opacity cursor-pointer">HOME</button>
                <span className="font-serif opacity-70">›</span>
                <button onClick={() => onNavigate('/assets/programs')} className="hover:opacity-80 transition-opacity cursor-pointer">ALL GEMSTONE PROGRAMS</button>
                <span className="font-serif opacity-70">›</span>
                <span className="opacity-80 truncate max-w-xs">{gemstone.name}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-white leading-[1.12]">
                {gemstone.name}
              </h1>
              <p className="text-sm sm:text-[15px] text-slate-300 max-w-xl leading-relaxed">
                {gemstone.tagline}. Held in Lithuanian secure custody custody and independently certified for provenance, treatment, and reserve-backed digital ownership.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono text-slate-400">
                <span><strong className="gemstone-accent">{gemstone.carat} ct</strong> CARAT WEIGHT</span>
                <span><strong className="gemstone-accent">{gemstone.certificationLab}</strong> LAB CERTIFIED</span>
                <span><strong className="text-emerald-400">{gemstone.porVerificationStatus}</strong> RESERVE STATUS</span>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button onClick={onOpenWaitlist} className="enterprise-btn !min-w-0 sm:!min-w-[230px]">
                  <span>Join Early Allocation</span><span className="arrow">→</span>
                </button>
                <button onClick={() => onInitiateRedemption(gemstone)} className="w-full sm:w-auto px-6 py-3.5 rounded-[7px] bg-[#0D0E14] hover:bg-slate-800/90 border border-slate-700/80 text-slate-200 font-bold text-[14px] transition-all cursor-pointer text-center">
                  Physical Redemption
                </button>
              </div>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">20% early allocation</span>
                <span className="font-serif text-xl font-bold gemstone-accent">${gemstone.discountPriceUsd.toLocaleString()}</span>
                <span className="text-xs text-slate-500 line-through">${gemstone.appraisedValuationUsd.toLocaleString()}</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end lg:pl-6">
              <div className="relative w-full h-[320px] xs:h-[360px] sm:h-[390px] lg:h-[400px] flex items-center justify-center lg:justify-end overflow-hidden">
                <picture className="w-full h-full flex items-center justify-center lg:justify-end">
                  <source media="(max-width: 640px)" srcSet={assetSet?.heroMobile} />
                  <source media="(max-width: 768px)" srcSet={assetSet?.heroTabletPortrait} />
                  <source media="(max-width: 1024px)" srcSet={assetSet?.heroTabletLandscape} />
                  <img
                    src={assetSet?.hero}
                    alt={gemstone.name}
                    className="w-full h-full object-cover sm:object-contain lg:object-cover object-center lg:object-right filter brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] lg:translate-x-3"
                    style={{ maskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)' }}
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--gem-background)] via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--gem-background)]/60 via-transparent to-[var(--gem-background)]/30 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--gem-background)_95%)] pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pt-6 pb-1 lg:pl-1">
            {[localImage, ...localGalleryImages].filter((img, idx, images) => images.indexOf(img) === idx).map((img, idx) => (
              <button key={img} onClick={() => setSelectedImage(img)} className={`w-24 h-16 rounded-lg overflow-hidden border shrink-0 cursor-pointer transition-all ${selectedImage === img ? 'gemstone-accent-border ring-2 ring-[#E5B54E]/40' : 'border-slate-800 opacity-65 hover:opacity-100'}`}>
                <img src={img} alt={`${gemstone.name} gallery ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 pl-2">Asset gallery</span>
          </div>
        </div>
      </section>
      
      {/* 2. Mandatory Section 5 Hero */}
      <section className="gemstone-product-hero-hidden pt-10 pb-12 border-b border-[#1A1C24] bg-radial-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Gemstone Visual Showcase & Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-black border border-[#C59B27]/40 shadow-2xl group">
                {selectedImage === localImage && assetSet ? (
                  <picture>
                    <source media="(max-width: 640px)" srcSet={assetSet.heroMobile} />
                    <source media="(max-width: 768px)" srcSet={assetSet.heroTabletPortrait} />
                    <source media="(max-width: 1024px)" srcSet={assetSet.heroTabletLandscape} />
                    <img
                      src={assetSet.hero}
                      alt={gemstone.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </picture>
                ) : (
                  <img
                    src={selectedImage}
                    alt={gemstone.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border gemstone-accent-border gemstone-accent text-xs font-mono font-semibold">
                  {gemstone.id}
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md border border-emerald-500/50 text-emerald-400 text-xs font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{gemstone.porVerificationStatus}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300">CARAT WEIGHT</span>
                  <span className="gemstone-accent font-bold text-sm">{gemstone.carat} Carats</span>
                </div>
              </div>

              {/* Gallery Thumbs */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {[localImage, ...localGalleryImages].filter((img, idx, images) => images.indexOf(img) === idx).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border cursor-pointer shrink-0 transition-all ${
                      selectedImage === img
                        ? 'gemstone-accent-border ring-2 ring-[#E5B54E]/40 scale-105'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Key Specs, Pricing, and Primary CTAs */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Eyebrow Navigation */}
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-1.5">
                <img src={assetSet?.icons.brand} alt="" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  Home
                </button>
                <span className="text-[#8E6F1D] font-serif select-none">›</span>
                <button onClick={() => onNavigate('/assets/programs')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  Assets
                </button>
                <span className="text-[#8E6F1D] font-serif select-none">›</span>
                <span className="text-[#F3E0A3] truncate max-w-xs">{gemstone.name}</span>
              </div>

              {/* Category & Origin Badge */}
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E5B54E]/15 border border-[#E5B54E]/40 text-[#E5B54E] text-xs font-mono font-bold uppercase">
                  {gemstone.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  ORIGIN: {gemstone.origin}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  {gemstone.name}
                </h1>
                <p className="text-sm text-[#E5B54E] font-medium mt-1">
                  {gemstone.tagline}
                </p>
              </div>

              {/* Valuation & 20% Discount Card */}
              <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Independent Appraised Valuation</span>
                  <span className="text-slate-200 font-mono font-bold text-base">
                    ${gemstone.appraisedValuationUsd.toLocaleString()} USD
                  </span>
                </div>

                <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-amber-950/40 via-amber-900/30 to-amber-950/40 border border-[#E5B54E]/50">
                  <div>
                    <div className="text-[11px] font-mono text-amber-300 font-bold uppercase">
                      Early Participation Allocation (20% Off)
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Approved reference valuation for pre-launch whitelisted participants
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-serif font-bold text-emerald-400">
                      ${gemstone.discountPriceUsd.toLocaleString()} USD
                    </span>
                    <div className="text-[10px] text-emerald-300/80 font-mono">25% Day 1 Equity Buffer</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block text-[10px] font-mono">LAB CERTIFICATE</span>
                    <span className="font-semibold text-slate-200">{gemstone.certificationLab} #{gemstone.certNumber}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block text-[10px] font-mono">CUSTODIAL VAULT</span>
                    <span className="font-semibold text-slate-200">{gemstone.vaultLocation.split('(')[0]}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  onClick={onOpenWaitlist}
                  className="py-3.5 px-6 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(229,181,78,0.3)] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 fill-black/20" />
                  <span>Join Early Allocation</span>
                </button>

                <button
                  onClick={() => onInitiateRedemption(gemstone)}
                  className="py-3.5 px-6 rounded-md bg-[#12141E] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Building2 className="w-4 h-4 text-[#E5B54E]" />
                  <span>Physical Redemption</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-900">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  100% Insured under Lloyd's of London
                </span>
                <button onClick={onOpenVerifier} className="text-[#E5B54E] hover:underline cursor-pointer">
                  Verify Merkle Hash →
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Deep Asset Specification & Evidence Tabs */}
      <div className="flex justify-center py-5">
        <img src={assetSet?.divider} alt="" className="h-4 max-w-[240px] opacity-80" />
      </div>
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-3 mb-8">
          {[
            { id: 'overview', label: 'Asset Overview' },
            { id: 'gemology', label: 'Gemological 4Cs' },
            { id: 'custody', label: 'Vault & Insurance' },
            { id: 'passport', label: 'Digital Passport & PoR' },
            { id: 'timeline', label: 'Provenance Timeline' },
            { id: 'comparables', label: 'Market Comparables' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#E5B54E] text-black font-bold shadow-md'
                  : 'bg-[#0E1017] hover:bg-slate-800 border border-slate-800 text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <img src={assetSet?.icons.overview} alt="" className="w-5 h-5 object-contain" />
                  Asset Description
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{gemstone.description}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <img src={assetSet?.icons.trust} alt="" className="w-5 h-5 object-contain" />
                  Investment Thesis & Scarcity
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{gemstone.investmentThesis}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <img src={assetSet?.icons.certificate} alt="" className="w-5 h-5 object-contain" />
                  Documented Provenance
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{gemstone.provenanceHistory}</p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-[#0E1017] border border-[#C59B27]/40 space-y-4">
                <h4 className="font-serif text-sm font-bold text-[#E5B54E] uppercase tracking-wider">
                  Canonical Asset Ledger
                </h4>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Asset ID:</span>
                    <span className="text-[#E5B54E] font-bold">{gemstone.id}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Token ID:</span>
                    <span className="text-slate-200">{gemstone.smartContractTokenId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Token Standard:</span>
                    <span className="text-slate-200">{gemstone.tokenStandard}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Purity/Treatment:</span>
                    <span className="text-emerald-400 font-semibold">{gemstone.treatment}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Gemological 4Cs */}
        {activeTab === 'gemology' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-2">
              <div className="text-[10px] font-mono text-[#E5B54E] uppercase">CARAT WEIGHT</div>
              <div className="font-serif text-2xl font-bold text-white">{gemstone.carat} ct</div>
              <p className="text-xs text-slate-400">Measured on certified analytical microbalance.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-2">
              <div className="text-[10px] font-mono text-[#E5B54E] uppercase">COLOR GRADE</div>
              <div className="font-serif text-base font-bold text-white">{gemstone.colorGrade}</div>
              <p className="text-xs text-slate-400">Standardized lighting spectroscopy.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-2">
              <div className="text-[10px] font-mono text-[#E5B54E] uppercase">CLARITY GRADE</div>
              <div className="font-serif text-base font-bold text-white">{gemstone.clarityGrade}</div>
              <p className="text-xs text-slate-400">Microscopic immersion inspection.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-2">
              <div className="text-[10px] font-mono text-[#E5B54E] uppercase">CUT & DIMENSIONS</div>
              <div className="font-serif text-sm font-bold text-white">{gemstone.cutShape}</div>
              <p className="text-xs text-slate-400 font-mono">{gemstone.dimensions}</p>
            </div>
          </div>
        )}

        {/* Tab 3: Custody & Vault */}
        {activeTab === 'custody' && (
          <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-[#E5B54E]">FACILITY & JURISDICTION</span>
                <h4 className="font-serif font-bold text-white flex items-center gap-2">
                  <img src={assetSet?.icons.trust} alt="" className="w-5 h-5 object-contain" />
                  {gemstone.vaultLocation}
                </h4>
                <p className="text-xs text-slate-400">Lithuanian Federal Customs duty-free zone with biometric access control.</p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-[#E5B54E]">CUSTODIAN OPERATOR</span>
                <h4 className="font-serif font-bold text-white">{gemstone.custodian}</h4>
                <p className="text-xs text-slate-400">Dual-key segregation with continuous 24/7 video monitoring.</p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-[#E5B54E]">REPLACEMENT INSURANCE</span>
                <h4 className="font-serif font-bold text-white">{gemstone.insuranceProvider}</h4>
                <p className="text-xs text-slate-400">Comprehensive full-value replacement coverage against all physical risks.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Digital Passport & PoR */}
        {activeTab === 'passport' && (
          <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-4 font-mono text-xs">
                <div className="p-3 rounded-xl bg-black/60 border border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Cryptographic Merkle Leaf:</span>
                    <span className="text-[#E5B54E] font-bold truncate max-w-xs">{gemstone.merkleLeafHash}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Chainlink Proof of Reserves:</span>
                    <span className="text-emerald-400 font-bold">ATTESTED 100% MATCH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Smart Contract Standard:</span>
                    <span className="text-slate-200 font-bold">{gemstone.tokenStandard} Identity Permissioned</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 bg-white rounded-xl text-black space-y-2">
                <QrCode className="w-24 h-24" />
                <span className="text-[11px] font-bold text-center">Scan to verify Digital Passport</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Timeline */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            {gemstone.timeline.map((event, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#0B0D13] border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#E5B54E]/15 border border-[#E5B54E]/40 flex items-center justify-center text-[#E5B54E] shrink-0 font-mono text-xs font-bold">
                  {idx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm text-white">{event.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">{event.date}</span>
                  </div>
                  <div className="text-xs text-[#E5B54E] font-medium">{event.labOrEntity}</div>
                  <p className="text-xs text-slate-300 mt-1">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 6: Comparables */}
        {activeTab === 'comparables' && (
          <div className="space-y-3">
            {gemstone.marketComparables.map((comp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#0B0D13] border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">{comp.description}</h4>
                  <div className="text-xs text-slate-400">{comp.auctionHouse} • {comp.date}</div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-base text-[#E5B54E]">${comp.salePriceUsd.toLocaleString()} USD</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* 4. Related Gemstone Assets */}
      <section className="py-12 border-t border-[#1A1C24] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="font-serif text-xl font-bold text-white mb-6">Related Investment Gemstones</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedGemstones.map(rel => (
            <div
              key={rel.id}
              onClick={() => onNavigate(`/assets/${rel.slug}`)}
              className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-4 hover:border-[#E5B54E]/50 transition-all cursor-pointer group"
            >
              <div className="aspect-4/3 rounded-xl overflow-hidden bg-black mb-3 border border-slate-800">
                <img src={getGemstoneAssetImage(rel.slug, rel.imageUrl)} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="text-[10px] font-mono text-[#E5B54E] uppercase">{rel.category} • {rel.carat} ct</div>
              <h4 className="font-serif font-bold text-sm text-white mt-1 group-hover:text-[#E5B54E] transition-colors">{rel.name}</h4>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-800 text-xs">
                <span className="text-slate-400">Valuation:</span>
                <span className="text-[#E5B54E] font-bold">${rel.appraisedValuationUsd.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
