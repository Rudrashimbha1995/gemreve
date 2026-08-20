import React from 'react';
import { COMPANY } from '../data/company';
import { ArrowRight, ShieldCheck, Lock, Gem } from 'lucide-react';
import siteLogo from '../assets/Logo (1).png';

interface FooterProps {
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  isHome?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWaitlist, isHome = false }) => {
  if (isHome) {
    return <HomeFooter onNavigate={onNavigate} onOpenWaitlist={onOpenWaitlist} />;
  }

  return (
    <footer className="bg-[#050609] border-t border-[#181A22] text-slate-400 font-sans text-xs pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Row: Brand and CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-slate-900">
          
          <div className="flex items-center gap-3">
            <div 
              onClick={() => onNavigate('/')}
              className="h-10 w-36 flex items-center justify-center overflow-hidden cursor-pointer transition-transform hover:scale-105"
            >
              <img 
                  src={siteLogo} 
                alt="GemReserve" 
                className="w-full h-full object-contain" 
              />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.15em] text-[#C59B27] uppercase">
              <img src="/homepage/icons/scalable-svg/brand-shield.svg" alt="Lithuanian Jurisdiction" className="w-3.5 h-3.5 rounded-xs" />
              <span>{COMPANY.legalName} · LITHUANIAN DIGITAL ASSET INFRASTRUCTURE</span>
            </div>
          </div>

          {/* Social Row & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 mr-2">
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="w-8 h-8 rounded-lg bg-[#0E1017] border border-slate-800 hover:border-[#E5B54E]/60 flex items-center justify-center p-2 transition-colors group">
                <img src="/homepage/icons/scalable-svg/social-x.svg" alt="X" className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-lg bg-[#0E1017] border border-slate-800 hover:border-[#E5B54E]/60 flex items-center justify-center p-2 transition-colors group">
                <img src="/homepage/icons/scalable-svg/social-linkedin.svg" alt="LinkedIn" className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-8 h-8 rounded-lg bg-[#0E1017] border border-slate-800 hover:border-[#E5B54E]/60 flex items-center justify-center p-2 transition-colors group">
                <img src="/homepage/icons/scalable-svg/social-telegram.svg" alt="Telegram" className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://medium.com" target="_blank" rel="noopener noreferrer" aria-label="Medium" className="w-8 h-8 rounded-lg bg-[#0E1017] border border-slate-800 hover:border-[#E5B54E]/60 flex items-center justify-center p-2 transition-colors group">
                <img src="/homepage/icons/scalable-svg/social-medium.svg" alt="Medium" className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-lg bg-[#0E1017] border border-slate-800 hover:border-[#E5B54E]/60 flex items-center justify-center p-2 transition-colors group">
                <img src="/homepage/icons/scalable-svg/social-youtube.svg" alt="YouTube" className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform" />
              </a>
            </div>

            <button
              onClick={() => onNavigate('/assets/explore')}
              className="enterprise-btn-sm !py-2 !px-4 !text-xs cursor-pointer"
            >
              <span>Explore Registry</span>
              <span className="arrow">→</span>
            </button>
            <button
              onClick={onOpenWaitlist}
              className="enterprise-btn-sm !py-2 !px-4 !text-xs cursor-pointer"
            >
              <span>Join Waitlist (20% Off)</span>
              <span className="arrow">→</span>
            </button>
          </div>
        </div>

        {/* Directory Navigation Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 text-xs">
          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Platform</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/platform/how-it-works')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">How It Works</button>
              <button onClick={() => onNavigate('/platform/infrastructure')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Infrastructure</button>
              <button onClick={() => onNavigate('/platform/tokenization')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Tokenization</button>
              <button onClick={() => onNavigate('/platform/verification')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Lab Verification</button>
              <button onClick={() => onNavigate('/platform/custody')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Lithuanian Custody</button>
              <button onClick={() => onNavigate('/platform/proof-of-reserves')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Proof of Reserves</button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Gemstone Assets</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/assets/explore')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Explore Gemstones</button>
              <button onClick={() => onNavigate('/assets/programs')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Asset Programs</button>
              <button onClick={() => onNavigate('/assets/registry')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Asset Registry</button>
              <button onClick={() => onNavigate('/assets/passports')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Digital Passports</button>
              <button onClick={() => onNavigate('/assets/individual')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Master Gems</button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Participation</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/participation/program')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Early Program</button>
              <button onClick={() => onNavigate('/participation/acquisition')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Acquisition Flow</button>
              <button onClick={() => onNavigate('/participation/discount-methodology')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">20% Discount Model</button>
              <button onClick={() => onNavigate('/participation/eligibility')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Eligibility & KYC</button>
              <button onClick={() => onNavigate('/participation/restricted-jurisdictions')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Jurisdictions</button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Enterprise</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/business/owners')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Originators & Mines</button>
              <button onClick={() => onNavigate('/business/buyers')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Buyers & Collectors</button>
              <button onClick={() => onNavigate('/business/enterprise')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Enterprise Suites</button>
              <button onClick={() => onNavigate('/business/white-label')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">White-Label Engine</button>
              <button onClick={() => onNavigate('/business/future')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Market Thesis</button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Resources</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/resources/hub')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Knowledge Hub</button>
              <button onClick={() => onNavigate('/resources/documents')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Documents Library</button>
              <button onClick={() => onNavigate('/resources/whitepaper')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Whitepaper</button>
              <button onClick={() => onNavigate('/resources/presentation')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Presentation Deck</button>
              <button onClick={() => onNavigate('/resources/news')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Announcements</button>
              <button onClick={() => onNavigate('/resources/faq')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">FAQ</button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[#E5B54E] font-serif font-bold text-[11px] uppercase tracking-wider">Company & Legal</div>
            <div className="flex flex-col space-y-1.5 text-slate-400">
              <button onClick={() => onNavigate('/company/about')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">About GemReserve</button>
              <button onClick={() => onNavigate('/company/status')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Corporate Status</button>
              <button onClick={() => onNavigate('/company/governance')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Governance</button>
              <button onClick={() => onNavigate('/company/risk')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Risk Disclosure</button>
              <button onClick={() => onNavigate('/company/anti-fraud')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Anti-Fraud Notice</button>
              <button onClick={() => onNavigate('/company/contact')} className="text-left hover:text-[#E5B54E] transition-colors cursor-pointer">Contact Us</button>
            </div>
          </div>
        </div>

        {/* Mandatory Regulatory Disclosure Box */}
        <div className="p-4 rounded-xl bg-[#090A0E] border border-[#242633] text-[11px] text-slate-400 leading-relaxed font-sans">
          <p>
            <strong className="text-[#E5B54E] font-semibold tracking-wide">MANDATORY DISCLOSURE:</strong> {COMPANY.legalName} is currently developing GemReserve under applicable Lithuanian and European Union requirements. No tokens are being offered or sold through this website. Any future token generation and availability will be subject to applicable regulatory approvals, verified physical asset reservation, independent lab grading, institutional custody in Lithuania, jurisdictional eligibility, KYC/KYB sanctions screening and approval. GemReserve does not offer tokens to retail investors in restricted jurisdictions. Nothing on this website constitutes investment, legal, or tax advice.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-900 text-[11px] text-slate-500">
          
          <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start">
            <button onClick={() => onNavigate('/company/risk')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Legal & Disclosures
            </button>
            <button onClick={() => onNavigate('/company/governance')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Governance
            </button>
            <button onClick={() => onNavigate('/company/risk')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Risk Disclosure
            </button>
            <button onClick={() => onNavigate('/company/anti-fraud')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Anti-Fraud Notice
            </button>
            <button onClick={() => onNavigate('/company/contact')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Contact Desk
            </button>
          </div>

          <div className="text-center md:text-right">
            © 2026 {COMPANY.legalName}. GemReserve digital gemstone infrastructure. All rights reserved.
          </div>

        </div>

      </div>
    </footer>
  );
};

const HomeFooter: React.FC<FooterProps> = ({ onNavigate, onOpenWaitlist }) => (
  <footer className="border-t border-[#76500c] bg-[#05090a] px-4 pb-4 pt-6 text-[10px] text-slate-300">
    <div className="mx-auto grid max-w-[1300px] gap-6 md:grid-cols-[1.45fr_repeat(7,minmax(0,1fr))]">
      <div>
        <img src={siteLogo} alt="GemReserve" className="h-12 w-40 object-contain object-left" />
        <p className="mt-3 max-w-[190px] leading-[1.55]">GemReserve.io is a Swiss company building the bridge between the world of precious gemstones and the future of digital assets.</p>
        <p className="mt-3 text-[#e5b54e]">Zurich, Switzerland</p>
        <div className="mt-3 flex gap-2"><span className="rounded-full border border-[#76500c] px-2 py-1">X</span><span className="rounded-full border border-[#76500c] px-2 py-1">in</span><span className="rounded-full border border-[#76500c] px-2 py-1">➤</span></div>
      </div>
      {[
        ['PLATFORM', [['Overview', '/platform'], ['Features', '/platform/how-it-works'], ['Security', '/platform/custody'], ['Proof of Reserves', '/platform/proof-of-reserves'], ['Integrations', '/platform/infrastructure']]],
        ['ASSETS', [['All Gemstones', '/assets/explore'], ['Gemstone Catalog', '/assets/programs'], ['Asset Registry', '/assets/registry'], ['Digital Asset Passports', '/assets/passports']]],
        ['HOW IT WORKS', [['Our Process', '/platform/how-it-works'], ['Verification', '/platform/verification'], ['Custody & Vaults', '/platform/custody'], ['Tokenization', '/platform/tokenization'], ['Redemption', '/platform/redemption']]],
        ['TECHNOLOGY', [['Blockchain', '/platform/tokenization'], ['Smart Contracts', '/platform/tokenization'], ['Security', '/platform/custody'], ['Transparency', '/platform/proof-of-reserves']]],
        ['ENTERPRISE', [['Enterprise Solutions', '/business/enterprise'], ['Tokenization Services', '/business/enterprise'], ['API Integration', '/business/white-label'], ['White-Label Platform', '/business/white-label']]],
        ['INVESTORS', [['Investor Overview', '/participation/program'], ['Benefits', '/participation/program'], ['Token Utility', '/participation/acquisition'], ['Roadmap', '/business/future']]],
        ['COMPANY', [['About Us', '/company/about'], ['Our Partners', '/company/governance'], ['Governance', '/company/governance'], ['Careers', '/company/contact'], ['News & Announcements', '/resources/news'], ['Contact Us', '/company/contact']]],
        ['EARLY PARTICIPATION', [['Early Access', '/participation/program'], ['Waitlist Benefits', '/participation/program'], ['Eligibility & KYC', '/participation/eligibility'], ['How to Participate', '/participation/acquisition'], ['FAQ', '/resources/faq']]]
      ].map(([heading, links]) => <div key={heading as string}><h2 className="mb-3 font-serif text-[10px] text-[#e5b54e]">{heading as string}</h2><div className="flex flex-col gap-2">{(links as [string, string][]).map(([label, route]) => <button key={label} onClick={() => onNavigate(route)} className="text-left hover:text-[#e5b54e]">{label}</button>)}</div></div>)}
    </div>
    <div className="mx-auto mt-5 flex max-w-[1300px] flex-col gap-2 border-t border-[#76500c]/60 pt-3 text-[10px] sm:flex-row sm:items-center sm:justify-between"><span>© 2025 GemReserve.io. All rights reserved.</span><span className="font-serif text-[#e5b54e]">✧ Built on Trust. Backed by Gems.</span><span className="font-serif tracking-[2px] text-[#e5b54e]">OWN. TRADE. REDEEM.</span></div>
  </footer>
);
