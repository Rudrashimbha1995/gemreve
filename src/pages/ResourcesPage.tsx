import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  Download, 
  HelpCircle, 
  Newspaper, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  ChevronDown,
  Layers,
  Shield,
  FileCheck2,
  ArrowRight
} from 'lucide-react';

interface ResourcesPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  currentSubroute = 'hub',
  onNavigate,
  onOpenWaitlist
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  const navItems = [
    { id: 'hub', label: 'Resources Hub' },
    { id: 'documents', label: 'Documents Library' },
    { id: 'whitepaper', label: 'Technical Whitepaper' },
    { id: 'presentation', label: 'Investor Presentation' },
    { id: 'news', label: 'News & Announcements' },
    { id: 'faq', label: 'Frequently Asked Questions' }
  ];

  const faqs = [
    {
      q: 'How does GemReserve verify the authenticity and origin of gemstones?',
      a: 'Every gemstone undergoes rigorous multi-spectrum testing at either SSEF (Basel), Gübelin (Lucerne), or GIA. Tests include Raman spectroscopy, laser ablation ICP-MS trace element mapping, and immersion microscopy to verify zero synthetic treatment and pinpoint geographical origin.'
    },
    {
      q: 'Where are the physical gemstones stored?',
      a: 'All underlying physical gemstones are held in segregated, climate-controlled safe-deposit boxes within the high-security Lithuanian secure custodys of Vilnius, managed by world-renowned custodians UAB GemVault Capital International.'
    },
    {
      q: 'What is the ERC-3643 token standard?',
      a: 'ERC-3643 (formerly T-REX) is an institutional-grade security token standard enforcing automated on-chain compliance. Only whitelisted wallet addresses with verified, non-expired KYC/KYB identity claims can hold or transfer tokens.'
    },
    {
      q: 'How does the 20% early participation discount work?',
      a: 'Pre-launch whitelisted participants acquire tokens at a 20% discount relative to the independent certified appraised valuation, creating an initial 25% nominal equity buffer upon secondary market liquidity activation.'
    },
    {
      q: 'Can token holders redeem physical gemstones?',
      a: 'Yes. GemReserve tokens are legally anchored to physical assets under the Lithuanian and European Union digital-asset requirements. Token holders holding 100% of an individual asset\'s token supply can initiate physical redemption, triggering token burning and armored insured shipping.'
    }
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
    'hub': {
      eyebrow: 'DOCUMENTATION & RESEARCH HUB',
      breadcrumb: 'RESOURCES HUB',
      title: <>Research, Whitepapers <br /><span className="gold-gradient-text">& Institutional Documents</span></>,
      subtitle: 'Access technical specifications, gemological methodology whitepapers, legal frameworks under Lithuanian digital-asset law, and comprehensive investor presentation materials.',
      image: '/resources/hero/desktop-3840x2160.png',
      fallbackImage: '/resources/imagery/library-industry-gemstones-2048x2048.png',
      imageAlt: 'GemReserve Knowledge Hub and Technical Library',
      primaryBtn: { text: 'Read Technical Whitepaper', action: () => { setActiveTab('whitepaper'); onNavigate('/resources/whitepaper'); } },
      secondaryBtn: { text: 'Join Early Waitlist', action: onOpenWaitlist },
      bullets: ['Lithuanian digital-asset Legal Opinion', 'SSEF & Gübelin Standards', 'Chainlink PoR Specs']
    },
    'documents': {
      eyebrow: 'LEGAL & COMPLIANCE ARCHIVE',
      breadcrumb: 'DOCUMENTS LIBRARY',
      title: <>Legal Opinions, Bylaws <br /><span className="gold-gradient-text">& Compliance Documents</span></>,
      subtitle: 'Download formal legal opinions by Lithuanian securities counsel, secure custody facility custody agreements, Lloyd\'s insurance policy bylaws, and smart contract audit reports.',
      image: '/documents/imagery/featured-whitepaper-globe-cover-2048x2048.png',
      fallbackImage: '/documents/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Legal and Compliance Documentation',
      primaryBtn: { text: 'Download Legal Opinions', action: onOpenWaitlist },
      secondaryBtn: { text: 'Review Whitepaper', action: () => { setActiveTab('whitepaper'); onNavigate('/resources/whitepaper'); } },
      bullets: ['Lithuanian and EU regulatory Regulatory Classification', 'Dual-Custodian Bailment', 'Smart Contract Audits']
    },
    'whitepaper': {
      eyebrow: 'TECHNICAL SPECIFICATION',
      breadcrumb: 'TECHNICAL WHITEPAPER',
      title: <>Technical Whitepaper: <br /><span className="gold-gradient-text">Precision Gemstone Tokenization</span></>,
      subtitle: 'Comprehensive 42-page technical specification covering the 12-layer DLT architecture, spectroscopic identity hashing, and automated Chainlink Proof of Reserves.',
      image: '/whitepaper/imagery/global-network-map-3840x2160.png',
      fallbackImage: '/whitepaper/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve Technical Whitepaper Specification',
      primaryBtn: { text: 'Download Full PDF (v2.4)', action: onOpenWaitlist },
      secondaryBtn: { text: 'Investor Presentation', action: () => { setActiveTab('presentation'); onNavigate('/resources/presentation'); } },
      bullets: ['Version 2.4 (Q1 2026)', 'Full Architectural Proofs', 'EVM Formal Verification']
    },
    'presentation': {
      eyebrow: 'INVESTOR EXECUTIVE BRIEFING',
      breadcrumb: 'INVESTOR PRESENTATION',
      title: <>Executive Briefing Deck <br /><span className="gold-gradient-text">& Institutional Slide Deck</span></>,
      subtitle: 'High-level visual briefing summarizing macroeconomic market drivers, 20% discount economics, Lithuanian secure custody security, and secondary market liquidity roadmap.',
      image: '/investor-presentation/hero/desktop-3840x2160.png',
      fallbackImage: '/investor-presentation/hero/mobile-2160x3840.png',
      imageAlt: 'GemReserve Investor Presentation Deck',
      primaryBtn: { text: 'Download Presentation Deck', action: onOpenWaitlist },
      secondaryBtn: { text: 'Apply for Allocation', action: onOpenWaitlist },
      bullets: ['Institutional Executive Deck', '32 Slide Presentation', 'Macroeconomic RWA Comps']
    },
    'news': {
      eyebrow: 'PLATFORM PRESS & RELEASES',
      breadcrumb: 'NEWS & ANNOUNCEMENTS',
      title: <>Platform News, Press Releases <br /><span className="gold-gradient-text">& Regulatory Updates</span></>,
      subtitle: 'Stay updated on GemReserve mainnet protocol milestones, new gemstone cohort deposits, Lithuanian secure custody expansions, and institutional partnership announcements.',
      image: '/news-and-announcements/imagery/globe-network-3840x2160.png',
      fallbackImage: '/news-and-announcements/hero/desktop-3840x2160.png',
      imageAlt: 'GemReserve News and Protocol Updates',
      primaryBtn: { text: 'Subscribe to Press Releases', action: onOpenWaitlist },
      secondaryBtn: { text: 'Explore Knowledge Hub', action: () => { setActiveTab('hub'); onNavigate('/resources/hub'); } },
      bullets: ['Latest Press Releases', 'Vault Audit Reports', 'Ecosystem Announcements']
    },
    'faq': {
      eyebrow: 'INSTITUTIONAL KNOWLEDGE BASE',
      breadcrumb: 'FREQUENTLY ASKED QUESTIONS',
      title: <>Frequently Asked Questions <br /><span className="gold-gradient-text">& Protocol Knowledge Base</span></>,
      subtitle: 'Detailed technical, legal, and operational answers regarding gemological verification, Lithuanian secure custody custody, ERC-3643 standards, and physical asset redemptions.',
      image: '/frequently-asked-questions/hero/desktop-3840x2160.png',
      fallbackImage: '/frequently-asked-questions/hero/mobile-2160x3840.png',
      imageAlt: 'GemReserve Frequently Asked Questions',
      primaryBtn: { text: 'Ask Protocol Support', action: onOpenWaitlist },
      secondaryBtn: { text: 'Read Whitepaper', action: () => { setActiveTab('whitepaper'); onNavigate('/resources/whitepaper'); } },
      bullets: ['Gemological Testing Answers', 'Lithuanian secure custody Legal Rights', 'Token Transfer & Burn Rules']
    }
  };

  const currentHero = subpageHeroes[activeTab] || subpageHeroes['hub'];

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
                <img src="/resources/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <button onClick={() => onNavigate('/resources/hub')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  RESOURCES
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
                  onNavigate(`/resources/${item.id}`);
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

        {/* 1. RESOURCES HUB */}
        {activeTab === 'hub' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Technical Whitepaper', route: '/resources/whitepaper', desc: 'Complete mathematical, legal, and smart contract specification.' },
                { title: 'Investor Deck', route: '/resources/presentation', desc: 'Market size, tokenomics, financial projections, and roadmap.' },
                { title: 'Documents Library', route: '/resources/documents', desc: 'Gemological laboratory certificates, custody insurance policies, and legal opinions.' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setActiveTab(item.route.split('/')[2]);
                    onNavigate(item.route);
                  }}
                  className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 hover:border-[#E5B54E]/60 p-6 space-y-3 cursor-pointer transition-all"
                >
                  <h3 className="font-serif font-bold text-white text-lg">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  <div className="text-xs text-[#E5B54E] font-medium flex items-center gap-1 pt-2">
                    <span>Explore Document</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. DOCUMENTS LIBRARY */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Lithuanian digital-asset Legal Opinion (Art. 973c CO)', cat: 'Legal & Regulatory', size: '2.4 MB PDF' },
                { title: 'SSEF Master Laboratory Protocols', cat: 'Gemological Verification', size: '4.1 MB PDF' },
                { title: 'UAB GemVault Capital GemVault Capital Vilnius Custody Master Agreement', cat: 'Custody & Insurance', size: '1.8 MB PDF' },
                { title: 'Chainlink Proof of Reserves Smart Contract Audit', cat: 'Technology', size: '3.2 MB PDF' }
              ].map((doc, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#0B0D13] border border-slate-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#E5B54E]">{doc.cat}</span>
                    <h4 className="font-serif font-bold text-sm text-white">{doc.title}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">{doc.size}</span>
                  </div>
                  <button className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. WHITEPAPER */}
        {activeTab === 'whitepaper' && (
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-[#0B0D13] border border-[#C59B27]/40 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#E5B54E] uppercase">VERSION 1.4 • MARCH 2025</span>
                <h2 className="font-serif text-2xl font-bold text-white">GemReserve Technical & Legal Whitepaper</h2>
              </div>
              <button className="px-4 py-2 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs flex items-center gap-1.5 cursor-pointer">
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <h3 className="font-serif text-base font-bold text-white">Executive Summary</h3>
              <p>
                This document sets forth the architecture of the GemReserve protocol: an institutional-grade asset tokenization engine anchoring physically verified, museum-grade precious gemstones to permissioned ERC-3643 tokens on the Ethereum blockchain.
              </p>
              <p>
                By harmonizing Lithuanian Federal DLT law (Art. 973c Code of Obligations), gemological verification from SSEF/Gübelin, and continuous Chainlink Proof of Reserves telemetry, GemReserve removes systemic counterparty risk while ensuring 100% 1:1 physical backing.
              </p>
            </div>
          </div>
        )}

        {/* 4. INVESTOR PRESENTATION */}
        {activeTab === 'presentation' && (
          <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-6 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#E5B54E]">Gemstone Assets. Digital Infrastructure. Global Opportunity.</h2>
            <p className="text-xs text-slate-300 max-w-xl mx-auto">
              View the executive deck covering the $25B gemstone market transformation, fee model, tokenomics, and Lithuanian regulatory licensing milestones.
            </p>
            <div className="p-8 rounded-xl bg-black/60 border border-slate-800 flex flex-col items-center justify-center space-y-4">
              <FileText className="w-12 h-12 text-[#E5B54E]" />
              <div className="font-serif text-lg font-bold text-white">GemReserve Executive Presentation (Q1 2025)</div>
              <button
                onClick={onOpenWaitlist}
                className="px-6 py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs uppercase cursor-pointer"
              >
                Request Institutional Access
              </button>
            </div>
          </div>
        )}

        {/* 5. NEWS & ANNOUNCEMENTS */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'GemReserve Integrates Chainlink Proof of Reserves', date: 'February 18, 2025', desc: 'Automated cryptographic verification oracle deployed on Ethereum testnet.' },
                { title: 'GemVault Capital Vilnius secure custody facility Custodial Partnership Finalized', date: 'January 25, 2025', desc: 'UAB GemVault Capital signs master depository agreement for reference gemstone reserve vault.' },
                { title: 'Lithuanian digital-asset Legal Structuring Completed with MME', date: 'December 12, 2024', desc: 'Full compliance alignment with Art. 973c Lithuanian uncertificated securities.' }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                  <span className="text-[10px] font-mono text-[#E5B54E]">{item.date}</span>
                  <h3 className="font-serif font-bold text-white text-base">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. FAQ */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 cursor-pointer space-y-2"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-serif font-bold text-sm text-white">{faq.q}</h3>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${expandedFaq === idx ? 'rotate-180 text-[#E5B54E]' : ''}`} />
                </div>
                {expandedFaq === idx && (
                  <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800/60">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
