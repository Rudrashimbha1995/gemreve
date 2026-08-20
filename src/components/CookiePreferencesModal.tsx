import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

export const CookiePreferencesModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  if (!isVisible) return null;

  return (
    <aside aria-label="Cookie consent" className="fixed bottom-4 right-4 z-50 w-full max-w-sm bg-[#0C0E14] border border-[#2A2D3A] rounded-xl p-5 shadow-2xl text-slate-300 font-sans text-xs">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-200 tracking-wider">
          <span className="text-[#E5B54E]">◎</span>
          <span>COOKIE PREFERENCES</span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-500 hover:text-slate-300 transition-colors p-0.5 rounded"
          aria-label="Close cookie banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Description */}
      <p className="text-[11.5px] text-slate-400 leading-relaxed mb-3">
        This website uses essential cookies required for operation. Analytics and marketing technologies are used only with your consent and can be changed or withdrawn at any time.{' '}
        <a href="#cookie-policy" className="text-[#E5B54E] hover:underline">
          Cookie Policy
        </a>
      </p>

      {/* Checkboxes */}
      <div className="space-y-2 mb-4 bg-[#07080C] p-2.5 rounded-lg border border-slate-800/80">
        
        {/* Essential */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-slate-300">Essential (always active)</span>
          <div className="w-4 h-4 rounded bg-slate-700/80 flex items-center justify-center text-slate-300">
            <Check className="w-3 h-3 text-slate-300" />
          </div>
        </div>

        {/* Analytics */}
        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-[11px] text-slate-300">Analytics</span>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-[#E5B54E] focus:ring-0 cursor-pointer accent-[#E5B54E]"
          />
        </label>

        {/* Marketing */}
        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-[11px] text-slate-300">Marketing</span>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-[#E5B54E] focus:ring-0 cursor-pointer accent-[#E5B54E]"
          />
        </label>
      </div>

      {/* Buttons */}
      <div className="space-y-2">
        <button
          onClick={() => setIsVisible(false)}
          className="w-full py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs tracking-wide transition-all shadow-md cursor-pointer"
        >
          Accept all
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setIsVisible(false)}
            className="py-2 px-2 rounded-md bg-[#13151F] hover:bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-medium transition-colors cursor-pointer text-center"
          >
            Save my choices
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="py-2 px-2 rounded-md bg-[#13151F] hover:bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-medium transition-colors cursor-pointer text-center"
          >
            Essential only
          </button>
        </div>
      </div>

    </aside>
  );
};
