import React, { useState } from 'react';
import { X, Calculator, Sparkles, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

interface DiscountCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWaitlist: () => void;
}

export const DiscountCalculatorModal: React.FC<DiscountCalculatorModalProps> = ({
  isOpen,
  onClose,
  onOpenWaitlist
}) => {
  const [allocation, setAllocation] = useState<number>(100000);
  const [expectedAnnualAppreciation, setExpectedAnnualAppreciation] = useState<number>(14); // 14% historical high-end colored gemstones CAGR
  const [holdingYears, setHoldingYears] = useState<number>(3);

  if (!isOpen) return null;

  // With 20% discount: For $100k capital paid, you get $125k of physical gemstone retail value (25% instant equity gain = $100k / 0.8)
  const retailGemstoneAssetValue = allocation / 0.8;
  const instantDiscountEquityGain = retailGemstoneAssetValue - allocation;
  
  // Future compounded value of the underlying physical gemstone
  const futureAssetValue = retailGemstoneAssetValue * Math.pow(1 + expectedAnnualAppreciation / 100, holdingYears);
  const totalNetProfit = futureAssetValue - allocation;
  const totalRoiPercent = (totalNetProfit / allocation) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0A0C12] border border-[#D4AF37]/50 rounded-2xl shadow-[0_0_60px_rgba(212,175,55,0.25)] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#09141A] px-6 py-4 border-b border-[#543512] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#131F25] border border-[#AE7E3D] flex items-center justify-center p-1.5">
              <img
                src="/20-percent-discount-methodology/icons/scalable-svg/discount-calculator.svg"
                alt="Calculator"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-slate-100 uppercase tracking-wider">
                20% Pre-Launch Discount Calculator
              </h3>
              <p className="text-[10px] text-[#D8BC77] font-mono">
                INSTITUTIONAL GEMSTONE VALUATION ARBITRAGE MODEL
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Sliders Area */}
          <div className="space-y-4">
            
            {/* Allocation Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-slate-300 mb-1.5">
                <span>Intended Investment Allocation (USD):</span>
                <span className="font-mono text-base text-[#F2C94C] font-bold">
                  ${allocation.toLocaleString()} USD
                </span>
              </div>
              <input
                type="range"
                min="10000"
                max="1000000"
                step="5000"
                value={allocation}
                onChange={e => setAllocation(Number(e.target.value))}
                className="w-full accent-[#E6B042] bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>$10,000</span>
                <span>$250,000</span>
                <span>$500,000</span>
                <span>$1,000,000</span>
              </div>
            </div>

            {/* Holding Period */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-slate-300 mb-1.5">
                  <span>Holding Horizon:</span>
                  <span className="font-mono text-sm text-amber-300">{holdingYears} Years</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 5].map(yrs => (
                    <button
                      key={yrs}
                      type="button"
                      onClick={() => setHoldingYears(yrs)}
                      className={`flex-1 py-1.5 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                        holdingYears === yrs
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {yrs}Y
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-slate-300 mb-1.5">
                  <span>Gem Market CAGR:</span>
                  <span className="font-mono text-sm text-amber-300">{expectedAnnualAppreciation}% / yr</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="24"
                  step="1"
                  value={expectedAnnualAppreciation}
                  onChange={e => setExpectedAnnualAppreciation(Number(e.target.value))}
                  className="w-full accent-[#E6B042] bg-slate-800 h-2 rounded-lg cursor-pointer mt-2"
                />
              </div>
            </div>

          </div>

          {/* Results Grid */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#101420] via-[#161B29] to-[#0A0D14] border border-[#D4AF37]/40 space-y-4">
            <div className="text-[11px] font-mono uppercase text-[#E6B042] tracking-wider flex items-center justify-between border-b border-slate-800 pb-2">
              <span>PROJECTED ARBITRAGE & GROWTH BREAKDOWN</span>
              <span className="text-emerald-400">INSTANT +25.0% EQUITY BUFFER</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">You Pay (Waitlist Rate)</span>
                <span className="font-serif font-bold text-slate-100 text-base">${allocation.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Appraised Physical Value</span>
                <span className="font-serif font-bold text-amber-300 text-base">${retailGemstoneAssetValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                <span className="text-[10px] text-emerald-300 block uppercase font-mono">Instant Day-1 Gain</span>
                <span className="font-serif font-bold text-emerald-400 text-base">+${instantDiscountEquityGain.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="text-left">
                <div className="text-xs text-slate-400">Projected {holdingYears}-Year Asset Valuation:</div>
                <div className="font-serif text-xl sm:text-2xl font-bold gold-gradient-text">
                  ${futureAssetValue.toLocaleString(undefined, { maximumFractionDigits: 0 })} USD
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">Total Projected ROI:</div>
                <div className="font-mono text-xl font-bold text-emerald-400">
                  +{totalRoiPercent.toFixed(1)}% Net
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2">
            <button
              onClick={() => {
                onClose();
                onOpenWaitlist();
              }}
              className="w-full py-3.5 rounded-lg gold-gradient-bg text-black font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Lock In Your 20% Discount Allocation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
