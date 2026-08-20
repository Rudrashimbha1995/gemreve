import React, { useState } from 'react';
import { X, Wallet, ShieldCheck, CheckCircle2, Lock, ArrowRight } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectWallet: (address: string) => void;
  currentAddress: string | null;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  onConnectWallet,
  currentAddress
}) => {
  const [connecting, setConnecting] = useState<string | null>(null);

  if (!isOpen) return null;

  const walletOptions = [
    {
      id: 'metamask',
      name: 'MetaMask / Web3',
      desc: 'Connect browser extension or mobile wallet',
      icon: '🦊',
      sampleAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e'
    },
    {
      id: 'lithuanian-trust',
      name: 'LithuanianID & Taurus Institutional Custody',
      desc: 'Lithuanian and EU regulatory-regulated Lithuanian institutional vault gateway',
      icon: '🇨🇭',
      sampleAddress: '0x99A8c3127814bCe88921a4f00192837465019283'
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect v2',
      desc: 'Scan with 300+ mobile crypto wallets',
      icon: '⚡',
      sampleAddress: '0x184C0532925a3b844Bc454e4438f44e742d35Cc6'
    },
    {
      id: 'ledger',
      name: 'Ledger / Trezor Hardware Vault',
      desc: 'Cold storage hardware signer',
      icon: '🛡️',
      sampleAddress: '0x88921a4f0019283746501928374650192849a817'
    }
  ];

  const handleSelect = (sampleAddress: string, name: string) => {
    setConnecting(name);
    setTimeout(() => {
      onConnectWallet(sampleAddress);
      setConnecting(null);
      onClose();
    }, 600);
  };

  const handleDisconnect = () => {
    onConnectWallet('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#0C0E14] border border-[#D4AF37]/50 rounded-2xl shadow-[0_0_60px_rgba(212,175,55,0.25)] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#121622] px-6 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-[#F5D77F]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-slate-100 uppercase tracking-wider">
                Connect Lithuanian Identity & Wallet
              </h3>
              <p className="text-[10px] text-amber-300 font-mono">
                ERC-3643 PERMISSIONED ASSET SUITE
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

        {/* Body */}
        <div className="p-6 space-y-4">
          {currentAddress ? (
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-slate-100">Wallet Connected</h4>
                <p className="text-xs font-mono text-amber-300 mt-1">{currentAddress}</p>
                <p className="text-[11px] text-emerald-400 mt-1">Lithuanian KYC / AML Permissioned Status: Verified Active</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleDisconnect}
                  className="w-full py-2.5 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 hover:bg-red-900/50 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Disconnect Wallet
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {walletOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.sampleAddress, opt.name)}
                  disabled={connecting !== null}
                  className="w-full p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-[#D4AF37]/50 hover:bg-slate-800/80 transition-all text-left flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <div className="text-xs font-semibold text-slate-200 group-hover:text-[#F5D77F]">
                        {opt.name}
                      </div>
                      <div className="text-[11px] text-slate-400">{opt.desc}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#E6B042] transform group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          )}

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-[#D4AF37]" />
              Lithuanian and EU regulatory Qualified Custody
            </span>
            <span className="text-slate-500">ERC-3643 v4.2</span>
          </div>
        </div>

      </div>
    </div>
  );
};
