import React from 'react';
import { Gem, ShieldCheck, QrCode, ArrowRight, Sparkles, MapPin, Eye } from 'lucide-react';
import { GemstoneAsset } from '../types';

interface GemstoneCardProps {
  asset: GemstoneAsset;
  onInspect: (asset: GemstoneAsset) => void;
  onRedeem: (asset: GemstoneAsset) => void;
  onOpenWaitlist: () => void;
}

export const GemstoneCard: React.FC<GemstoneCardProps> = ({
  asset,
  onInspect,
  onRedeem,
  onOpenWaitlist
}) => {
  const discountPrice = asset.discountPriceUsd || asset.estimatedValueUsd * 0.8;

  return (
    <div className="group rounded-2xl bg-gradient-to-b from-[#111420] via-[#0E1017] to-[#0A0B10] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.2)] hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
      
      {/* 1. Image Container with Standardized Aspect Ratio */}
      <div className="relative aspect-4/3 overflow-hidden bg-black border-b border-slate-800/80">
        <img
          src={asset.imageUrl}
          alt={asset.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B10] via-transparent to-black/35" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#D4AF37]/40 text-[#F5D77F] font-mono text-[11px] font-semibold">
            {asset.carat} ct • {asset.cut}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-black font-serif font-bold text-[10px] uppercase tracking-wider shadow-sm">
            {asset.certificationLab} CERTIFIED
          </span>
        </div>

        {/* Bottom Floating Pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0A0C12]/90 backdrop-blur-md border border-slate-700/80 text-[10px] font-mono text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-[#E6B042]" />
          <span>{asset.origin.split(',')[0]}</span>
        </div>
      </div>

      {/* 2. Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Title & Description */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="uppercase text-amber-400 font-semibold tracking-wider">{asset.category}</span>
            <span className="text-slate-500 font-mono">ID: {asset.tokenId}</span>
          </div>

          <h3 className="font-serif font-bold text-lg text-slate-100 group-hover:text-[#F5D77F] transition-colors line-clamp-1">
            {asset.name}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
            {asset.description}
          </p>
        </div>

        {/* Spec Pill Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">COLOR GRADE</span>
            <span className="font-semibold text-slate-200 truncate block mt-0.5">{asset.colorGrade}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
            <span className="text-slate-500 block text-[10px] uppercase tracking-wider">TREATMENT</span>
            <span className="font-semibold text-emerald-400 truncate block mt-0.5">{asset.treatment}</span>
          </div>
        </div>

        {/* Pricing Box with 20% Discount Highlight */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-slate-900 to-[#141824] border border-[#D4AF37]/35 space-y-1">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400">
            <span>Appraised Retail Value:</span>
            <span className="line-through text-slate-500 font-semibold">${asset.estimatedValueUsd.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-[#E6B042]" />
              <span>Waitlist (20% Off):</span>
            </span>
            <span className="font-serif font-bold text-emerald-400 text-base">
              ${discountPrice.toLocaleString()} USD
            </span>
          </div>
        </div>

        {/* Standard Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            onClick={() => onInspect(asset)}
            className="py-2.5 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:border-slate-600"
          >
            <Eye className="w-3.5 h-3.5 text-[#E6B042]" />
            <span>Digital Passport</span>
          </button>

          <button
            onClick={() => onRedeem(asset)}
            className="py-2.5 px-3 rounded-xl bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[#F5D77F] text-xs font-serif font-bold tracking-wider flex items-center justify-center gap-1 transition-all cursor-pointer"
          >
            <span>Redeem Stone</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>

    </div>
  );
};
