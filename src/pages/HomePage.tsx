import React from 'react';
import { Play } from 'lucide-react';

interface HomePageProps {
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenCalculator: () => void;
  onOpenVerifier: () => void;
}

const icons = '/homepage/icons/scalable-svg';
const imagery = '/homepage/imagery';
const shapes = '/homepage/ui-shapes';

const pillars = [
  ['feature-backed-diamond.svg', '100%', 'Physically Backed', 'by Real Gemstones'],
  ['feature-verification-shield.svg', 'Independent', 'Gemological', 'Verification'],
  ['feature-custody-padlock.svg', 'Institutional', 'Grade Custody', '& Security'],
  ['feature-global-globe.svg', 'Global', 'Accessible', 'Worldwide'],
  ['feature-transparency-chart.svg', 'Transparent', 'On-Chain Proof', '& Reporting'],
  ['feature-redeem-cycle.svg', 'Redeemable', 'Physical Redemption', 'Available']
];

const process = [
  ['gem-ruby-2048x2048.png', '1. SOURCE', 'We source exceptional gemstones from trusted origins.'],
  ['microscope-sapphire-2048x2048.png', '2. VERIFY', 'Independent gemological labs verify identity, quality & authenticity.'],
  ['certificate-ruby-2048x2048.png', '3. APPRAISE', 'Experts appraise each gemstone to determine market value.'],
  ['institutional-vault-2048x2048.png', '4. CUSTODY', 'Gems are securely stored in insured, institutional vaults.'],
  ['token-coin-2048x2048.png', '5. TOKENIZE', 'Each gemstone is tokenized on the blockchain.'],
  ['smartphone-passport-2048x2048.png', '6. OWN', 'You own a digital token representing real gem ownership.'],
  ['rising-market-bars-2048x2048.png', '7. TRADE', 'Trade your tokens securely on our compliant platform.'],
  ['jewelry-box-ruby-2048x2048.png', '8. REDEEM', 'Redeem your gemstone in physical form anytime.']
];

const gems = [
  ['gem-ruby-2048x2048.png', 'Burmese Ruby', 'The King of Gems'],
  ['gem-emerald-2048x2048.png', 'Colombian Emerald', 'Vivid. Rare. Legendary.'],
  ['gem-sapphire-2048x2048.png', 'Sri Lankan Sapphire', 'Timeless. Elegant. Rare.'],
  ['gem-padparadscha-sapphire-2048x2048.png', 'Padparadscha Sapphire', 'The Sunrise Gem'],
  ['gem-diamond-2048x2048.png', 'White Diamond', 'Pure. Brilliant. Eternal.'],
  ['gem-fancy-yellow-diamond-2048x2048.png', 'Fancy Yellow Diamond', 'Rare. Natural. Precious.']
];

