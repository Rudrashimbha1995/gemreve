import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, Shield, Lock, ArrowRight, UserCheck, Mail, Building, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    investorType: 'Accredited Individual',
    intendedAllocation: '$50,000 - $250,000',
    country: 'Lithuania',
    preferredGemstones: ['Ruby', 'Emerald'],
    agreedToTerms: true
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F2C94C', '#FFF', '#E11D48', '#10B981']
    });
  };

  const toggleGem = (gem: string) => {
    setFormData(prev => ({
      ...prev,
      preferredGemstones: prev.preferredGemstones.includes(gem)
        ? prev.preferredGemstones.filter(g => g !== gem)
        : [...prev.preferredGemstones, gem]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0C0E14] border border-[#D4AF37]/50 rounded-2xl shadow-[0_0_50px_rgba(212,175,55,0.2)] overflow-hidden">
        
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#1A1E2B] via-[#2A2315] to-[#1A1E2B] px-6 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#F5D77F]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-slate-100 uppercase tracking-wider">
                Lithuanian Institutional Waitlist
              </h3>
              <p className="text-[10px] text-amber-300/80 font-mono">
                GUARANTEED 20% PRE-LAUNCH VALUATION DISCOUNT
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-xl font-bold text-slate-100">
                Application Priority Confirmed
              </h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-amber-300">{formData.fullName || 'Valued Partner'}</strong>. Your allocation tier of <strong className="text-amber-300">{formData.intendedAllocation}</strong> has been priority locked with our GemVault Capital Vilnius underwriting desk.
              </p>
              
              {/* Priority Access Certificate Box */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-[#D4AF37]/40 text-left space-y-2">
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>PRIORITY QUEUE ID:</span>
                  <span className="text-amber-400 font-bold">#CH-GEMR-{(Math.random() * 89999 + 10000).toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>DISCOUNT CODE APPLIED:</span>
                  <span className="text-emerald-400 font-bold">PRE-LAUNCH-20%</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>CUSTODIAN:</span>
                  <span className="text-slate-200">GemVault Capital Vilnius secure custody facility Vaults (UAB GemVault Capital)</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-lg gold-gradient-bg text-black font-serif font-bold text-xs uppercase tracking-wider"
                >
                  Return to Platform
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Stepper Header */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-2 border-b border-slate-800">
                <span className={step >= 1 ? 'text-amber-300 font-bold' : ''}>1. CONTACT INFO</span>
                <span>→</span>
                <span className={step >= 2 ? 'text-amber-300 font-bold' : ''}>2. ACCREDITATION & TIER</span>
                <span>→</span>
                <span className={step === 3 ? 'text-amber-300 font-bold' : ''}>3. GEMSTONE PREFERENCES</span>
              </div>

              {step === 1 && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name / Entity Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Marc H. Von Bergen or Helvetia Wealth AG"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Corporate or Private Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. marc@privatewealth.ch"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Country of Tax Residence *</label>
                    <select
                      value={formData.country}
                      onChange={e => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Lithuania">Lithuania (Zug / GemVault Capital Vilnius / GemVault Capital Vilnius)</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Germany">Germany</option>
                      <option value="United Arab Emirates">United Arab Emirates (DIFC / ADGM)</option>
                      <option value="Singapore">Singapore</option>
                      <option value="United States (Accredited / Reg D)">United States (Accredited)</option>
                      <option value="Monaco">Monaco</option>
                      <option value="Other International">Other Qualified Jurisdiction</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (formData.fullName && formData.email) setStep(2);
                    }}
                    className="w-full mt-3 enterprise-btn !min-w-0 !py-2.5 !text-xs uppercase tracking-wider"
                  >
                    <span>Proceed to Accreditation</span>
                    <span className="arrow">→</span>
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Investor Classification</label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {['Accredited Individual', 'Family Office / UHNW', 'Investment Fund / Asset Manager', 'Gemstone Dealer / Maison'].map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, investorType: type })}
                          className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                            formData.investorType === type
                              ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-amber-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Capital Allocation</label>
                    <select
                      value={formData.intendedAllocation}
                      onChange={e => setFormData({ ...formData, intendedAllocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="$10,000 - $50,000">$10,000 – $50,000 USD</option>
                      <option value="$50,000 - $250,000">$50,000 – $250,000 USD (Priority Tier)</option>
                      <option value="$250,000 - $1,000,000">$250,000 – $1,000,000 USD (Institutional VIP)</option>
                      <option value="$1,000,000+">$1,000,000+ USD (Custom Bespoke Vault Tranche)</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 py-2.5 rounded-[7px] bg-slate-800 text-slate-300 text-xs font-medium cursor-pointer hover:bg-slate-700"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="w-2/3 enterprise-btn !min-w-0 !py-2.5 !text-xs uppercase tracking-wider"
                    >
                      <span>Next: Preferences</span>
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Target Gemstone Classes (Select all that apply)</label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {['Ruby', 'Emerald', 'Sapphire', 'Diamond', 'Spinel', 'Tourmaline', 'Charoite', 'Trapiche Ruby', 'Aquamarine'].map(gem => {
                        const isSelected = formData.preferredGemstones.includes(gem);
                        return (
                          <button
                            key={gem}
                            type="button"
                            onClick={() => toggleGem(gem)}
                            className={`p-2 rounded-lg border text-center cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                                : 'bg-slate-900 border-slate-800 text-slate-400'
                            }`}
                          >
                            {gem}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                    <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                      <Lock className="w-3 h-3" />
                      <span>Lithuanian Bank Secrecy & DLT Safeguards</span>
                    </div>
                    <p>All data is processed under Lithuanian Federal Act on Data Protection (FADP) and encrypted at rest in GemVault Capital Vilnius.</p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-1/3 py-2.5 rounded-[7px] bg-slate-800 text-slate-300 text-xs font-medium cursor-pointer hover:bg-slate-700"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 enterprise-btn !min-w-0 !py-2.5 !text-xs uppercase tracking-wider"
                    >
                      <span>Confirm 20% Reservation</span>
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>
              )}

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
