import React, { useState, useRef, useEffect } from 'react';
import siteLogo from '../assets/Logo (1).png';
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight,
  Gem,
  Sparkles,
  Shield,
  Layers,
  Building2,
  Database,
  Cpu,
  FileCheck2,
  ExternalLink,
  Lock,
  BarChart3,
  UserCheck,
  Globe,
  Tag,
  HelpCircle,
  BookOpen,
  Scale,
  ShieldAlert,
  Wallet,
  Coins,
  FileText
} from 'lucide-react';
import { EnterpriseButton } from './EnterpriseButton';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenWallet: () => void;
  walletAddress: string | null;
}

interface NavItemChild {
  name: string;
  route: string;
  desc: string;
  icon?: React.ReactNode;
}

interface NavItem {
  id: string;
  label: string;
  shortLabel?: string;
  route: string;
  children?: NavItemChild[];
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenWaitlist,
  onOpenWallet,
  walletAddress
}) => {
  const isHome = currentRoute === '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on escape key or resize
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const navItems: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      route: '/',
      children: [
        { name: 'Home Overview', route: '/', desc: 'GemReserve platform introduction and launch story', icon: <Gem className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Platform Overview', route: '/platform/how-it-works', desc: 'From physical vault to digital token', icon: <Layers className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'All Gemstone Programs', route: '/assets/programs', desc: 'Reserve assets and gemstone program overview', icon: <Sparkles className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Early Participation', route: '/participation/program', desc: 'Pre-launch participation and access mechanics', icon: <Coins className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'platform',
      label: 'Platform',
      route: '/platform',
      children: [
        { name: 'How GemReserve Works', route: '/platform/how-it-works', desc: 'From physical vault to digital token', icon: <Layers className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: '12-Layer Infrastructure', route: '/platform/infrastructure', desc: 'Enterprise architecture stack', icon: <Cpu className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Gemstone Tokenization', route: '/platform/tokenization', desc: 'ERC-3643 standard & token lifecycle', icon: <Sparkles className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Independent Verification', route: '/platform/verification', desc: 'SSEF, Gübelin & GIA dual grading', icon: <FileCheck2 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Lithuanian secure custody Custody', route: '/platform/custody', desc: 'Vilnius high-security vaults', icon: <Building2 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Proof of Reserves', route: '/platform/proof-of-reserves', desc: 'Chainlink PoR oracle verification', icon: <Database className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Physical Redemption', route: '/platform/redemption', desc: 'Armored courier delivery', icon: <Shield className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'assets',
      label: 'Gemstones',
      shortLabel: 'Assets',
      route: '/assets',
      children: [
        { name: 'All Gemstone Programs', route: '/assets/programs', desc: 'Rubies, emeralds, sapphires, diamonds', icon: <Sparkles className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Asset Registry', route: '/assets/registry', desc: 'On-chain verifiable reserve records', icon: <Database className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Digital Asset Passports', route: '/assets/passports', desc: 'Interactive gemological certificate viewer', icon: <FileText className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Master Gemstone Profiles', route: '/assets/individual', desc: 'Explore all 10 flagship gemstones', icon: <Gem className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'participation',
      label: 'Participation',
      route: '/participation',
      children: [
        { name: 'Early Participation Program', route: '/participation/program', desc: 'Pre-launch allocation & mechanics', icon: <Coins className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Acquisition Flow', route: '/participation/acquisition', desc: 'Step-by-step participant journey', icon: <ArrowRight className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: '20% Discount Methodology', route: '/participation/discount-methodology', desc: 'Institutional valuation & arbitrage', icon: <BarChart3 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Eligibility & KYC/KYB', route: '/participation/eligibility', desc: 'Investor onboarding requirements', icon: <UserCheck className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Restricted Jurisdictions', route: '/participation/restricted-jurisdictions', desc: 'Legal country eligibility matrix', icon: <Globe className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'business',
      label: 'Enterprise',
      shortLabel: 'Business',
      route: '/business',
      children: [
        { name: 'Originators & Mine Owners', route: '/business/owners', desc: 'Monetize gemstone yields with liquidity', icon: <Building2 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Institutional Buyers & Funds', route: '/business/buyers', desc: 'Direct access to certified reserves', icon: <BarChart3 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Enterprise Tokenization Suites', route: '/business/enterprise', desc: 'Custom private vaults & tokenization', icon: <Cpu className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'White-Label Engine', route: '/business/white-label', desc: 'Turnkey Lithuanian digital-asset reserve infrastructure', icon: <Sparkles className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Market Thesis & Research', route: '/business/future', desc: 'Why gemstones are the next major RWA', icon: <FileText className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'resources',
      label: 'Resources',
      route: '/resources',
      children: [
        { name: 'Knowledge Hub', route: '/resources/hub', desc: 'Central research & gemological data', icon: <BookOpen className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Documents Library', route: '/resources/documents', desc: 'Technical & appraisal reports', icon: <FileText className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Technical Whitepaper', route: '/resources/whitepaper', desc: 'Comprehensive architecture & legal thesis', icon: <FileCheck2 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Investor Presentation', route: '/resources/presentation', desc: 'Executive deck & market overview', icon: <BarChart3 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Press & Announcements', route: '/resources/news', desc: 'Corporate development & updates', icon: <Sparkles className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Frequently Asked Questions', route: '/resources/faq', desc: 'Platform, custody, lab & token FAQs', icon: <HelpCircle className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'company',
      label: 'Company',
      route: '/company',
      children: [
        { name: 'About GemReserve', route: '/company/about', desc: 'Mission, Lithuanian heritage & vision', icon: <Building2 className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Corporate Status Dashboard', route: '/company/status', desc: 'Completed / In Progress / Planned roadmap', icon: <Layers className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Governance Framework', route: '/company/governance', desc: 'Integrity, oversight & regulatory compliance', icon: <Scale className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Risk Disclosure', route: '/company/risk', desc: 'Gemstone asset & blockchain disclosures', icon: <ShieldAlert className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Anti-Fraud Notice', route: '/company/anti-fraud', desc: 'Official communications verification', icon: <Lock className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Contact Enterprise Desk', route: '/company/contact', desc: 'Vilnius office routing', icon: <Globe className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    },
    {
      id: 'portal',
      label: 'Portal',
      route: '/portal',
      children: [
        { name: 'Participant Portal', route: '/portal/participant', desc: 'Portfolio tracking and wallet management', icon: <Wallet className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Redemption Portal', route: '/portal/redemption', desc: 'Physical redemption and fulfillment workflow', icon: <Shield className="w-3.5 h-3.5 text-[#E5B54E]" /> },
        { name: 'Secure Access', route: '/portal/participant', desc: 'Connect wallet and review reserve status', icon: <Lock className="w-3.5 h-3.5 text-[#E5B54E]" /> }
      ]
    }
  ];

  const handleNavClick = (route: string) => {
    onNavigate(route);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMobileSection = (id: string) => {
    setMobileExpandedSection(mobileExpandedSection === id ? null : id);
  };

  return (
    <header className={`${currentRoute === '/platform/how-it-works' || currentRoute === '/participation/acquisition' || currentRoute === '/resources/presentation' ? '' : 'sticky top-0'} z-40 bg-[#07080B]/95 backdrop-blur-xl border-b border-[#1A1C24] select-none transition-all`}>
      <div className="border-b border-[#1A1C24] bg-[#050609] px-4 py-1 text-center text-[9px] font-semibold tracking-[0.12em] text-[#E5B54E] sm:text-[10px]">Pre-Launch — Registration of Interest Only</div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
          
          {/* ========================================================================= */}
          {/* ZONE 1: BRAND LOGO */}
          {/* ========================================================================= */}
          <div 
            onClick={() => handleNavClick('/')}
            className="flex items-center cursor-pointer group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54E] rounded-lg p-1 transition-all"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('/')}
            aria-label="GemReserve.io Homepage"
          >
            <div className="relative h-10 w-36 sm:h-11 sm:w-40 flex items-center justify-center overflow-hidden">
              <img 
                 src={siteLogo} 
                alt="GemReserve" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform" 
              />
            </div>
          </div>

          {/* ========================================================================= */}
          {/* ZONE 2: NAVIGATION LINKS (Single-Line, Responsive Desktop) */}
          {/* ========================================================================= */}
          <nav 
            ref={dropdownRef} 
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
            onMouseLeave={handleMouseLeave}
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isOpen = activeDropdown === item.id;
              const isActive = item.id === 'home'
                ? currentRoute === '/'
                : item.id === 'portal'
                  ? currentRoute.startsWith('/portal')
                  : currentRoute.startsWith(item.route) || (item.id === 'platform' && currentRoute.startsWith('/platform'));

              return (
                <div 
                  key={item.id} 
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                >
                  <button
                    onClick={() => setActiveDropdown(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[12.5px] xl:text-[13px] font-medium transition-all rounded-lg cursor-pointer whitespace-nowrap ${
                      isActive || isOpen
                        ? 'text-[#F3E0A3] bg-[#D4AF37]/10 border border-[#D4AF37]/30 shadow-[0_0_12px_rgba(212,175,55,0.15)]'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900/60 border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-400 ${isOpen ? 'rotate-180 text-[#E5B54E]' : ''}`} />
                  </button>

                  {/* High-End Luxury Dropdown Panel */}
                  {isOpen && (
                    <div 
                      className="absolute top-full left-0 mt-2 w-80 bg-[#0B0D14]/98 border border-[#D4AF37]/35 rounded-2xl p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      role="menu"
                    >
                      {/* Category Header */}
                      <div className="text-[10px] uppercase font-bold tracking-widest text-[#E5B54E] px-3 py-1.5 border-b border-slate-800/80 mb-1.5 flex items-center justify-between">
                        <span>{item.label}</span>
                        <span className="text-[9px] text-[#C59B27] font-mono font-medium px-1.5 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                          LITHUANIAN DIGITAL ASSET
                        </span>
                      </div>

                      {/* Dropdown Items */}
                      <div className="space-y-1">
                        {item.children?.map((child) => (
                          <div
                            key={child.route}
                            onClick={() => handleNavClick(child.route)}
                            role="menuitem"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && handleNavClick(child.route)}
                            className="p-2.5 rounded-xl hover:bg-slate-900/90 cursor-pointer transition-all group/item flex items-start gap-2.5 border border-transparent hover:border-slate-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5B54E]"
                          >
                            <div className="mt-0.5 p-1 rounded-md bg-slate-900/80 border border-slate-800 group-hover/item:border-[#D4AF37]/40 group-hover/item:bg-[#D4AF37]/10 transition-colors shrink-0">
                              {child.icon || <Gem className="w-3.5 h-3.5 text-[#E5B54E]" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold text-slate-200 group-hover/item:text-[#F3E0A3] flex items-center justify-between transition-colors">
                                <span className="truncate">{child.name}</span>
                                <ArrowRight className="w-3 h-3 text-slate-600 group-hover/item:text-[#E5B54E] group-hover/item:translate-x-0.5 transition-all opacity-0 group-hover/item:opacity-100 shrink-0 ml-1" />
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1 group-hover/item:text-slate-300">
                                {child.desc}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick Footer Action inside Dropdown */}
                      <div className="mt-2 pt-2 border-t border-slate-800/80 px-2 flex items-center justify-between text-[11px]">
                        <button
                          onClick={() => handleNavClick(item.route)}
                          className="text-[#C59B27] hover:text-[#F3E0A3] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>View {item.label} Overview</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* ========================================================================= */}
          {/* ZONE 3: PRIMARY ACTIONS (Desktop & Tablet) */}
          {/* ========================================================================= */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* All Gemstone Programs Button */}
            <EnterpriseButton
              size="sm"
              onClick={() => handleNavClick('/assets/programs')}
              className="!text-[13px] !py-1.5 !px-3.5 shadow-md"
            >
              <span>All Gemstone Programs</span>
            </EnterpriseButton>

            {/* Portal / Wallet Button */}
            <button
              onClick={() => {
                if (walletAddress) {
                  handleNavClick('/portal/participant');
                } else {
                  onOpenWallet();
                }
              }}
              className="px-3.5 py-1.5 rounded-[7px] bg-[#0A0C12] hover:bg-slate-900 border border-slate-700/80 hover:border-[#D4AF37]/50 text-slate-200 hover:text-white font-medium text-xs transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5B54E]"
            >
              {walletAddress ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0" />
                  <span className="font-mono text-[11px]">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </span>
                </>
              ) : (
                <>
                  <Wallet className="w-3.5 h-3.5 text-[#E5B54E]" />
                  <span>Portal</span>
                </>
              )}
            </button>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE TOGGLE & ACTION BUTTON */}
          {/* ========================================================================= */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenWaitlist}
              className="px-2.5 py-1.5 rounded-[7px] bg-gradient-to-b from-[#F3D477] to-[#C48B24] text-black font-bold text-[11px] shadow-sm active:scale-95 transition-transform"
            >
              Waitlist
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54E] cursor-pointer"
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER / ACCORDION NAVIGATION */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[105px] sm:top-[113px] bottom-0 bg-[#07080B]/98 backdrop-blur-2xl border-b border-slate-800 z-50 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
          
          {/* Scrollable Nav Area */}
          <div className="p-4 sm:p-6 space-y-3 flex-1 overflow-y-auto">
            
            {/* Lithuanian Certification Notice */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-[#141824] to-[#0A0C12] border border-[#D4AF37]/30 flex items-center justify-between text-xs text-slate-300 mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#E5B54E]" />
                <span className="font-semibold text-white">Lithuanian digital-asset Gemstone Infrastructure</span>
              </div>
              <span className="text-[10px] font-mono text-[#E5B54E] bg-[#E5B54E]/10 px-2 py-0.5 rounded border border-[#E5B54E]/30">
                VILNIUS
              </span>
            </div>

            {/* Accordion Menu Items */}
            {navItems.map((item) => {
              const isExpanded = mobileExpandedSection === item.id;
              const isActive = item.id === 'home'
                ? currentRoute === '/'
                : item.id === 'portal'
                  ? currentRoute.startsWith('/portal')
                  : currentRoute.startsWith(item.route) || (item.id === 'platform' && currentRoute.startsWith('/platform'));

              return (
                <div key={item.id} className="border border-slate-800/80 rounded-xl bg-slate-950/60 overflow-hidden">
                  <div 
                    onClick={() => toggleMobileSection(item.id)}
                    className="p-3.5 flex items-center justify-between cursor-pointer text-sm font-semibold transition-colors select-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`${isActive ? 'text-[#F3E0A3]' : 'text-white'}`}>
                        {item.label}
                      </span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5B54E]" />
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#E5B54E]' : ''}`} />
                  </div>

                  {isExpanded && item.children && (
                    <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-slate-900 bg-[#0A0C12]/90">
                      {item.children.map((child) => (
                        <div
                          key={child.route}
                          onClick={() => handleNavClick(child.route)}
                          className="p-2.5 rounded-lg hover:bg-slate-900 text-xs text-slate-300 hover:text-[#E5B54E] cursor-pointer flex items-start gap-2 transition-colors"
                        >
                          <div className="mt-0.5 shrink-0">
                            {child.icon || <Gem className="w-3.5 h-3.5 text-[#E5B54E]" />}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-200 hover:text-[#E5B54E]">
                              {child.name}
                            </div>
                            <div className="text-[10.5px] text-slate-400 line-clamp-1 mt-0.5">
                              {child.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Portal Link */}
            <div 
              onClick={() => handleNavClick('/portal/participant')}
              className="p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/60 flex items-center justify-between cursor-pointer text-sm font-semibold text-slate-200 hover:text-[#E5B54E]"
            >
              <div className="flex items-center gap-2.5">
                <Wallet className="w-4 h-4 text-[#E5B54E]" />
                <span>Participant & Redemption Portal</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </div>

          </div>

          {/* Sticky Bottom Actions in Drawer */}
          <div className="p-4 border-t border-slate-800 bg-[#07080B] space-y-2.5">
            <EnterpriseButton
              size="full"
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick('/assets/programs');
              }}
              className="!py-3 !text-sm"
            >
              <span>All Gemstone Programs</span>
            </EnterpriseButton>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWaitlist();
                }}
                className="py-2.5 rounded-[7px] bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs text-center"
              >
                Join Waitlist (20% Off)
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('/portal/participant');
                }}
                className="py-2.5 rounded-[7px] bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs text-center"
              >
                {walletAddress ? 'Portfolio Portal' : 'Connect Wallet'}
              </button>
            </div>
          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;
