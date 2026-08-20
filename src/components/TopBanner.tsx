import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check, ShieldCheck } from 'lucide-react';

interface TopBannerProps {
  onOpenWaitlist?: () => void;
  onOpenCalculator?: () => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onOpenWaitlist, onOpenCalculator }) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
    { code: 'fr', label: 'Français' },
    { code: 'it', label: 'Italiano' },
    { code: 'zh', label: '中文 (Chinese)' },
    { code: 'ja', label: '日本語 (Japanese)' },
    { code: 'ar', label: 'العربية (Arabic)' }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-black border-b border-[#76500c] text-[10px] sm:text-[11px] tracking-wide text-slate-300 select-none z-50 relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2">
        
        {/* Left Bullet and Announcement */}
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <img src="/homepage/icons/scalable-svg/announcement-gem.svg" alt="" className="h-4 w-4 shrink-0" />
          <span className="text-slate-300 font-semibold tracking-widest uppercase truncate text-[10px] sm:text-[11px]">
            GEMRESERVE.IO IS A SWISS COMPANY BUILDING THE BRIDGE BETWEEN THE WORLD OF PRECIOUS GEMSTONES AND THE FUTURE OF DIGITAL ASSETS.
          </span>
          <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#E5B54E]/10 border border-[#E5B54E]/30 text-[#F5D77F] text-[9.5px] font-mono font-medium">
            <ShieldCheck className="w-3 h-3 text-[#E5B54E]" />
            LITHUANIAN DIGITAL-ASSET COMPLIANT
          </span>
        </div>

        {/* Right Action & Language Selector */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0" ref={dropdownRef}>
          {onOpenCalculator && (
            <button
              onClick={onOpenCalculator}
              className="hidden lg:inline-flex items-center gap-1 text-[#E5B54E] hover:text-[#F3E0A3] transition-colors cursor-pointer text-[10.5px]"
            >
              <span>Login</span>
              <span className="text-slate-600">|</span>
            </button>
          )}

          <button onClick={onOpenWaitlist} className="hidden rounded-full border border-[#d8bc77] px-3 py-1 text-[#edb52f] sm:inline-flex [background-image:url('/homepage/ui-shapes/header-waitlist-button-outline.svg')] [background-size:100%_100%]">Join Waitlist</button><div className="relative hidden">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 sm:gap-1.5 text-slate-400 hover:text-slate-200 transition-colors py-0.5 px-1.5 sm:px-2 rounded hover:bg-slate-900 cursor-pointer text-[10px] sm:text-[11px]"
              aria-label="Select Language"
            >
              <Globe className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-slate-400" />
              <span className="hidden xs:inline">{selectedLang}</span>
              <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-40 sm:w-44 bg-[#0B0D13] border border-slate-800 rounded-lg p-1 shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-800/80 mb-1">
                  Select Language
                </div>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedLang(lang.label);
                      setLangDropdownOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded text-left text-[10.5px] sm:text-[11px] text-slate-300 hover:text-[#E5B54E] hover:bg-slate-900 cursor-pointer transition-colors"
                  >
                    <span>{lang.label}</span>
                    {selectedLang === lang.label && <Check className="w-3 h-3 text-[#E5B54E]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
