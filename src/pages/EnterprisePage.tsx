import React, { useState } from 'react';
import { 
  Building2, 
  Gem, 
  Terminal, 
  Code2, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink,
  Copy,
  Check,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import { EnterpriseButton } from '../components/EnterpriseButton';
import { CallToAction } from '../components/CallToAction';

interface EnterprisePageProps {
  subRoute?: string;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
}

export const EnterprisePage: React.FC<EnterprisePageProps> = ({
  subRoute = 'partnerships',
  onNavigate,
  onOpenWaitlist,
  onOpenCalculator
}) => {
  const [activeTab, setActiveTab] = useState<string>(
    subRoute === 'api' ? 'api' : 'partnerships'
  );
  const [copiedEndpoint, setCopiedEndpoint] = useState(false);
  const [selectedApiLang, setSelectedApiLang] = useState<'curl' | 'typescript' | 'python'>('curl');

  const copyText = (txt: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedEndpoint(true);
    setTimeout(() => setCopiedEndpoint(false), 2000);
  };

  const curlCode = `curl -X GET "https://api.gemreserve.io/v1/vault/assets" \\
  -H "Authorization: Bearer sk_live_lithuanian_gemr_982410a" \\
  -H "Content-Type: application/json"`;

  const tsCode = `import { GemReserveClient } from '@gemreserve/sdk';

const client = new GemReserveClient({
  apiKey: process.env.GEMRESERVE_API_KEY,
  environment: 'production' // GemVault Capital Vilnius secure custody facility Gateway
});

const asset = await client.assets.getById('GEMR-001');
console.log('Appraised USD:', asset.estimatedValueUsd);
console.log('Merkle Root:', asset.merkleLeafHash);`;

  const pyCode = `import gemreserve

client = gemreserve.Client(api_key="sk_live_lithuanian_gemr_982410a")
assets = client.vault.list_active_reserves(category="Ruby")

for stone in assets:
    print(f"{stone.name} ({stone.carat} ct) - Vault: {stone.vault_location}")`;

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
            <button onClick={() => onNavigate('/business/enterprise')} className="hover:text-[#F3E0A3] transition-colors cursor-pointer">
              Enterprise
            </button>
            <span className="text-[#8E6F1D] font-serif select-none">›</span>
            <span className="text-[#F3E0A3]">
              {activeTab === 'partnerships' ? 'Solutions' : 'Developer API'}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Enterprise & Mining Partnerships
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Turnkey tokenization infrastructure, Lithuanian secure custody vaulting, and programmable APIs for Luxury Maisons and Family Offices.
          </p>

          {/* Sub-Nav Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
            {[
              { id: 'partnerships', label: 'Maison & Mining Alliances' },
              { id: 'api', label: 'Developer REST & GraphQL API' }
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
        
        {/* TAB 1: PARTNERSHIPS */}
        {activeTab === 'partnerships' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            
            {/* 3 Standardized Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <Gem className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    PRIMARY SOURCING
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    Direct Mine-to-Vault Ingestion
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Artisanal and corporate mining groups tokenize rough and cut inventory directly at mine-mouth with full provenance tracking and immediate institutional liquidity.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    HIGH JEWELRY MAISONS
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    Digital Passports for Luxury Brands
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Provide your high-jewelry clientele with immutable, cryptographic certificates of authenticity and insured Lithuanian secure custody backup.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.15)] hover:-translate-y-1 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6B042] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider mb-1">
                    PRIVATE BANKING
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors mb-2">
                    Family Office Collateral Lending
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Lithuanian wealth managers can offer Lombard credit lines backed by tokenized gemstone collateral with real-time automated oracle valuation feeds.
                  </p>
                </div>
              </div>
            </div>

            {/* Enterprise Action */}
            <div className="text-center pt-4">
              <EnterpriseButton
                onClick={() => onNavigate('/company/contact')}
              >
                Contact Our Enterprise Team
              </EnterpriseButton>
            </div>

          </div>
        )}

        {/* TAB 2: DEVELOPER API */}
        {activeTab === 'api' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="p-8 rounded-2xl bg-[#0E1119] border border-slate-800 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">GemReserve REST & GraphQL Endpoints</h3>
                  <p className="text-xs text-amber-300 font-mono mt-1">HTTPS GATEWAY: https://api.gemreserve.io/v1</p>
                </div>

                <div className="flex items-center gap-2">
                  {(['curl', 'typescript', 'python'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setSelectedApiLang(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase cursor-pointer transition-all ${
                        selectedApiLang === lang
                          ? 'bg-[#D4AF37] text-black font-bold'
                          : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Display */}
              <div className="rounded-xl bg-[#080A0F] border border-slate-800 p-5 font-mono text-xs text-slate-300 overflow-x-auto relative">
                <button
                  onClick={() => copyText(selectedApiLang === 'curl' ? curlCode : selectedApiLang === 'typescript' ? tsCode : pyCode)}
                  className="absolute top-3 right-3 p-1.5 rounded-md bg-slate-800 text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedEndpoint ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <pre>{selectedApiLang === 'curl' ? curlCode : selectedApiLang === 'typescript' ? tsCode : pyCode}</pre>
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
