import React, { useState } from 'react';

interface DiscountMethodologyViewProps {
  onOpenWaitlist: () => void;
  onOpenCalculator?: () => void;
  onNavigate: (route: string) => void;
}

const PRESET_GEMSTONES = [
  { name: 'Padparadscha Sapphire (12.45 ct)', carats: 12.45, pricePerCarat: 115000, color: 'text-amber-300' },
  { name: 'Burmese Pigeon Blood Ruby (8.20 ct)', carats: 8.20, pricePerCarat: 180000, color: 'text-red-400' },
  { name: 'Fancy Vivid Yellow Diamond (15.00 ct)', carats: 15.00, pricePerCarat: 95000, color: 'text-yellow-400' },
  { name: 'Royal Blue Kashmir Sapphire (10.10 ct)', carats: 10.10, pricePerCarat: 140000, color: 'text-blue-400' },
  { name: 'Imperial Jadeite Cabochon (18.50 ct)', carats: 18.50, pricePerCarat: 82000, color: 'text-emerald-400' }
];

export const DiscountMethodologyView: React.FC<DiscountMethodologyViewProps> = ({
  onOpenWaitlist,
  onNavigate
}) => {
  const [carats, setCarats] = useState<number>(10.0);
  const [pricePerCarat, setPricePerCarat] = useState<number>(100000);

  const totalAppraised = carats * pricePerCarat;
  const earlyDiscountPrice = totalAppraised * 0.80; // 20% discount
  const equityBuffer = totalAppraised - earlyDiscountPrice;
  const bufferPercentage = (equityBuffer / earlyDiscountPrice) * 100; // 25.0%

  return (
    <div className="space-y-16 text-[#CADADD]">
      
      {/* ========================================================================= */}
      {/* 1. TOP STATS OVERVIEW: 5 CORE PILLARS */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          {
            icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-tag.svg',
            title: '20.0% Fixed Discount',
            desc: 'Acquire tokens at $0.80 on every certified appraisal dollar.'
          },
          {
            icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-calculator.svg',
            title: '+25.0% Equity Buffer',
            desc: '$200k intrinsic buffer per $800k invested prior to public market.'
          },
          {
            icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-shield.svg',
            title: '100% Reserve Backing',
            desc: 'Physical gemstones locked in Lithuanian duty-free high-security vaults.'
          },
          {
            icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-diamond.svg',
            title: 'Consensus Appraisals',
            desc: 'Multi-lab certified reports from GIA, Gübelin, SSEF & ICA.'
          },
          {
            icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-lock.svg',
            title: 'Zero Forced Lockup',
            desc: 'Full transferability to whitelisted ERC-3643 wallets on launch.'
          }
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#09141A] border border-[#543512]/60 hover:border-[#AE7E3D] transition-all flex flex-col justify-between space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#131F25] border border-[#543512] flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" />
              </div>
              <span className="text-[10px] font-mono text-[#AE7E3D] uppercase tracking-wider">Pillar 0{idx + 1}</span>
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-[#CADADD] mb-1">{item.title}</h3>
              <p className="text-xs text-[#7CB3C7] leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Section Divider */}
      <div className="flex justify-center my-6">
        <img
          src="/20-percent-discount-methodology/ui-shapes/section-heading-divider.svg"
          alt="Divider"
          className="h-4 max-w-[240px] opacity-80"
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. THE MATHEMATICAL EQUITY BUFFER FORMULA & EXPLANATION */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Interactive Allocation Calculator */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#09141A] border border-[#AE7E3D]/50 shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#543512]/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#131F25] border border-[#AE7E3D] flex items-center justify-center">
                  <img
                    src="/20-percent-discount-methodology/icons/scalable-svg/discount-calculator.svg"
                    alt="Calculator"
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">Dynamic 20% Discount Calculator</h3>
                  <p className="text-xs text-[#7CB3C7]">Simulate customized gemstone allocations and instant intrinsic buffer</p>
                </div>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full text-[11px] font-mono text-[#D8BC77] bg-[#131F25] border border-[#543512]">
                ERC-3643 Peg
              </span>
            </div>

            {/* Presets */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono text-[#7CB3C7] uppercase tracking-wider">Reference Cohort Presets:</label>
              <div className="flex flex-wrap gap-2">
                {PRESET_GEMSTONES.map((preset, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCarats(preset.carats);
                      setPricePerCarat(preset.pricePerCarat);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#131F25] hover:bg-[#1A2A33] border border-[#543512] hover:border-[#BE9D70] text-[#CADADD] transition-all cursor-pointer"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5 pt-2">
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-[#7CB3C7]">Gemstone Weight (Carats):</span>
                  <span className="text-[#D8BC77] font-bold">{carats.toFixed(2)} Carats</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="25.0"
                  step="0.25"
                  value={carats}
                  onChange={(e) => setCarats(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg bg-[#131F25] accent-[#AE7E3D] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>1.0 ct</span>
                  <span>12.5 ct</span>
                  <span>25.0 ct</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-[#7CB3C7]">Independent Certified Appraisal / ct:</span>
                  <span className="text-[#D8BC77] font-bold">${pricePerCarat.toLocaleString()} USD</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="5000"
                  value={pricePerCarat}
                  onChange={(e) => setPricePerCarat(parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg bg-[#131F25] accent-[#AE7E3D] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>$10,000 / ct</span>
                  <span>$250,000 / ct</span>
                  <span>$500,000 / ct</span>
                </div>
              </div>
            </div>

            {/* Calculation Output Cards */}
            <div className="p-5 rounded-2xl bg-[#030609]/90 border border-[#543512] space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#7CB3C7]">1. Nominal Appraised Market Value:</span>
                <span className="text-white font-bold text-sm sm:text-base">${totalAppraised.toLocaleString()} USD</span>
              </div>
              
              <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-[#131F25]">
                <div className="space-y-0.5">
                  <span className="text-[#BE9D70] font-semibold">2. Pre-Launch Discount Allocation Price:</span>
                  <div className="text-[10px] text-[#7CB3C7]">Exact 20.0% entry discount applied</div>
                </div>
                <span className="text-emerald-400 font-bold text-base sm:text-lg">${earlyDiscountPrice.toLocaleString()} USD</span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-[#131F25] bg-[#09141A]/70 p-3 rounded-xl border border-[#AE7E3D]/40">
                <div className="space-y-0.5">
                  <span className="text-[#D8BC77] font-bold">3. Immediate Intrinsic Equity Buffer:</span>
                  <div className="text-[10px] text-emerald-400/90 font-mono">+25.0% Built-in upside to certified nominal</div>
                </div>
                <span className="text-[#D8BC77] font-bold text-base sm:text-lg">+${equityBuffer.toLocaleString()} USD</span>
              </div>
            </div>

          </div>

          {/* CTA Action */}
          <div className="pt-6">
            <button
              onClick={onOpenWaitlist}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#AE7E3D] to-[#BE9D70] hover:from-[#BE9D70] hover:to-[#D8BC77] text-[#030609] font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg hover:shadow-[#AE7E3D]/20 transition-all cursor-pointer"
            >
              <span>Lock Priority Allocation At 20% Discount</span>
              <img
                src="/20-percent-discount-methodology/icons/scalable-svg/cta-arrow.svg"
                alt="Arrow"
                className="w-4 h-4 filter brightness-0"
              />
            </button>
          </div>

        </div>

        {/* Mathematical Proof Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#09141A] border border-[#543512] flex flex-col justify-between space-y-6">
          
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#131F25] border border-[#543512] flex items-center justify-center">
                <img
                  src="/20-percent-discount-methodology/icons/scalable-svg/discount-diamond.svg"
                  alt="Diamond"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">The 25% Math Invariant</h3>
            </div>

            <p className="text-xs text-[#CADADD] leading-relaxed">
              Why does a <strong className="text-[#D8BC77]">20.0% discount</strong> yield an <strong className="text-emerald-400">+25.0% intrinsic gain</strong>?
            </p>

            <div className="p-4 rounded-xl bg-[#131F25] border border-[#543512] space-y-3 text-xs font-mono">
              <div className="text-[#BE9D70] font-bold border-b border-[#543512] pb-2">Mathematical Formulation:</div>
              <div className="text-[#CADADD] space-y-1">
                <p>• Let <code className="text-[#D8BC77]">V</code> = Certified Appraisal Value ($1,000,000)</p>
                <p>• Early Entry Price <code className="text-[#D8BC77]">P</code> = 0.80 × V ($800,000)</p>
                <p>• Buffer <code className="text-[#D8BC77]">B</code> = V - P = $200,000</p>
                <p className="pt-2 text-emerald-400 font-bold">
                  • Upside % = (B / P) × 100 = ($200k / $800k) = <span className="underline">+25.00%</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#7CB3C7] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <img src="/20-percent-discount-methodology/icons/scalable-svg/method-check.svg" alt="Check" className="w-4 h-4 mt-0.5 shrink-0" />
                <span><strong>Downside Cushion:</strong> Secondary market price can decrease up to 20% before your capital is at parity.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <img src="/20-percent-discount-methodology/icons/scalable-svg/method-check.svg" alt="Check" className="w-4 h-4 mt-0.5 shrink-0" />
                <span><strong>Instant Collateral Power:</strong> Institutional DeFi protocols recognise 100% of the certified reserve value.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <img src="/20-percent-discount-methodology/icons/scalable-svg/method-check.svg" alt="Check" className="w-4 h-4 mt-0.5 shrink-0" />
                <span><strong>Physical Parity:</strong> Every $1 of nominal token can be redeemed for exact physical gemstone backing.</span>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-[#543512]/60">
            <button
              onClick={() => onNavigate('/platform/proof-of-reserves')}
              className="w-full py-3 px-4 rounded-xl bg-[#131F25] hover:bg-[#1A2A33] border border-[#543512] hover:border-[#AE7E3D] text-[#CADADD] text-xs font-mono flex items-center justify-between transition-all cursor-pointer"
            >
              <span>View Live Proof-of-Reserves Feed</span>
              <span className="text-[#D8BC77]">→</span>
            </button>
          </div>

        </div>

      </div>

      {/* Section Divider */}
      <div className="flex justify-center my-6">
        <img
          src="/20-percent-discount-methodology/ui-shapes/section-heading-divider.svg"
          alt="Divider"
          className="h-4 max-w-[240px] opacity-80"
        />
      </div>

      {/* ========================================================================= */}
      {/* 3. 6-STEP VALUATION & DISCOUNT CALCULATION PIPELINE */}
      {/* ========================================================================= */}
      <div className="space-y-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[11px] font-mono font-semibold tracking-[0.2em] text-[#AE7E3D] uppercase">
            END-TO-END PIPELINE
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            The 6-Step Valuation & Issuance Process
          </h2>
          <p className="text-xs sm:text-sm text-[#7CB3C7]">
            How each raw gemstone is appraised, calibrated, discounted, and audited before ERC-3643 issuance.
          </p>
        </div>

        {/* Process Visual Diagram */}
        <div className="w-full overflow-x-auto pb-2 flex justify-center">
          <img
            src="/20-percent-discount-methodology/ui-shapes/discount-method-process.svg"
            alt="6-Step Process Flow"
            className="w-full max-w-4xl h-auto object-contain opacity-90"
          />
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              step: '01',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-document.svg',
              title: 'Independent Laboratory Appraisal',
              desc: 'Dual certified grading by leading gemological institutes (GIA, Gübelin, SSEF) analyzing origin, clarity, saturation, and thermal treatment.'
            },
            {
              step: '02',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-pie.svg',
              title: 'Auction Index Calibration',
              desc: 'Reference valuation adjusted using 10-year realized hammer prices from Sotheby’s, Christie’s, and Bonhams GemVault Capital Vilnius & Hong Kong sales.'
            },
            {
              step: '03',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-ticket.svg',
              title: '20% Institutional Discount Applied',
              desc: 'Early participant entry price fixed at 80% of nominal certified value to incentivize liquidity bootstrapping and network decentralization.'
            },
            {
              step: '04',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-lock.svg',
              title: 'ERC-3643 Smart Contract Minting',
              desc: 'Cryptographic permissioned tokens minted with compliance rules hard-coded on-chain, binding token supply directly to vault reserves.'
            },
            {
              step: '05',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-shield.svg',
              title: 'Lithuanian Duty-Free Vault Custody',
              desc: 'Physical gemstone secured inside UAB GemVault Capital GemVault Capital Vilnius or UAB GemVault Capital GemVault Capital Vilnius vaults with 100% Lloyd’s of London all-risk insurance policy.'
            },
            {
              step: '06',
              icon: '/20-percent-discount-methodology/icons/scalable-svg/process-chart.svg',
              title: 'Secondary Trading & Price Discovery',
              desc: 'Tokens trade with 24/7 liquidity on regulated ATS/MTF platforms with Chainlink Proof-of-Reserves real-time oracle attestation.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#09141A] border border-[#543512] hover:border-[#BE9D70] transition-all space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#131F25] border border-[#543512] flex items-center justify-center p-2.5 group-hover:scale-105 transition-transform">
                  <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <span className="font-mono text-base font-bold text-[#AE7E3D]">{item.step}</span>
              </div>
              <h3 className="font-serif font-bold text-base text-white">{item.title}</h3>
              <p className="text-xs text-[#7CB3C7] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Section Divider */}
      <div className="flex justify-center my-6">
        <img
          src="/20-percent-discount-methodology/ui-shapes/section-heading-divider.svg"
          alt="Divider"
          className="h-4 max-w-[240px] opacity-80"
        />
      </div>

      {/* ========================================================================= */}
      {/* 4. COMPARISON TABLE: 20% DISCOUNT VS TRADITIONAL PHYSICAL GEMSTONE BUYING */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Comparative Value Analysis
          </h2>
          <p className="text-xs sm:text-sm text-[#7CB3C7]">
            How early GemReserve token participation compares to traditional OTC retail or physical auction acquisitions.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#543512] bg-[#09141A] shadow-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#131F25] text-[#D8BC77] font-mono uppercase tracking-wider border-b border-[#543512]">
              <tr>
                <th className="py-4 px-6">Valuation & Feature Dimension</th>
                <th className="py-4 px-6 text-[#D8BC77] bg-[#AE7E3D]/10 border-l border-r border-[#543512]">
                  GemReserve Early Allocation (20% Off)
                </th>
                <th className="py-4 px-6 text-slate-400">Traditional Physical Auction / OTC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#543512]/60 font-sans">
              {[
                {
                  dim: 'Acquisition Price (Per $1M Certified Value)',
                  gr: '$800,000 USD (Guaranteed 20% Discount)',
                  trad: '$1,150,000 - $1,250,000 USD (+25% buyer premium)',
                  grHighlight: true
                },
                {
                  dim: 'Immediate Day 1 Equity Buffer',
                  gr: '+25.0% Built-in Intrinsic Upside',
                  trad: '-15% to -25% Day 1 Liquidity Haircut',
                  grHighlight: true
                },
                {
                  dim: 'Physical Custody & Storage Fees',
                  gr: '0.00% (Subsidized by Protocol Reserve)',
                  trad: '0.50% - 1.25% per annum + private courier insurance',
                  grHighlight: false
                },
                {
                  dim: 'Minimum Liquidity Barrier',
                  gr: '$1,000 Fractional or Whole Cohorts',
                  trad: '$250,000+ Minimum for Investment-Grade Gems',
                  grHighlight: false
                },
                {
                  dim: 'Proof of Reserves & Verification',
                  gr: '24/7 Real-Time Chainlink Oracle & NFC Passports',
                  trad: 'Paper certificates subject to physical re-testing',
                  grHighlight: false
                },
                {
                  dim: 'Settlement Speed & Transferability',
                  gr: 'Instant P2P On-Chain Whitelist Settlement (T+0)',
                  trad: '30 to 90 days physical consignment settlement',
                  grHighlight: true
                }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-[#131F25]/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-[#CADADD]">{row.dim}</td>
                  <td className={`py-4 px-6 font-mono font-bold border-l border-r border-[#543512] ${row.grHighlight ? 'text-emerald-400 bg-emerald-950/10' : 'text-[#D8BC77] bg-[#AE7E3D]/5'}`}>
                    {row.gr}
                  </td>
                  <td className="py-4 px-6 text-slate-400 font-mono">{row.trad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Section Divider */}
      <div className="flex justify-center my-6">
        <img
          src="/20-percent-discount-methodology/ui-shapes/section-heading-divider.svg"
          alt="Divider"
          className="h-4 max-w-[240px] opacity-80"
        />
      </div>

      {/* ========================================================================= */}
      {/* 5. 5 CORE VALUATION PRINCIPLES */}
      {/* ========================================================================= */}
      <div className="space-y-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-[11px] font-mono font-semibold tracking-[0.2em] text-[#AE7E3D] uppercase">
            GOVERNANCE PRINCIPLES
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Five Pillars of Valuation Integrity
          </h2>
          <p className="text-xs sm:text-sm text-[#7CB3C7]">
            Strict institutional standards governing our valuation methodology, collateral safety, and investor safeguards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/principle-scales.svg',
              title: 'Independent Consensus Weighting',
              desc: 'No internal or issuer self-valuations. Appraisals are weighted across minimum 3 accredited third-party labs including GIA, SSEF, and Gübelin.'
            },
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/principle-search.svg',
              title: 'Forensic Provenance & Laser Tagging',
              desc: 'Every gemstone features microscopic laser inscriptions matched to immutable NFC digital asset passports with non-fungible provenance hashes.'
            },
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/principle-shield.svg',
              title: 'Direct Physical Collateral Custody',
              desc: 'Tokens represent legally enforceable beneficial claims to specific segregated gemstones held under Lithuanian bailment law.'
            },
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/principle-diamond.svg',
              title: 'Investment-Grade Rarity Filter',
              desc: 'Exclusively unheated natural corundum, untreated emeralds, and certified fancy colored diamonds with top-tier historical price retention.'
            },
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/principle-group.svg',
              title: 'Institutional Multi-Party Governance',
              desc: 'Redemption execution, appraisal updates, and treasury actions require multi-signature approval from verified custodian and legal trustees.'
            },
            {
              icon: '/20-percent-discount-methodology/icons/scalable-svg/discount-tag.svg',
              title: 'Fair Pre-Launch Access for Early Liquidity',
              desc: 'The 20% discount is universally applied to all early waitlist allocations with transparent tier rules and zero preferential private insider cuts.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#09141A] border border-[#543512] hover:border-[#AE7E3D] transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#131F25] border border-[#543512] flex items-center justify-center p-2">
                <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-serif font-bold text-base text-white">{item.title}</h3>
              <p className="text-xs text-[#7CB3C7] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 6. INSTITUTIONAL VAULT SCENE BANNER & PARTICIPATION CTA */}
      {/* ========================================================================= */}
      <div className="relative rounded-3xl overflow-hidden border border-[#543512] bg-[#09141A]">
        
        {/* Vault Scene Image Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/20-percent-discount-methodology/imagery/vault-door-gemstone-reserves-3840x2160.png"
            alt="Lithuanian Institutional Vault Door"
            className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030609] via-[#09141A]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030609] via-transparent to-[#030609]/60" />
        </div>

        {/* Content Over Vault Scene */}
        <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#D8BC77] bg-[#030609]/80 border border-[#543512]">
            <img src="/20-percent-discount-methodology/icons/scalable-svg/discount-shield.svg" alt="Shield" className="w-3.5 h-3.5" />
            <span>SECURE LITHUANIAN CUSTODY ALLOCATION</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
            Secure Priority Whitelist Access at the Guaranteed 20% Discount
          </h2>

          <p className="text-xs sm:text-sm text-[#CADADD] leading-relaxed max-w-xl">
            Initial early allocation is capped at $14,390,000 USD across the 10 reference gemstone cohorts. Complete KYC verification to lock your allocation pricing before public minting opens.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onOpenWaitlist}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#AE7E3D] to-[#D8BC77] hover:from-[#BE9D70] hover:to-[#E5B54E] text-[#030609] font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl hover:shadow-[#AE7E3D]/30 transition-all cursor-pointer"
            >
              <span>Apply For Priority Allocation</span>
              <img
                src="/20-percent-discount-methodology/icons/scalable-svg/cta-arrow.svg"
                alt="Arrow"
                className="w-4 h-4 filter brightness-0"
              />
            </button>

            <button
              onClick={() => onNavigate('/assets/programs')}
              className="px-6 py-4 rounded-xl bg-[#09141A]/90 hover:bg-[#131F25] border border-[#543512] hover:border-[#BE9D70] text-[#CADADD] text-xs font-mono font-bold transition-all text-center cursor-pointer"
            >
              Explore 10 Gemstone Cohorts
            </button>
          </div>

          {/* Compliance bullet line */}
          <div className="flex flex-wrap items-center gap-6 pt-3 text-[11px] font-mono text-[#7CB3C7]">
            <div className="flex items-center gap-1.5">
              <img src="/20-percent-discount-methodology/icons/scalable-svg/discount-shield.svg" alt="Lithuanian" className="w-3.5 h-3.5" />
              <span>Lithuanian digital-asset Framework</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#AE7E3D]">✓</span>
              <span>Lithuanian and EU regulatory Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#AE7E3D]">✓</span>
              <span>Fully Insured by Lloyd's</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
