import React from 'react';
import { CanonicalGemstone } from '../data/canonicalGemstones';

interface GemstoneProfilePageProps {
  gemstone: CanonicalGemstone;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenVerifier: () => void;
  onInitiateRedemption: (gemstone: CanonicalGemstone) => void;
}

const gemThemeBySlug: Record<string, { primary: string; accent: string; glow: string }> = {
  'burmese-ruby': { primary: '#F21F3F', accent: '#FF9AAA', glow: 'rgba(242,31,63,0.18)' },
  'blue-sapphire': { primary: '#4DA3FF', accent: '#B7D7FF', glow: 'rgba(77,163,255,0.16)' },
  'colombian-emerald': { primary: '#28C480', accent: '#A9F2D1', glow: 'rgba(40,196,128,0.16)' },
  'pink-diamond': { primary: '#E8E2D7', accent: '#F4F0EA', glow: 'rgba(232,226,215,0.16)' },
  'pink-sapphire': { primary: '#F26AB3', accent: '#F8C6E0', glow: 'rgba(242,106,179,0.16)' },
  'yellow-sapphire': { primary: '#F4C44A', accent: '#F8E39A', glow: 'rgba(244,196,74,0.16)' },
  amethyst: { primary: '#A58DFF', accent: '#D7CEFF', glow: 'rgba(165,141,255,0.18)' },
  aquamarine: { primary: '#3CD4F1', accent: '#A7EEF7', glow: 'rgba(60,212,241,0.16)' },
  spinel: { primary: '#F45D63', accent: '#FFB4B8', glow: 'rgba(244,93,99,0.16)' },
  'tsavorite-garnet': { primary: '#2CCB8E', accent: '#A4F1C9', glow: 'rgba(44,203,142,0.16)' }
  ,charoite: { primary: '#BD70E7', accent: '#E2B8F5', glow: 'rgba(189,112,231,0.16)' },
  chrysoprase: { primary: '#56D89A', accent: '#B3F2D2', glow: 'rgba(86,216,154,0.16)' },
  'italian-jade': { primary: '#78C930', accent: '#C5F09A', glow: 'rgba(120,201,48,0.16)' },
  jasper: { primary: '#D8784A', accent: '#F2B49B', glow: 'rgba(216,120,74,0.16)' },
  'natural-rough-peridot': { primary: '#A8D83A', accent: '#D9F39A', glow: 'rgba(168,216,58,0.16)' },
  'natural-rough-ruby-c-quality': { primary: '#D21E33', accent: '#FF9BA8', glow: 'rgba(210,30,51,0.16)' },
  'natural-rough-ruby-trapiche': { primary: '#F02D4A', accent: '#FF9AAA', glow: 'rgba(240,45,74,0.16)' },
  'natural-rough-ruby': { primary: '#F22845', accent: '#FF9AAA', glow: 'rgba(242,40,69,0.16)' },
  'rutilated-quartz': { primary: '#C99A48', accent: '#F0D08A', glow: 'rgba(201,154,72,0.16)' },
  'natural-rough-tourmaline': { primary: '#63C945', accent: '#B6F09A', glow: 'rgba(99,201,69,0.16)' },
  'natural-rough-aquamarine': { primary: '#65D8EE', accent: '#B5F3FB', glow: 'rgba(101,216,238,0.16)' },
  'natural-rough-emerald': { primary: '#25D48A', accent: '#A9F2D1', glow: 'rgba(37,212,138,0.16)' },
  peridot: { primary: '#80D62C', accent: '#C8F48B', glow: 'rgba(128,214,44,0.16)' },
  tourmaline: { primary: '#63C945', accent: '#B6F09A', glow: 'rgba(99,201,69,0.16)' }
};

