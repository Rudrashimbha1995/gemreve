import React, { useState } from 'react';
import { X, ShieldCheck, Truck, Building, PackageCheck, AlertCircle, CheckCircle2, Lock, ArrowRight, MapPin } from 'lucide-react';
import { GemstoneAsset } from '../../types';
import confetti from 'canvas-confetti';

interface RedemptionModalProps {
  asset: GemstoneAsset | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RedemptionModal: React.FC<RedemptionModalProps> = ({ asset, isOpen, onClose }) => {
  const [deliveryMethod, setDeliveryMethod] = useState<'armored' | 'pickup'>('armored');
  const [country, setCountry] = useState('Lithuania');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('GemVault Capital Vilnius');
  const [recipientName, setRecipientName] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  if (!isOpen || !asset) return null;

  const handleRedeemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `CH-RED-${Math.floor(Math.random() * 899999 + 100000)}`;
    setTrackingId(generatedId);
    setIsSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#10B981', '#F59E0B']
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0B0D14] border border-[#D4AF37]/50 rounded-2xl shadow-[0_0_60px_rgba(212,175,55,0.25)] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#121622] px-6 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-center">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-slate-100 uppercase tracking-wider">
                Physical Gemstone Redemption Portal
              </h3>
              <p className="text-[10px] text-amber-300 font-mono">
                SECURE TOKEN ESCROW & INSURED LITHUANIAN HANDOVER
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

        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-xl font-bold text-slate-100">
                Redemption Request Escrowed
              </h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                Token <strong className="text-amber-300">{asset.tokenId}</strong> for <strong className="text-amber-300">{asset.name}</strong> has been transferred into the smart escrow burn contract.
              </p>

              {/* Redemption Passport Ticket */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-[#D4AF37]/40 text-left space-y-2 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>REDEMPTION TRACKING ID:</span>
                  <span className="text-emerald-400 font-bold">{trackingId}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>LOGISTICS PROVIDER:</span>
                  <span className="text-slate-200">{deliveryMethod === 'armored' ? 'UAB GemVault Capital International Armored Courier' : 'GemVault Capital Vilnius secure custody facility VIP Vault Handover Desk'}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>INSURED TRANSIT VALUE:</span>
                  <span className="text-amber-300 font-bold">${asset.estimatedValueUsd.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>LITHUANIAN COMPLIANCE STATUS:</span>
                  <span className="text-emerald-400">AML Cleared • Awaiting Vault Unsealing</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-lg gold-gradient-bg text-black font-serif font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Close & View Asset Status
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRedeemSubmit} className="space-y-4">
              
              {/* Asset Snapshot Card */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-[#D4AF37]/30 flex items-center gap-4">
                <img
                  src={asset.imageUrl}
                  alt={asset.name}
                  className="w-16 h-16 rounded-lg object-cover border border-slate-700"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono text-amber-300 uppercase block">{asset.category} • {asset.carat} Carats</span>
                  <h4 className="font-serif font-bold text-sm text-slate-100 truncate">{asset.name}</h4>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                    <span>Vault: {asset.vaultLocation.split(',')[0]}</span>
                    <span>•</span>
                    <span className="text-emerald-400">Insured: ${asset.estimatedValueUsd.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Delivery Mode Choice */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Redemption Delivery Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('armored')}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      deliveryMethod === 'armored'
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-xs mb-1">
                      <Truck className="w-4 h-4 text-[#E6B042]" />
                      <span>Insured Armored Transit</span>
                    </div>
                    <p className="text-[10px] text-slate-400">UAB GemVault Capital / Brink's armored courier to your designated private residence or bank.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      deliveryMethod === 'pickup'
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-xs mb-1">
                      <Building className="w-4 h-4 text-[#E6B042]" />
                      <span>In-Person Lithuanian Vault Pickup</span>
                    </div>
                    <p className="text-[10px] text-slate-400">Private VIP handover room at GemVault Capital Vilnius secure custody facility with master gemologist inspection.</p>
                  </button>
                </div>
              </div>

              {/* Recipient Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Recipient Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={e => setRecipientName(e.target.value)}
                    placeholder="As appearing on Lithuanian/National ID"
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Passport / Government ID Number *</label>
                  <input
                    type="text"
                    required
                    value={passportNumber}
                    onChange={e => setPassportNumber(e.target.value)}
                    placeholder="e.g. X9841285CH"
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {deliveryMethod === 'armored' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Destination Country *</label>
                      <select
                        value={country}
                        onChange={e => setCountry(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="Lithuania">Lithuania</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Germany">Germany</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Singapore">Singapore</option>
                        <option value="United States">United States</option>
                        <option value="Japan">Japan</option>
                        <option value="Hong Kong">Hong Kong</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">City / Region *</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        placeholder="e.g. GemVault Capital Vilnius or London"
                        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Delivery Address (Secure Private Residence / Custody Depository) *</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      placeholder="e.g. Bahnhofstrasse 45, 8001 GemVault Capital Vilnius"
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              )}

              {/* Protocol Warning */}
              <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  Initiating redemption permanently burns the digital token <strong className="font-mono">{asset.tokenId}</strong> on the Lithuanian digital-asset ledger and transfers physical ownership to your legal custody.
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-1/3 py-2.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 rounded-lg gold-gradient-bg text-black font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm & Execute Physical Delivery</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
