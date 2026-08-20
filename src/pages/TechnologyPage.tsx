import React, { useState } from 'react';
import { 
  Cpu, 
  Lock, 
  Terminal, 
  Code2, 
  ShieldCheck, 
  Layers, 
  ExternalLink, 
  Copy, 
  Check, 
  ArrowRight,
  Database,
  KeyRound,
  FileCode,
  Sparkles
} from 'lucide-react';
import { CallToAction } from '../components/CallToAction';

interface TechnologyPageProps {
  subRoute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({
  subRoute = 'smart-contracts',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator,
  onOpenVerifier
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    subRoute === 'chainlink-por' ? 'por' :
    subRoute === 'white-label' ? 'whitelabel' : 'contracts'
  );
  const [copiedContract, setCopiedContract] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState<'erc3643' | 'chainlink' | 'merkle'>('erc3643');

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedContract(true);
    setTimeout(() => setCopiedContract(false), 2000);
  };

  const sampleSolidity = `// SPDX-License-Identifier: MIT
// GemReserve.io Lithuanian digital-asset Tokenized Precious Gemstone Standard (ERC-3643)
pragma solidity ^0.8.24;

import "@erc3643/contracts/token/Token.sol";
import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";

contract GemReserveToken is Token {
    struct GemstoneMetadata {
        bytes32 merkleLeafHash;      // SHA-256 hash of physical vault canister
        uint32  caratWeightHundredths; // e.g. 542 for 5.42 carats
        string  laserInscription;     // SSEF-982410
        string  vaultLocation;        // VNO-CUSTODY-LT
        uint256 appraisedValuationUsd;// Retail appraised valuation
        bool    isPhysicalRedeemed;   // Escrow burn status
    }

    mapping(uint256 => GemstoneMetadata) public gemstoneLedger;
    AggregatorV3Interface internal porFeed;

    event GemstoneTokenMinted(uint256 indexed tokenId, bytes32 merkleLeafHash);
    event PhysicalRedemptionInitiated(uint256 indexed tokenId, address indexed claimant);

    constructor(
        string memory name,
        string memory symbol,
        address identityRegistry,
        address complianceEngine,
        address _porFeed
    ) Token(name, symbol, 0, identityRegistry, complianceEngine) {
        porFeed = AggregatorV3Interface(_porFeed);
    }
}`;

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100">
      
      {/* Standardized Hero Section */}
      <section className="relative pt-12 pb-16 border-b border-[#D4AF37]/20 bg-gradient-to-b from-[#0F121A] via-[#090A10] to-[#07080B] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[320px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/12 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase flex items-center flex-wrap gap-1.5 justify-center mb-4">
            <button onClick={() => onNavigate('/')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Home
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <button onClick={() => onNavigate('/platform/technology')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Platform
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <span className="text-[#F3E0A3]">
              {activeTab === 'contracts' ? 'Smart Contracts' :
               activeTab === 'por' ? 'Chainlink PoR Oracles' : 'White-Label Engine'}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Cryptographic Protocol & Smart Contracts
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Institutional ERC-3643 permissioned token standard, automated Chainlink Proof of Reserves, and Lithuanian and European Union digital-asset requirements on-chain compliance.
          </p>

          {/* Sub-Nav Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
            {[
              { id: 'contracts', label: 'ERC-3643 Smart Contracts' },
              { id: 'por', label: 'Chainlink PoR Oracles' },
              { id: 'whitelabel', label: 'White-Label Infrastructure' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 sm:px-5 rounded-xl font-serif font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#F5D77F] via-[#E6B042] to-[#C59B27] text-black shadow-[0_0_20px_rgba(212,175,55,0.35)]'
                    : 'bg-[#0E1119] hover:bg-slate-800/80 border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* TAB 1: SMART CONTRACTS */}
        {activeTab === 'contracts' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            
            {/* 3 Standardized Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    IDENTITY STANDARD
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    ERC-3643 (T-REX Protocol)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Unlike standard ERC-20 tokens, ERC-3643 natively enforces transfer rules. Transfers automatically succeed only if receiver holds verified Lithuanian ONCHAINID.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    IMMUTABLE RECORD
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    On-Chain Digital Passports
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Carat weight, microscopic laser inscriptions, color grades, and Lithuanian lab cert numbers are written directly into smart contract bytecode on Ethereum mainnet.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    ESCROW DELIVERY
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    Smart Escrow Redemption
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    When a token holder triggers physical redemption, the token is held in a time-locked smart escrow contract and burned upon notarized physical vault handover.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Code Playground / Sandbox */}
            <div className="rounded-2xl bg-[#0C0E14] border border-[#D4AF37]/40 overflow-hidden shadow-2xl">
              <div className="bg-[#121520] px-6 py-3.5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <FileCode className="w-4 h-4 text-[#E6B042]" />
                  <span className="text-slate-200 font-bold">contracts/GemReserveToken.sol</span>
                  <span className="text-slate-500">• Solidity v0.8.24 • ERC-3643</span>
                </div>
                <button
                  onClick={() => copyCode(sampleSolidity)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedContract ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedContract ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="p-6 bg-[#080A0F] font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
                <pre>{sampleSolidity}</pre>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: CHAINLINK POR */}
        {activeTab === 'por' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#121520] via-[#0E1017] to-[#0A0D14] border border-[#D4AF37]/40 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">Chainlink Proof of Reserves (PoR)</h3>
                    <p className="text-xs text-amber-300 font-mono">DECENTRALIZED ORACLE NETWORK (DON) SYNCED</p>
                  </div>
                </div>

                <button
                  onClick={onOpenVerifier}
                  className="px-5 py-2.5 rounded-xl font-serif font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#F5D77F] via-[#E6B042] to-[#C59B27] text-black shadow-md cursor-pointer flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Launch Live PoR Verifier</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                GemReserve integrates Chainlink Proof of Reserves to provide automated, cryptographic verification of physical vault assets held at GemVault Capital Vilnius secure custody facility. Independent data feeds cross-reference quarterly PwC audit reports and UAB GemVault Capital depository balance logs, updating on-chain Merkle root state hashes every 24 hours.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: WHITE LABEL */}
        {activeTab === 'whitelabel' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="p-8 rounded-2xl bg-[#0E1119] border border-slate-800 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white">Institutional White-Label Infrastructure</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                GemReserve provides turnkey tokenization rails for luxury jewelry Maisons, mining conglomerates, and private banks seeking to launch sovereign gemstone-backed digital products under Lithuanian regulatory cover.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-amber-400 font-bold block mb-1">01. CUSTOM CONTRACTS</span>
                  <p className="text-slate-400">Deploy bespoke branded ERC-3643 tokens with custom royalty splits.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-amber-400 font-bold block mb-1">02. SEPARATE VAULTING</span>
                  <p className="text-slate-400">Dedicated segregated lockers in GemVault Capital Vilnius, GemVault Capital Vilnius, or Singapore secure custody facilities.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-amber-400 font-bold block mb-1">03. REST & GRAPHQL API</span>
                  <p className="text-slate-400">Direct endpoints for real-time inventory, pricing, and custody states.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </section>

      {/* Standard Call to Action */}
      <CallToAction
        onOpenWaitlist={onOpenWaitlist}
        onOpenCalculator={onOpenCalculator}
      />

    </div>
  );
};