const iconFilterBySlug: Record<string, string> = {
  'burmese-ruby': 'brightness(0) saturate(100%) invert(18%) sepia(95%) saturate(4700%) hue-rotate(342deg) brightness(104%) contrast(96%)',
  'blue-sapphire': 'brightness(0) saturate(100%) invert(53%) sepia(82%) saturate(1770%) hue-rotate(186deg) brightness(101%) contrast(101%)',
  'colombian-emerald': 'brightness(0) saturate(100%) invert(59%) sepia(57%) saturate(950%) hue-rotate(106deg) brightness(90%) contrast(88%)',
  'pink-diamond': 'brightness(0) saturate(100%) invert(91%) sepia(12%) saturate(203%) hue-rotate(349deg) brightness(105%) contrast(93%)',
  'pink-sapphire': 'brightness(0) saturate(100%) invert(56%) sepia(75%) saturate(1200%) hue-rotate(291deg) brightness(101%) contrast(91%)',
  'yellow-sapphire': 'brightness(0) saturate(100%) invert(78%) sepia(77%) saturate(700%) hue-rotate(351deg) brightness(101%) contrast(91%)',
  amethyst: 'brightness(0) saturate(100%) invert(62%) sepia(52%) saturate(1200%) hue-rotate(214deg) brightness(105%) contrast(100%)',
  aquamarine: 'brightness(0) saturate(100%) invert(76%) sepia(55%) saturate(1100%) hue-rotate(143deg) brightness(98%) contrast(90%)',
  spinel: 'brightness(0) saturate(100%) invert(48%) sepia(75%) saturate(1500%) hue-rotate(320deg) brightness(103%) contrast(94%)',
  'tsavorite-garnet': 'brightness(0) saturate(100%) invert(65%) sepia(47%) saturate(900%) hue-rotate(105deg) brightness(94%) contrast(89%)'
  ,charoite: 'brightness(0) saturate(100%) invert(55%) sepia(43%) saturate(1100%) hue-rotate(247deg) brightness(105%) contrast(92%)',
  peridot: 'brightness(0) saturate(100%) invert(76%) sepia(57%) saturate(900%) hue-rotate(38deg) brightness(105%) contrast(90%)',
  tourmaline: 'brightness(0) saturate(100%) invert(67%) sepia(53%) saturate(850%) hue-rotate(77deg) brightness(94%) contrast(89%)'
};

const buildGemTitle = (name: string) => {
  const value = name.toUpperCase();
  if (value.includes('BLUE SAPPHIRE')) return 'BLUE SAPPHIRE';
  if (value.includes('PIGEON')) return 'RUBY';
  if (value.includes('RUBY')) return 'RUBY';
  if (value.includes('EMERALD')) return 'EMERALD';
  if (value.includes('DIAMOND')) return 'DIAMOND';
  if (value.includes('PINK SAPPHIRE')) return 'PINK SAPPHIRE';
  if (value.includes('YELLOW SAPPHIRE')) return 'YELLOW SAPPHIRE';
  if (value.includes('AMETHYST')) return 'AMETHYST';
  if (value.includes('AQUAMARINE')) return 'AQUAMARINE';
  if (value.includes('SPINEL')) return 'SPINEL';
  if (value.includes('TSAVORITE')) return 'TSAVORITE GARNET';
  return value;
};

const getHeroImage = (slug: string) => {
  const map: Record<string, string> = {
    'burmese-ruby': '/ruby/hero/desktop-3840x2160.png',
    'blue-sapphire': '/all-gemstone-programs/imagery/gem-sapphire-2048x2048.png',
    'colombian-emerald': '/emerald/hero/desktop-3840x2160.png',
    'pink-diamond': '/homepage/imagery/gem-diamond-2048x2048.png',
    'pink-sapphire': '/all-gemstone-programs/imagery/gem-pink-sapphire-2048x2048.png',
    'yellow-sapphire': '/all-gemstone-programs/imagery/gem-yellow-sapphire-2048x2048.png',
    amethyst: '/all-gemstone-programs/imagery/gem-amethyst-2048x2048.png',
    aquamarine: '/aquamarine/hero/desktop-3840x2160.png',
    spinel: '/all-gemstone-programs/imagery/gem-spinel-2048x2048.png',
    'tsavorite-garnet': '/all-gemstone-programs/imagery/gem-tsavorite-2048x2048.png'
    ,charoite: '/natural-raw-charoite/hero/desktop-3840x2160.png',
    chrysoprase: '/natural-rough-chrysoprase/hero/desktop-3840x2160.png',
    'italian-jade': '/natural-rough-italian-jade/hero/desktop-3840x2160.png',
    jasper: '/natural-rough-jasper/hero/desktop-3840x2160.png',
    'natural-rough-peridot': '/natural-rough-peridot/hero/desktop-3840x2160.png',
    'natural-rough-ruby-c-quality': '/natural-rough-ruby-c-quality/hero/desktop-3840x2160.png',
    'natural-rough-ruby-trapiche': '/natural-rough-ruby-trapiche/hero/desktop-3840x2160.png',
    'natural-rough-ruby': '/natural-rough-ruby/hero/desktop-3840x2160.png',
    'rutilated-quartz': '/natural-rough-rutilated-quartz/hero/desktop-3840x2160.png',
    'natural-rough-tourmaline': '/natural-rough-tourmaline/hero/desktop-3840x2160.png',
    'natural-rough-aquamarine': '/natural-rough-aquamarine/hero/desktop-3840x2160.png',
    'natural-rough-emerald': '/natural-rough-emerald/hero/desktop-3840x2160.png',
    peridot: '/peridot/hero/desktop-3840x2160.png',
    tourmaline: '/tourmaline/hero/desktop-3840x2160.png'
  };
  return map[slug] || '/homepage/imagery/gem-ruby-2048x2048.png';
};

