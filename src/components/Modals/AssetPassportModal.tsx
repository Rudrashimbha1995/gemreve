import React, { useState } from 'react';
import { X, Gem, ShieldCheck, QrCode, FileText, CheckCircle2, Lock, ExternalLink, Download, Share2, Copy, Check } from 'lucide-react';
import { GemstoneAsset } from '../../types';

interface AssetPassportModalProps {
  asset: GemstoneAsset | null;
  isOpen: boolean;
  onClose: () => void;
  onInitiateRedemption?: (asset: GemstoneAsset) => void;
}

export const AssetPassportModal: React.FC<AssetPassportModalProps> = ({
  asset,
  isOpen,
  onClose,
  onInitiateRedemption
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'passport' | 'certificate' | 'custody'>('passport');

  if (!isOpen || !asset) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0C12] border border-[#D4AF37]/50 rounded-2xl shadow-[0_0_60px_rgba(212,175,55,0.25)] flex flex-col">
        
        {/* Top Header */}
        <div className="sticky top-0 z-20 bg-[#0F121A] px-6 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center">
              <Gem className="w-4 h-4 text-[#F5D77F]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-sm text-slate-100 uppercase tracking-wider">
                  DIGITAL ASSET PASSPORT
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-mono text-[10px]">
                  ERC-3643 VERIFIED
                </span>
              </div>
              <p className="text-[11px] font-mono text-amber-300">
                TOKEN ID: {asset.tokenId} • CONTRACT: {asset.contractAddress.slice(0, 10)}...
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => copyToClipboard(window.location.href)}
              className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
              title="Copy Asset Link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#08090E] px-6 border-b border-slate-800 flex gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('passport')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'passport'
                ? 'border-[#D4AF37] text-[#F5D77F]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Asset Passport & Fingerprint
          </button>
          <button
            onClick={() => setActiveTab('certificate')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'certificate'
                ? 'border-[#D4AF37] text-[#F5D77F]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {asset.certificationLab} Lab Master Certificate
          </button>
          <button
            onClick={() => setActiveTab('custody')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'custody'
                ? 'border-[#D4AF37] text-[#F5D77F]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Lithuanian Vault Custody & Insurance
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {activeTab === 'passport' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left Column: Image & Inscription */}
              <div className="md:col-span-5 space-y-4">
                <div className="relative aspect-square rounded-xl overflow-hidden border border-[#D4AF37]/40 group bg-black">
                  <img
                    src={asset.imageUrl}
                    alt={asset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="px-2 py-1 rounded bg-black/80 border border-[#D4AF37]/50 text-amber-300 font-mono text-[10px]">
                      {asset.dimensions}
                    </span>
                    <span className="px-2 py-1 rounded bg-[#D4AF37] text-black font-serif font-bold text-[10px]">
                      {asset.carat} CARATS
                    </span>
                  </div>
                </div>

                {/* Laser Inscription Badge */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>MICROSCOPIC LASER INSCRIPTION:</span>
                    <span className="text-amber-300 font-bold">{asset.laserInscription}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>CHAINLINK POR VERIFIED:</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> YES
                    </span>
                  </div>
                </div>

                {/* QR Code Quick Verification Box */}
                <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-900 to-[#121622] border border-[#D4AF37]/30 flex items-center gap-3">
                  <div className="w-14 h-14 bg-white p-1 rounded-lg shrink-0 flex items-center justify-center">
                    <QrCode className="w-12 h-12 text-black" />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-slate-200">On-Chain Passport QR</div>
                    <p className="text-[11px] text-slate-400">Scan to inspect verified contract state on Lithuanian digital-asset Ledger.</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Specifications */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <div className="inline-block px-2 py-0.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F2C94C] font-mono text-[10px] uppercase mb-1">
                    {asset.category} • {asset.variety || 'Natural Corundum'}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-100">{asset.name}</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{asset.description}</p>
                </div>

                {/* Spec Table */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Carat Weight</span>
                    <span className="font-semibold text-slate-200 text-sm">{asset.carat} ct</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Cut & Shape</span>
                    <span className="font-semibold text-slate-200 text-sm">{asset.cut}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Color Grade</span>
                    <span className="font-semibold text-amber-300 text-sm">{asset.colorGrade}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Geographic Origin</span>
                    <span className="font-semibold text-slate-200 text-sm">{asset.origin}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Thermal Treatment</span>
                    <span className="font-semibold text-emerald-400 text-sm">{asset.treatment}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block uppercase font-mono">Certified Laboratory</span>
                    <span className="font-semibold text-amber-300 text-sm">{asset.certificationLab} ({asset.certNumber})</span>
                  </div>
                </div>

                {/* Pricing & 20% Discount Comparison */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#181C26] via-[#241F14] to-[#181C26] border border-[#D4AF37]/40 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-mono">Appraised Retail Gemological Value:</span>
                    <span className="font-semibold text-slate-200 text-sm">${asset.estimatedValueUsd.toLocaleString()} USD</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-amber-400 font-semibold flex items-center gap-1 font-mono">
                      <span>Early Waitlist Price (20% Discount):</span>
                    </span>
                    <span className="font-serif font-bold text-emerald-400 text-base">
                      ${(asset.discountPriceUsd || asset.estimatedValueUsd * 0.8).toLocaleString()} USD
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      if (onInitiateRedemption) {
                        onClose();
                        onInitiateRedemption(asset);
                      }
                    }}
                    className="flex-1 py-3 rounded-lg gold-gradient-bg text-black font-serif font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Initiate Physical Redemption</span>
                  </button>

                  <button
                    onClick={() => copyToClipboard(asset.merkleLeafHash)}
                    className="px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Merkle Leaf Hash</span>
                  </button>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'certificate' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#E6B042] font-serif font-bold text-lg">
                    {asset.certificationLab}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-slate-100">
                      Official {asset.certificationLab} Gemstone Report #{asset.certNumber}
                    </h4>
                    <p className="text-xs text-slate-400">
                      Issued on {asset.certDate} • Lithuanian Gemmological Institute / Gübelin Gem Lab
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => alert(`Downloading cryptographic copy of Certificate #${asset.certNumber}`)}
                  className="px-4 py-2 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-[#D4AF37]/30"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Lab PDF</span>
                </button>
              </div>

              {/* Simulated Certificate Display */}
              <div className="p-6 rounded-xl bg-[#0F1218] border border-slate-800 space-y-4 font-mono text-xs text-slate-300">
                <div className="border-b border-slate-800 pb-3 flex justify-between">
                  <span className="text-[#E6B042] font-serif font-bold text-sm">LITHUANIAN GEMSTONE ANALYSIS SUMMARY</span>
                  <span className="text-slate-500">ISO 17025 ACCREDITED</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-500 text-[11px]">IDENTIFICATION:</p>
                    <p className="text-slate-100 font-semibold">{asset.category} ({asset.variety || 'Natural'})</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-[11px]">WEIGHT & DIMENSIONS:</p>
                    <p className="text-slate-100 font-semibold">{asset.carat} ct • {asset.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-[11px]">GEOGRAPHIC PROVENANCE:</p>
                    <p className="text-slate-100 font-semibold">{asset.origin}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-[11px]">INDICATIONS OF TREATMENT:</p>
                    <p className="text-emerald-400 font-semibold">{asset.treatment}</p>
                  </div>
                </div>
                <div className="p-3 bg-black/50 rounded border border-slate-800/80 text-[11px] leading-relaxed text-slate-400">
                  <strong className="text-slate-200">Gemological Opinion Note:</strong> Physical and chemical analysis reveals pristine natural growth patterns devoid of synthetic flux or lead-glass filling. Raman spectroscopy confirms high crystalline integrity conforming to master museum specimens.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'custody' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400 font-mono">CUSTODIAN OPERATOR:</span>
                  <span className="text-amber-300 font-bold">{asset.custodian}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400 font-mono">VAULT FACILITY:</span>
                  <span className="text-slate-200">{asset.vaultLocation}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400 font-mono">SEALED DEPOSIT BOX:</span>
                  <span className="text-slate-200 font-mono">{asset.vaultDepositBox}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-mono">INSURANCE POLICY:</span>
                  <span className="text-emerald-400 font-semibold">{asset.insuranceProvider}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/30 via-slate-900 to-slate-900 border border-emerald-500/30 flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-slate-200">100% Guaranteed Physical Possession</h5>
                  <p className="text-slate-400 mt-1 text-[11px] leading-relaxed">
                    This gemstone remains in segregated custody. It is never pledged, leased, or rehypothecated. The holder of the ERC-3643 token maintains irrevocable right to physical delivery.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
