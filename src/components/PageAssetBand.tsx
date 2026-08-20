import React from 'react';

interface PageAssetBandProps {
  assetRoot: string;
  image: string;
  fallbackImage: string;
  eyebrow: string;
  title: string;
  description: string;
}

export const PageAssetBand: React.FC<PageAssetBandProps> = ({
  assetRoot,
  image,
  fallbackImage,
  eyebrow,
  title,
  description
}) => {
  const iconRoot = `/${assetRoot}/icons/scalable-svg`;
  const shapeRoot = `/${assetRoot}/ui-shapes`;

  return (
    <section className="border-y border-[#1A1C24] bg-[#090A0F] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8">
          <img
            src={`${shapeRoot}/section-heading-divider.svg`}
            alt=""
            className="h-4 max-w-[240px] opacity-80"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#C59B27] uppercase">
              <img src={`${iconRoot}/brand-shield.svg`} alt="" className="w-4 h-4 object-contain" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
              {title}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300">{description}</p>
            <div className="grid grid-cols-3 gap-3 pt-2 text-center">
              {[
                ['brand-shield.svg', 'Verified asset'],
                ['cta-arrow.svg', 'Protected custody'],
                ['nav-chevron.svg', 'Documented proof']
              ].map(([icon, label]) => (
                <div key={icon} className="rounded-xl border border-slate-800 bg-[#0B0D13] px-2 py-3">
                  <img src={`${iconRoot}/${icon}`} alt="" className="mx-auto mb-2 h-5 w-5 object-contain" />
                  <span className="block text-[10px] font-mono uppercase tracking-wide text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-[#C59B27]/40 bg-black shadow-2xl">
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.src = fallbackImage;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07080A]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 rounded-lg border border-[#E5B54E]/40 bg-black/70 px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-[#F3E0A3]">
                {assetRoot.replaceAll('-', ' ')} / native asset pack
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