const getHeroPosition = (slug: string) => ({
  'burmese-ruby': '108% center',
  'blue-sapphire': '124% center',
  'colombian-emerald': '108% center',
  'pink-diamond': '124% center',
  'pink-sapphire': '124% center',
  'yellow-sapphire': '124% center',
  amethyst: '124% center',
  aquamarine: '108% center',
  spinel: '124% center',
  'tsavorite-garnet': '124% center',
  alexandrite: '124% center',
  charoite: '124% center',
  chrysoprase: '124% center',
  'italian-jade': '124% center',
  jasper: '124% center',
  'natural-rough-peridot': '124% center',
  'natural-rough-ruby-c-quality': '124% center',
  'natural-rough-ruby-trapiche': '124% center',
  'natural-rough-ruby': '124% center',
  'rutilated-quartz': '124% center',
  'natural-rough-tourmaline': '124% center',
  'natural-rough-aquamarine': '124% center',
  'natural-rough-emerald': '124% center',
  peridot: '124% center',
  tourmaline: '124% center'
}[slug] || '108% center');

const naturalFolderBySlug: Record<string, string> = {
  charoite: 'natural-raw-charoite',
  alexandrite: 'natural-rough-alexandrite',
  'natural-rough-aquamarine': 'natural-rough-aquamarine',
  chrysoprase: 'natural-rough-chrysoprase',
  'natural-rough-emerald': 'natural-rough-emerald',
  'italian-jade': 'natural-rough-italian-jade',
  jasper: 'natural-rough-jasper',
  'natural-rough-peridot': 'natural-rough-peridot',
  'natural-rough-ruby': 'natural-rough-ruby',
  'natural-rough-ruby-c-quality': 'natural-rough-ruby-c-quality',
  'natural-rough-ruby-trapiche': 'natural-rough-ruby-trapiche',
  'rutilated-quartz': 'natural-rough-rutilated-quartz',
  'natural-rough-tourmaline': 'natural-rough-tourmaline',
  peridot: 'peridot',
  tourmaline: 'tourmaline',
  'burmese-ruby': 'ruby',
  aquamarine: 'aquamarine'
};

const getDetailIcon = (file: string, slug?: string) => {
  const folder = slug ? naturalFolderBySlug[slug] : undefined;
  if (!folder) return `/all-gemstone-programs/icons/scalable-svg/${file}`;
  const naturalIcon = folder === 'aquamarine'
    ? file.includes('shield') || file.includes('lock') ? 'hero-verified-shield.svg' : 'investment-scarcity-sunburst.svg'
    : file.includes('origin') ? 'origin-globe.svg' : file.includes('shield') || file.includes('lock') ? 'shield-check.svg' : 'faceted-gem.svg';
  return `/${folder}/icons/scalable-svg/${naturalIcon}`;
};

const getOverviewIcon = (slug: string, index: number) => {
  const folder = naturalFolderBySlug[slug];
  const files = ['overview-diamond.svg', 'color-drop.svg', 'origin-globe.svg', 'hardness-hex.svg', 'clarity-sliders.svg', 'certificate-seal.svg'];
  const aquamarineFiles = ['overview-diamond.svg', 'investment-demand-gem.svg', 'origin-location-pin.svg', 'investment-tangible-orbit.svg', 'asset-highlight-uptrend.svg', 'hero-transparent-dossier.svg'];
  return folder
    ? `/${folder}/icons/scalable-svg/${folder === 'aquamarine' ? aquamarineFiles[index] : files[index]}`
    : `/all-gemstone-programs/icons/scalable-svg/${files[index]}`;
};

