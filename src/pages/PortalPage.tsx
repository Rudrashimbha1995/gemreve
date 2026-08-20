import React, { useState } from 'react';
import { 
  UserCheck, 
  Building2, 
  Gem, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  FileText, 
  Clock, 
  QrCode, 
  CheckCircle2,
  Lock,
  Download,
  AlertCircle,
  Truck,
  PackageCheck
} from 'lucide-react';
import { CANONICAL_GEMSTONES, CanonicalGemstone } from '../data/canonicalGemstones';

interface PortalPageProps {
  currentSubroute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenWallet: () => void;
  walletAddress: string | null;
}

export const PortalPage: React.FC<PortalPageProps> = ({
  currentSubroute = 'participant',
  onNavigate,
  onOpenWaitlist,
  onOpenWallet,
  walletAddress
}) => {
  const [activeTab, setActiveTab] = useState<string>(currentSubroute);
  
  // Redemption workflow states
  const [selectedGemstoneForRedemption, setSelectedGemstoneForRedemption] = useState<CanonicalGemstone>(CANONICAL_GEMSTONES[0]);
  const [redemptionStep, setRedemptionStep] = useState<number>(1);
  const [destinationAddress, setDestinationAddress] = useState<string>('');

  React.useEffect(() => {
    if (currentSubroute) {
      setActiveTab(currentSubroute);
    }
  }, [currentSubroute]);

  const navItems = [
    { id: 'participant', label: 'Participant Portfolio Portal' },
    { id: 'redemption', label: 'Physical Redemption Portal' }
  ];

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
                <img src="/participant-portal/icons/scalable-svg/brand-shield.svg" alt="Gem" className="w-4 h-4 object-contain" />
                <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
                  HOME
                </button>
                <span className="text-[#8E6F1D] font-serif">›</span>
                <span className="text-[#F3E0A3]">INVESTOR & REDEMPTION PORTAL</span>
              </div>

              {/* Display Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-white leading-[1.12]">
                Portfolio Custody & <br />
                <span className="gold-gradient-text">Physical Redemption Portal</span>
              </h1>

              {/* Body Text */}
              <p className="text-sm sm:text-[15px] text-slate-300 max-w-xl leading-relaxed">
                Monitor your vaulted gemstone token holdings, verify KYC claim credentials, inspect live cryptographic Proof of Reserves, and execute 1:1 physical redemption requests.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={onOpenWallet}
                  className="enterprise-btn !min-w-0 sm:!min-w-[220px]"
                >
                  <span>{walletAddress ? 'Manage Connected Wallet' : 'Connect Web3 Wallet'}</span>
                  <span className="arrow">→</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('redemption');
                    onNavigate('/portal/redemption');
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-[7px] bg-[#0D0E14] hover:bg-slate-800/90 border border-slate-700/80 hover:border-slate-500 text-slate-200 font-sans font-bold text-[14px] transition-all cursor-pointer text-center"
                >
                  Redemption Workflow
                </button>
              </div>

              {/* Stats pill */}
              <div className="pt-2 flex items-center gap-6 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#E5B54E]">✓</span> ERC-3643 Whitelisted
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#E5B54E]">✓</span> Lithuanian Vault Segregated
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual Asset Composition (Extended Width, Aligned Right) */}
            <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end lg:pl-6">
              <div className="relative w-full lg:max-w-none lg:ml-auto h-[320px] xs:h-[360px] sm:h-[390px] lg:h-[400px] flex items-center justify-center lg:justify-end overflow-hidden">
                <img
                  src="/participant-portal/imagery/security-priority-lock-sphere-2048x2048.png"
                  alt="GemReserve Digital Asset Passport and Portal"
                  className="w-full h-full object-cover sm:object-contain lg:object-cover object-center lg:object-right filter brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] lg:translate-x-3"
                  style={{
                    maskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 92% 80% at 55% 50%, black 58%, transparent 100%)'
                  }}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "/participant-portal/imagery/portal-preview-dashboard-3840x2160.png";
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
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    onNavigate(`/portal/${item.id}`);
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

            {/* Wallet status pill */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400">STATUS:</span>
              <span className={`px-2.5 py-0.5 rounded-full ${walletAddress ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-900 text-slate-400'}`}>
                {walletAddress ? `Connected: ${walletAddress.substring(0,6)}...` : 'Demo Sandbox Mode'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        {/* 1. PARTICIPANT PORTAL */}
        {activeTab === 'participant' && (
          <div className="space-y-8">
            
            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-500">TOTAL PORTFOLIO VALUE</span>
                <div className="font-serif text-2xl font-bold text-white">$3,330,000 USD</div>
                <span className="text-[10px] font-mono text-emerald-400">+25.0% Pre-Launch Day 1 Buffer</span>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-500">VAULTED HOLDINGS</span>
                <div className="font-serif text-2xl font-bold text-[#E5B54E]">2 Masterstones</div>
                <span className="text-[10px] text-slate-400 font-mono">13.04 ct Total Corundum & Beryl</span>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-500">KYC / KYB STATUS</span>
                <div className="font-serif text-2xl font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5" /> Tier 3 Verified
                </div>
                <span className="text-[10px] text-slate-400 font-mono">Lithuanian AML Compliant Claim</span>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-slate-500">CUSTODIAL VAULT</span>
                <div className="font-serif text-2xl font-bold text-white">GemVault Capital Vilnius secure custody facility</div>
                <span className="text-[10px] text-slate-400 font-mono">100% Insured Lloyd\'s Specie</span>
              </div>
            </div>

            {/* Holdings Table */}
            <div className="rounded-2xl bg-[#0B0D13] border border-slate-800 p-6 space-y-4 shadow-xl">
              <h3 className="font-serif text-lg font-bold text-white">Allocated Reference Gemstone Holdings</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-[#0E1017] text-slate-400 border-b border-slate-800 font-mono text-[11px]">
                    <tr>
                      <th className="py-3 px-4">Asset ID</th>
                      <th className="py-3 px-4">Gemstone</th>
                      <th className="py-3 px-4">Carat</th>
                      <th className="py-3 px-4">Laboratory</th>
                      <th className="py-3 px-4">Appraised Value</th>
                      <th className="py-3 px-4">20% Discount Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {[CANONICAL_GEMSTONES[0], CANONICAL_GEMSTONES[1]].map(gem => (
                      <tr key={gem.id} className="hover:bg-slate-900/50">
                        <td className="py-3.5 px-4 font-mono font-bold text-[#E5B54E]">{gem.id}</td>
                        <td className="py-3.5 px-4 font-serif font-bold text-white">{gem.name}</td>
                        <td className="py-3.5 px-4 font-mono">{gem.carat} ct</td>
                        <td className="py-3.5 px-4 font-mono text-slate-300">{gem.certificationLab} #{gem.certNumber.split('-')[1]}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-white">${gem.appraisedValuationUsd.toLocaleString()}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">${gem.discountPriceUsd.toLocaleString()}</td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <button
                            onClick={() => onNavigate(`/assets/${gem.slug}`)}
                            className="text-[#E5B54E] hover:underline font-semibold cursor-pointer"
                          >
                            Dossier
                          </button>
                          <span className="text-slate-700">|</span>
                          <button
                            onClick={() => {
                              setSelectedGemstoneForRedemption(gem);
                              setActiveTab('redemption');
                              onNavigate('/portal/redemption');
                            }}
                            className="text-slate-300 hover:text-white font-semibold cursor-pointer"
                          >
                            Redeem
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 2. REDEMPTION PORTAL */}
        {activeTab === 'redemption' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#E5B54E]">Gemstone Physical Redemption Workflow</h2>
              <p className="text-xs text-slate-300">Burn digital ERC-3643 tokens and authorize physical release from Lithuanian secure custody depository.</p>
            </div>

            {/* Stepper Header */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
              {[
                { s: 1, label: '1. Asset Select' },
                { s: 2, label: '2. Destination' },
                { s: 3, label: '3. Token Burn' },
                { s: 4, label: '4. Dispatch' }
              ].map(step => (
                <div
                  key={step.s}
                  className={`p-2.5 rounded-xl border ${
                    redemptionStep === step.s
                      ? 'bg-[#E5B54E] text-black font-bold border-[#E5B54E]'
                      : redemptionStep > step.s
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                      : 'bg-[#0B0D13] text-slate-500 border-slate-800'
                  }`}
                >
                  {step.label}
                </div>
              ))}
            </div>

            {/* Step 1: Asset Selection */}
            {redemptionStep === 1 && (
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-6 shadow-2xl">
                <h3 className="font-serif text-lg font-bold text-white">Select Target Gemstone for Physical Settlement</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CANONICAL_GEMSTONES.slice(0, 4).map(gem => (
                    <div
                      key={gem.id}
                      onClick={() => setSelectedGemstoneForRedemption(gem)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedGemstoneForRedemption.id === gem.id
                          ? 'bg-slate-900 border-[#E5B54E] ring-1 ring-[#E5B54E]'
                          : 'bg-black/50 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={gem.imageUrl} alt="" className="w-14 h-14 rounded-lg object-cover" />
                        <div>
                          <div className="text-[10px] font-mono text-[#E5B54E]">{gem.id} • {gem.carat} ct</div>
                          <h4 className="font-serif font-bold text-sm text-white">{gem.name}</h4>
                          <span className="text-xs text-slate-400 font-mono">${gem.appraisedValuationUsd.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setRedemptionStep(2)}
                    className="px-6 py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Confirm Asset & Proceed →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Destination & Customs */}
            {redemptionStep === 2 && (
              <div className="p-6 rounded-2xl bg-[#0B0D13] border border-slate-800 space-y-6 shadow-2xl text-xs font-sans">
                <h3 className="font-serif text-lg font-bold text-white">Destination & Armored Transport Protocols</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-slate-300 block mb-1">Destination Physical Address / Private Vault Facility</label>
                    <textarea
                      rows={3}
                      value={destinationAddress}
                      onChange={(e) => setDestinationAddress(e.target.value)}
                      placeholder="e.g. Banque Privée de Genève, Rue du Rhône 42, 1204 Genève, Lithuania"
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 focus:outline-none focus:border-[#E5B54E]"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-900 text-slate-300 space-y-1">
                    <span className="font-bold text-amber-400">Customs Clearance Note:</span>
                    <p>Shipments outside Lithuanian customs territory may be subject to national import VAT and duty, handled directly by our armored logistics partner (UAB GemVault Capital or UAB GemVault Capital).</p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setRedemptionStep(1)}
                    className="px-4 py-2 rounded-md bg-slate-900 border border-slate-700 text-slate-300 text-xs cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setRedemptionStep(3)}
                    className="px-6 py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Authorize Smart Contract Burn →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 & 4: Burn and Dispatch */}
            {redemptionStep === 3 && (
              <div className="p-8 rounded-2xl bg-[#0B0D13] border border-[#C59B27]/50 space-y-6 text-center">
                <Lock className="w-12 h-12 text-[#E5B54E] mx-auto animate-pulse" />
                <h3 className="font-serif text-xl font-bold text-white">Execute On-Chain Token Settlement</h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto">
                  Burning token <strong>{selectedGemstoneForRedemption.smartContractTokenId}</strong> will permanently reduce smart contract supply and issue a cryptographic release order to {selectedGemstoneForRedemption.custodian}.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setRedemptionStep(2)}
                    className="px-4 py-2 rounded-md bg-slate-900 border border-slate-700 text-slate-300 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setRedemptionStep(4)}
                    className="px-8 py-3 rounded-md bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs uppercase tracking-wider cursor-pointer shadow-lg"
                  >
                    Burn Tokens & Release Physical Gemstone
                  </button>
                </div>
              </div>
            )}

            {redemptionStep === 4 && (
              <div className="p-8 rounded-2xl bg-[#0B0D13] border border-emerald-500/50 space-y-6 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-white">Redemption Dispatched & Custody Order Confirmed</h3>
                <div className="p-4 rounded-xl bg-black/60 border border-slate-800 text-xs font-mono text-slate-300 max-w-md mx-auto space-y-1">
                  <div>DISPATCH ID: #GR-RED-2025-0891</div>
                  <div>ASSET: {selectedGemstoneForRedemption.name}</div>
                  <div>LOGISTICS: UAB GemVault Capital Armored Courier</div>
                  <div className="text-emerald-400">STATUS: Vault Release Authorized</div>
                </div>
                <button
                  onClick={() => {
                    setRedemptionStep(1);
                    setActiveTab('participant');
                  }}
                  className="px-6 py-2.5 rounded-md bg-[#E5B54E] hover:bg-[#D4A338] text-black font-semibold text-xs uppercase cursor-pointer"
                >
                  Return to Portfolio
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