const metrics = [
  ['feature-backed-diamond.svg', '100%', 'Real Gemstones'],
  ['metric-verified-check-cycle.svg', '500+', 'Verified Gems'],
  ['metric-gem-types-cluster.svg', '20+', 'Gemstone Types'],
  ['metric-secure-vault-hex.svg', '5', 'Secure Vaults'],
  ['feature-global-globe.svg', '50+', 'Countries Served'],
  ['metric-reporting-24-7.svg', '24/7', 'Transparent Reporting']
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenWaitlist }) => (
  <main className="home-reference bg-black text-[#f4f2ee]">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <section className="home-hero relative -mx-4 mb-4 min-h-[430px] overflow-hidden bg-black sm:-mx-6 sm:min-h-[440px] lg:-mx-8 lg:min-h-[500px]">
      <div className="home-hero-image pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[78%] lg:w-[68%] xl:w-[62%]">
        <picture>
          <source media="(min-width: 1280px)" srcSet="/homepage/hero/gemreserve-hero-desktop-3840x2160.png" />
          <source media="(min-width: 768px)" srcSet="/homepage/hero/gemreserve-hero-tablet-2732x2048.png" />
          <source media="(max-width: 767px)" srcSet="/homepage/hero/gemreserve-hero-portrait-2160x3840.png" />
          <img src="/homepage/hero/gemreserve-hero-desktop-3840x2160.png" alt="GemReserve gemstone collection" className="h-full w-full object-cover object-center opacity-95" />
        </picture>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[62%] bg-gradient-to-r from-black via-black/90 to-transparent sm:w-[56%] lg:w-[52%]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[22%] bg-gradient-to-l from-black via-black/75 to-transparent sm:w-[18%] lg:w-[24%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/80" />
      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-7xl items-start px-4 pt-8 sm:min-h-[440px] sm:px-6 sm:pt-9 lg:min-h-[500px] lg:px-8">
        <div className="home-hero-copy max-w-[390px] sm:max-w-[420px] lg:max-w-[440px]">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] text-[#f0a000]">THE FUTURE OF GEMSTONE OWNERSHIP</p>
          <h1 className="font-serif text-[38px] font-normal leading-[.98] tracking-tight sm:text-[48px] lg:text-[51px]">Real Gems.<br />Real Value.<br /><span className="text-[#f0a000]">Real Trust.</span></h1>
          <p className="mt-3 text-[13px] text-[#74d4e6] sm:text-[14px]">Real Assets. Digital Ownership. Built on Trust.</p>
          <p className="mt-3 max-w-[350px] text-[12px] leading-[1.62] text-[#eee] sm:max-w-[360px] sm:text-[13px]">GemReserve.io tokenizes the world&apos;s most exquisite gemstones, backed by independent verification, secure custody, and transparency you can prove.</p>
          <p className="mt-3 max-w-[370px] text-[9px] leading-[1.5] text-[#a9abad]">Pre-launch information only. No token, asset, investment product or redemption service is offered through this website. Not offered for sale.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => onNavigate('/assets/programs')} className="enterprise-btn-sm !min-w-0 !px-4 !py-2 !text-[11px]">ALL GEMSTONE PROGRAMS <span className="arrow">→</span></button>
            <button onClick={() => onNavigate('/platform/how-it-works')} className="inline-flex items-center justify-center gap-2 rounded-md border border-[#d8bc77] bg-transparent px-4 py-2 text-[11px] font-bold text-[#d8bc77] transition-colors hover:bg-[#d8bc77]/10"><Play className="h-3 w-3 fill-current" aria-hidden="true" />HOW IT WORKS</button>
          </div>
        </div>
      </div>
    </section>

    <section className="relative z-10 grid grid-cols-2 overflow-hidden rounded-md border border-[#c37d0d] bg-black md:grid-cols-3 lg:grid-cols-6">
      {pillars.map(([icon, title, line1, line2]) => <div key={title} className="home-box-line relative min-h-[138px] border-[#c37d0d] px-3 py-5 text-center lg:border-r-0"><img src={`${icons}/${icon}`} alt="" className="mx-auto mb-2 h-10 w-10" /><h2 className="text-[10px] font-medium text-[#f0a000]">{title}</h2><p className="mx-auto mt-2 max-w-[155px] text-[9px] leading-[1.55] text-[#ddd]">{line1}<br />{line2}</p></div>)}
    </section>

    <section className="py-1">
      <SectionTitle>HOW GEMRESERVE WORKS</SectionTitle>
      <div className="relative grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-8">
        {process.map(([image, title, text], index) => <div key={title} className="home-box-line relative min-h-[180px] rounded-md border border-[#c37d0d] bg-[#030404] p-4 text-center"><img src={`${imagery}/${image}`} alt="" className="mx-auto my-2 h-10 w-10 object-contain" /><h3 className="text-[10px] font-medium text-[#f0a000]">{title}</h3><p className="mt-2 text-[9px] leading-[1.55] text-[#ddd]">{text}</p>{index < process.length - 1 && <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-2xl text-[#f0a000] lg:block">→</span>}</div>)}
      </div>
    </section>

    <section className="pb-1">
      <SectionTitle>EXQUISITE GEMSTONES. ENDURING VALUE.</SectionTitle>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">{gems.map(([image, name, tagline]) => <article key={name} className="home-box-line relative rounded-md border border-[#c37d0d] bg-[#030404] p-2 text-center"><img src={`${imagery}/${image}`} alt={name} className="mx-auto h-28 w-full object-contain sm:h-32" /><h3 className="text-[11px] text-[#eee]">{name}</h3><p className="text-[9px] text-[#bbb]">{tagline}</p><button onClick={() => onNavigate('/assets/programs')} className="mt-2 w-full rounded border border-[#c37d0d] py-1 text-[9px] text-[#e9ad27]">VIEW DETAILS</button></article>)}</div>
      <div className="mt-3 text-center"><button onClick={() => onNavigate('/assets/programs')} className="home-view-all">View All Gemstone Programs</button></div>
    </section>

    <section className="home-lower-band">
      <div className="home-stats">{metrics.map(([icon, value, label]) => <div key={label} className="home-stat"><img src={`${icons}/${icon}`} alt="" /><div><strong>{value}</strong><span>{label}</span></div></div>)}</div>

      <div className="home-cta-row">
        <div className="home-case"><img src={`${imagery}/jewelry-box-ruby-2048x2048.png`} alt="Ruby in a presentation box" /></div>
        <div className="home-cta-copy"><p>JOIN THE FUTURE</p><h2>Be Part of the Next<br />Gemstone Revolution</h2><span>Early access to exclusive gemstone offerings,<br className="hidden sm:block" /> insights and platform updates.</span></div>
        <div className="home-cta-form"><input aria-label="Email address" placeholder="Enter your email address" /><button onClick={onOpenWaitlist}>Join Waitlist</button></div>
        <div className="home-cta-gems" aria-hidden="true"><img src={`${imagery}/gem-cluster-banner-3840x2160.png`} alt="" /></div>
      </div>
    </section>
    </div>
  </main>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => <h2 className="my-4 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[#efa00b]"><span className="home-heading-line home-heading-line-left" aria-hidden="true" /><span className="shrink-0 bg-black px-1">{children}</span><span className="home-heading-line home-heading-line-right" aria-hidden="true" /></h2>;