const getDetailImage = (slug: string, file: string) => {
  const folder = naturalFolderBySlug[slug];
  if (!folder) return '/all-gemstone-programs/imagery/gem-ruby-2048x2048.png';
  const polishedImages: Record<string, Record<string, string>> = {
    aquamarine: {
      'about-rough-lineup.png': 'details-aquamarine-square.png',
      'custody-vault-with-rough-stones.png': 'bottom-cta-vault.png'
    },
    ruby: {
      'about-rough-lineup.png': 'about-gem-lineup.png',
      'custody-vault-with-rough-stones.png': 'custody-vault-and-gems.png'
    },
    peridot: {
      'about-rough-lineup.png': 'about-gem-lineup.png',
      'custody-vault-with-rough-stones.png': 'custody-vault-and-gems.png'
    },
    tourmaline: {
      'about-rough-lineup.png': 'about-gem-lineup.png',
      'custody-vault-with-rough-stones.png': 'custody-vault-and-gems.png'
    }
  };
  return `/${folder}/imagery/${polishedImages[folder]?.[file] || file}`;
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="gemstone-section-title my-2 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[var(--gem-accent)]">
    <span className="gemstone-heading-line gemstone-heading-line-left" aria-hidden="true" />
    <span className="shrink-0 bg-black px-1">{children}</span>
    <span className="gemstone-heading-line gemstone-heading-line-right" aria-hidden="true" />
  </h2>
);

