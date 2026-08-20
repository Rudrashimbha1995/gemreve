import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Mail, 
  Send, 
  ExternalLink,
  Shield,
  FileCheck2,
  Lock,
  Globe,
  Gem
} from 'lucide-react';
import { CORPORATE_DEVELOPMENT_MILESTONES } from '../data/canonicalGemstones';
import { COMPANY } from '../data/company';

interface CompanyPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
}

export const CompanyPage: React.FC<CompanyPageProps> = ({
  currentSubroute = 'about',
  onNavigate,
  onOpenWaitlist
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);
  
  // Contact Form State
  const [inquiryDept, setInquiryDept] = useState<string>('General Inquiries');
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  const navItems = [
    { id: 'about', label: 'About GemReserve' },
    { id: 'status', label: 'Corporate Development Status' },
    { id: 'governance', label: 'Governance Framework' },
    { id: 'risk', label: 'Risk Disclosure' },
    { id: 'anti-fraud', label: 'Anti-Fraud Notice' },
    { id: 'contact', label: 'Contact GemReserve' }
  ];

  const companyHeroAssets: Record<string, { root: string; image: string; alt: string }> = {
    about: { root: 'governance', image: 'desktop-3840x2160.png', alt: 'GemReserve governance and institutional foundation' },
    status: { root: 'corporate-development', image: 'desktop-3840x2160.png', alt: 'GemReserve corporate development' },
    governance: { root: 'governance', image: 'desktop-3840x2160.png', alt: 'GemReserve governance framework' },
    risk: { root: 'risk-disclosure', image: 'desktop-3840x2160.png', alt: 'GemReserve risk disclosure' },
    'anti-fraud': { root: 'anti-fraud-notice', image: 'official-channel-security-shield-2048x2048.png', alt: 'GemReserve anti-fraud security notice' },
    contact: { root: 'contact-gemreserve-io', image: 'desktop-3840x2160.png', alt: 'Contact GemReserve' }
  };

  const currentHeroAsset = companyHeroAssets[activeTab] || companyHeroAssets.about;

  return (
    <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans pb-24 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3]">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (Matching HomePage Luxury Architecture & Visual Composition) */}
      {/* ========================================================================= */}
      <section className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 overflow-hidden border-b border-[#1A1C24] bg-[#07080A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6">
              
              {/* Breadcrumb & Eyebrow */}
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-2">
                <img src={`/${currentHeroAsset.root}/icons/scalable-svg/brand-shield.svg`} alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <span className="text-[#F3E0A3]">CORPORATE & GOVERNANCE</span>
              </div>

              {/* Display Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-white leading-[1.12]">
                Lithuanian digital-asset Compliant <br />
                <span className="gold-gradient-text">Gemstone Governance</span>
              </h1>

              {/* Body Text */}
              <p className="text-sm sm:text-[15px] text-slate-300 max-w-xl leading-relaxed">
                Building the institutional bridge between rare physical mineral reserves and compliant digital capital under Lithuanian digital-asset legal standards, strict custody controls, and audited reserve reconciliation.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab('contact');
                    onNavigate('/company/contact');
                  }}
                  className="enterprise-btn !min-w-0 sm:!min-w-[220px]"
                >
                  <span>Contact Institutional Relations</span>
                  <span className="arrow">→</span>
                </button>

                <button
                  onClick={onOpenWaitlist}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-[7px] bg-[#0D0E14] hover:bg-slate-800/90 border border-slate-700/80 hover:border-slate-500 text-slate-200 font-sans font-bold text-[14px] transition-all cursor-pointer text-center"
                >
                  Join Early Cohort
                </button>
              </div>

              {/* Stats pill */}
              <div className="pt-2 flex items-center gap-6 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#E5B54E]">✓</span> Vilnius secure custody facilities
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#E5B54E]">✓</span> Lithuanian and European Union digital-asset requirements Alignment
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual Asset Composition (Extended Width, Aligned Right) */}
            <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end lg:pl-6">
              <div className="relative w-full lg:max-w-none lg:ml-auto h-[320px] xs:h-[360px] sm:h-[390px] lg:h-[400px] flex items-center justify-center lg:justify-end overflow-hidden">
                <img
                  src={`/${currentHeroAsset.root}/${currentHeroAsset.image.includes('2048') ? 'imagery' : 'hero'}/${currentHeroAsset.image}`}
                  alt={currentHeroAsset.alt}
                  className="w-full h-full object-cover sm:object-contain lg:object-cover object-center lg:object-right filter brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] lg:translate-x-3"
                  style={{
                    maskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)'
                  }}
                  referrerPolicy="no-referrer"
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
                  onNavigate(`/company/${item.id}`);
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

        {/* 1. ABOUT GEMRESERVE */}
        {activeTab === 'about' && (
          <div className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Building the Infrastructure for Gemstone Tokenization</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                GemReserve is operated by {COMPANY.legalName}, company code {COMPANY.companyCode}, from its registered address at {COMPANY.address}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif font-bold text-white text-base">Our Mission</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  To establish the global standard for gemstone provenance, tokenization, and proof of reserves, making real mineral wealth universally accessible.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif font-bold text-white text-base">Lithuanian Legal Heritage</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Headquartered in the Lithuanian Crypto Valley and GemVault Capital Vilnius financial hub, operating strictly within Lithuanian and European Union digital-asset requirements uncertificated ledger-based frameworks.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                <h3 className="font-serif font-bold text-white text-base">The Chain of Trust</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Physical Gemstone → Laboratory Verification → Consensus Appraisal → secure custody facility Custody → Digital Asset Passport → ERC-3643 Tokenization → Physical Redemption.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. CORPORATE DEVELOPMENT STATUS DASHBOARD */}
        {activeTab === 'status' && (
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E5B54E]">Transparent Development. Institutional Standards.</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Live status dashboard covering technical, legal, custodial, and operational milestones.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CORPORATE_DEVELOPMENT_MILESTONES.map((m, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-slate-500">{m.area} • {m.date}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      m.status === 'Completed'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : m.status === 'In Progress'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-slate-900 text-slate-400 border border-slate-700'
                    }`}>
                      {m.status}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-white text-base">{m.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. GOVERNANCE FRAMEWORK */}
        {activeTab === 'governance' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-4">
              <h3 className="font-serif text-lg font-bold text-white">Built on Integrity. Governed for Long-Term Value.</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                GemReserve maintains strict separation of duties across asset origination, independent laboratory testing, depository vaulting, and smart contract administration. No single entity possesses unilateral authority to mint tokens without verified physical deposit.
              </p>
            </div>
          </div>
        )}

        {/* 4. RISK DISCLOSURE */}
        {activeTab === 'risk' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#0B0D13] border border-amber-900/50 space-y-4">
              <div className="flex items-center gap-2 text-[#E5B54E]">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-serif text-lg font-bold">Mandatory Risk Disclosure</h3>
              </div>
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <p>
                  1. <strong>Valuation Fluctuations:</strong> Precious gemstones are alternative physical assets whose valuations depend on market demand, international auction benchmarks, and consumer sentiment. Past price performance does not guarantee future valuation stability.
                </p>
                <p>
                  2. <strong>Regulatory Evolution:</strong> Digital asset legislation and security token classifications vary by jurisdiction. Certain features, including secondary transfers and DeFi collateralization, remain subject to future Lithuanian and international regulatory approvals.
                </p>
                <p>
                  3. <strong>Pre-Launch Status:</strong> GemReserve is currently in pre-launch development. No public token sale or trading is active on this website.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. ANTI-FRAUD NOTICE */}
        {activeTab === 'anti-fraud' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#0B0D13] border border-rose-950 space-y-4">
              <div className="flex items-center gap-2 text-rose-400">
                <Shield className="w-5 h-5" />
                <h3 className="font-serif text-lg font-bold">Anti-Fraud & Official Communications Notice</h3>
              </div>
              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <p>
                  • <strong>Official Domain:</strong> GemReserve operates exclusively from <strong>https://gemreserve.io</strong>. We will never conduct token sales via Telegram, WhatsApp, or unsolicited email DMs.
                </p>
                <p>
                  • <strong>No Unofficial Tokens:</strong> Any token or smart contract purporting to be GemReserve outside official communications is fraudulent. Always verify smart contract addresses via official digital passports.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 6. CONTACT GEMRESERVE */}
        {activeTab === 'contact' && (
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <h2 className="font-serif text-2xl font-bold text-white">Contact {COMPANY.legalName}</h2>
              <p className="text-sm text-slate-400">{COMPANY.address} · Company code: {COMPANY.companyCode}</p>
              <p className="text-xs text-slate-400">Select your inquiry department for direct routing to our GemVault Capital Vilnius executive team.</p>
            </div>

            {contactSubmitted ? (
              <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="font-serif font-bold text-white">Inquiry Dispatched Successfully</h3>
                <p className="text-xs text-slate-300">Our departmental officer will respond within 1 business day.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="text-slate-300 block mb-1">Inquiry Department</label>
                  <select
                    value={inquiryDept}
                    onChange={(e) => setInquiryDept(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]"
                  >
                    <option>General Inquiries</option>
                    <option>Gemstone Owners & Originators</option>
                    <option>Institutional Participants & Family Offices</option>
                    <option>Enterprise Tokenization Services</option>
                    <option>Technology Licensing & White-Label</option>
                    <option>Media & Press Relations</option>
                    <option>Legal & Compliance</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 block mb-1">Full Name</label>
                  <input required type="text" placeholder="Lord / Dr. / Ms. Full Name" className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]" />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1">Corporate Email Address</label>
                  <input required type="email" placeholder="contact@organization.ch" className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]" />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1">Message / Proposal Summary</label>
                  <textarea required rows={4} placeholder="Describe your asset portfolio, integration requirements, or allocation scope..." className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]" />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wider uppercase cursor-pointer transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