export const GemstoneProfilePage: React.FC<GemstoneProfilePageProps> = ({
  gemstone,
  onNavigate,
  onOpenWaitlist,
  onOpenVerifier,
  onInitiateRedemption
}) => {
  const slug = gemstone.slug;
  const theme = gemThemeBySlug[slug] || gemThemeBySlug['burmese-ruby'];
  const iconFilter = iconFilterBySlug[slug] || iconFilterBySlug['burmese-ruby'];
  const heroImage = getHeroImage(slug);
  const heroPosition = getHeroPosition(slug);
  const primaryTitle = buildGemTitle(gemstone.name);

  const factPairs = [
    ['Gemstone Type', gemstone.category],
    ['Color Range', gemstone.colorGrade],
    ['Origin', gemstone.origin],
    ['Hardness', '9.0 Mohs'],
    ['Clarity', gemstone.clarityGrade],
    ['Certification', gemstone.certificationLab]
  ];

  return (
    <main
      className="gemstone-profile home-reference min-h-screen overflow-x-hidden bg-black text-[#f4f2ee]"
      style={{ '--gem-accent': theme.primary, '--gem-border': `${theme.primary}88` } as React.CSSProperties}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="relative min-h-[430px] overflow-hidden pb-4 pt-4 sm:min-h-[440px] lg:min-h-[500px]">
          <img src={heroImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-80" style={{ objectPosition: heroPosition }} />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
          <div className="absolute inset-y-0 right-0 w-[34%] bg-gradient-to-l from-black/95 via-black/75 to-transparent" />
          <div className="relative z-10 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: theme.primary }}>
            <img src={getDetailIcon('brand-shield.svg', slug)} alt="" className="h-4 w-4" style={{ filter: iconFilter }} />
            <button onClick={() => onNavigate('/')} className="hover:text-[var(--gem-accent)]">HOME</button>
            <span style={{ color: theme.primary }}>›</span>
            <button onClick={() => onNavigate('/assets/programs')} className="hover:text-[var(--gem-accent)]">ASSETS</button>
            <span style={{ color: theme.primary }}>›</span>
            <span className="text-[#f4f2ee]">{primaryTitle}</span>
          </div>

          <div className="relative z-10 mt-6 grid items-center">
            <div className="max-w-[470px] space-y-4 lg:py-5">
              <h1 className="font-serif text-[38px] font-normal leading-[0.96] tracking-tight text-white sm:text-[50px] lg:text-[52px]">
                {primaryTitle}
              </h1>
              <p className="text-[18px] italic text-[#f3d379]" style={{ color: theme.primary }}>
                {gemstone.tagline}
              </p>
              <p className="max-w-[500px] text-[12px] leading-[1.7] text-[#d9d4ce]">
                {gemstone.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={onOpenWaitlist} className="enterprise-btn-sm !min-w-0 !px-4 !py-2 !text-[11px]">Join Waitlist</button>
                <button onClick={() => onNavigate('/assets/programs')} className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--gem-accent)] bg-transparent px-4 py-2 text-[11px] font-bold text-[var(--gem-accent)] transition-colors hover:bg-[var(--gem-accent)]/10">VIEW ALL GEMSTONE PROGRAMS</button>
              </div>
              <div className="gemstone-trust-box relative max-w-[360px] rounded-md border border-[var(--gem-border)] bg-black/75 px-3 py-2.5">
                <div className="flex items-start gap-3">
                  <img src={getDetailIcon('brand-shield.svg', slug)} alt="" className="h-8 w-8 shrink-0" style={{ filter: iconFilter }} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--gem-accent)]">Real Assets. Real Value. Real Trust.</div>
                    <div className="mt-1 text-[10px] leading-[1.5] text-[#ddd]">Every specimen is ethically sourced, authenticated, and securely stored.</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section className="pb-0">
          <SectionTitle>AT A GLANCE</SectionTitle>
          <div className="home-box-line relative overflow-x-auto rounded-md border border-[var(--gem-border)] bg-black">
            <div className="grid min-w-[900px] grid-cols-6 gap-0">
              {factPairs.map(([label, value], index) => (
                <div key={label} className="gemstone-glance-cell relative px-4 py-5 text-center">
                  <img src={getOverviewIcon(slug, index)} alt="" className="mx-auto mb-2 h-8 w-8 opacity-80" style={{ filter: iconFilter }} />
                  <h3 className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">{label}</h3>
                  <p className="mt-2 text-[10px] leading-[1.55] text-[#ddd]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-0">
          <SectionTitle>ABOUT THIS GEM</SectionTitle>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-4 sm:p-5">
            <div className="gemstone-three-blocks grid gap-0 lg:grid-cols-[1.2fr_0.9fr_0.8fr]">
              <div className="space-y-3 text-[11px] leading-[1.7] text-[#d3cec6]">
                <p>{gemstone.description}</p>
                <p>{gemstone.gemologicalNotes}</p>
              </div>
              <div className="gemstone-three-blocks-image px-0 lg:px-5">
                <img src={getDetailImage(slug, 'about-rough-lineup.png')} alt={`${gemstone.name} specimens`} className="gemstone-blended-image h-40 w-full object-contain" />
              </div>
              <div className="gemstone-three-blocks-details pl-0 lg:pl-5">
                <div className="space-y-3">
                  {[
                    ['Origin', gemstone.origin],
                    ['Treatment', gemstone.treatment],
                    ['Certification', gemstone.certificationLab],
                    ['Vault', gemstone.vaultLocation]
                  ].map(([label, value]) => (
                    <div key={label} className="border-b border-[var(--gem-border)] pb-2 last:border-b-0">
                      <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--gem-accent)]">{label}</div>
                      <div className="mt-1 text-[10px] leading-[1.6] text-[#ddd]">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-0">
          <SectionTitle>WHY IT MATTERS</SectionTitle>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-4 sm:p-5">
            <div className="gemstone-block-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Investment Access', 'Fractional digital ownership backed by audited physical reserve assets.'],
                ['Historic Demand', 'Collector markets continue to favor rare, high-saturation stones.'],
                ['Secure Custody', 'Insured vault storage and chain-of-title verification protect value.'],
                ['Ownership Proof', 'Merklized reserve records and digital passports confirm provenance.']
              ].map(([title, text]) => (
                <div key={title} className="gemstone-divider-block relative bg-[#050809] p-3">
                  <img src={getDetailIcon(['feature-backed-diamond.svg', 'feature-liquid-globe.svg', 'feature-vault-lock.svg', 'feature-verified-shield.svg'][['Investment Access', 'Historic Demand', 'Secure Custody', 'Ownership Proof'].indexOf(title)], slug)} alt="" className="mb-3 h-9 w-9" style={{ filter: iconFilter }} />
                  <h3 className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">{title}</h3>
                  <p className="mt-2 text-[10px] leading-[1.6] text-[#ddd]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-0">
          <SectionTitle>MARKET COMPARABLES</SectionTitle>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-4 sm:p-5">
            <div className="space-y-0">
              {gemstone.marketComparables.map((item) => (
                <div key={`${item.description}-${item.date}`} className="flex flex-col gap-2 border-b border-[var(--gem-border)] py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-[11px] text-[var(--gem-accent)]">{item.description}</div>
                    <div className="mt-1 text-[10px] text-[#a9a19a]">{item.auctionHouse} • {item.date}</div>
                  </div>
                  <div className="text-[11px] font-semibold text-[#f4f2ee]">${item.salePriceUsd.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-0">
          <SectionTitle>MARKET INSIGHTS</SectionTitle>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-4 sm:p-5">
            <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <h3 className="text-[14px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">Collector Market Momentum</h3>
                <p className="mt-3 max-w-md text-[11px] leading-[1.7] text-[#d3cec6]">Comparable auction performance shows resilient demand for rare, authenticated {primaryTitle.toLowerCase()} assets.</p>
              </div>
              <div className="gemstone-divider-block relative bg-[#050809] p-3">
                <svg viewBox="0 0 640 230" className="h-auto w-full" role="img" aria-label={`${primaryTitle} market insights chart`}>
                  <defs>
                    <linearGradient id={`market-fill-${slug}`} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={theme.primary} stopOpacity="0.35" />
                      <stop offset="100%" stopColor={theme.primary} stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {[35, 80, 125, 170, 215].map((y) => <line key={y} x1="48" x2="620" y1={y} y2={y} stroke={theme.primary} strokeOpacity="0.22" strokeWidth="1" />)}
                  <path d="M48 185 L162 169 L276 137 L390 111 L504 78 L620 25 L620 215 L48 215 Z" fill={`url(#market-fill-${slug})`} />
                  <path d="M48 185 L162 169 L276 137 L390 111 L504 78 L620 25" fill="none" stroke={theme.primary} strokeWidth="3" />
                  {[['2020', 48, 185], ['2021', 162, 169], ['2022', 276, 137], ['2023', 390, 111], ['2024', 504, 78], ['2025', 620, 25]].map(([year, x, y]) => (
                    <g key={year as string}>
                      <circle cx={x as number} cy={y as number} r="5" fill={theme.primary} />
                      <text x={x as number} y="228" textAnchor="middle" fill="#aaa" fontSize="11">{year}</text>
                    </g>
                  ))}
                  <text x="8" y="24" fill="#aaa" fontSize="11">VALUE INDEX</text>
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="py-0">
          <SectionTitle>PROVENANCE & CUSTODY</SectionTitle>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-4 sm:p-5">
            <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
              <div className="space-y-3 text-[11px] leading-[1.7] text-[#d3cec6]">
                <p>{gemstone.provenanceHistory}</p>
                <img src={getDetailImage(slug, 'custody-vault-with-rough-stones.png')} alt={`${gemstone.name} in secure custody`} className="gemstone-blended-image mt-4 h-36 w-full object-contain object-left" />
              </div>
              <div className="space-y-3">
                {[
                  ['Vault Location', gemstone.vaultLocation],
                  ['Custodian', gemstone.custodian],
                  ['Insurance', gemstone.insuranceProvider],
                  ['Token Standard', gemstone.tokenStandard]
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-3 border-b border-[var(--gem-border)] pb-2 last:border-b-0">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--gem-accent)]">{label}</span>
                    <span className="max-w-[210px] text-right text-[10px] leading-[1.6] text-[#ddd]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-5 grid gap-4 xl:grid-cols-3">
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-5 text-left">
            <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">Own Real Value</div>
            <p className="mt-2 text-[10px] leading-[1.7] text-[#ddd]">Diversify into physical gemstones beyond paper markets, backed by immutable reserve records.</p>
          </div>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-5 text-left">
            <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">Liquidity & Redemption</div>
            <p className="mt-2 text-[10px] leading-[1.7] text-[#ddd]">Trade or redeem through the reserve process with transparent compliance and custody standards.</p>
          </div>
          <div className="home-box-line relative rounded-md border border-[var(--gem-border)] bg-black p-5 text-center">
            <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--gem-accent)]">Get Started</div>
            <button onClick={onOpenWaitlist} className="mt-4 inline-block rounded-[4px] border border-[var(--gem-accent)] bg-[var(--gem-accent)] px-8 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-black">Join Waitlist</button>
          </div>
        </div>
      </div>
    </main>
  );
};
