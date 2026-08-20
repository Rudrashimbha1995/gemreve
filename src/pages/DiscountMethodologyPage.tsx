import React from 'react';

interface DiscountMethodologyPageProps {
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
}

const base = '/20-percent-discount-methodology';
const icon = (name: string) => `${base}/icons/scalable-svg/${name}.svg`;

const features = [
  ['discount-tag', 'REWARDING EARLY BELIEVERS', 'The 20% discount recognizes and rewards those who support our vision from the beginning.'],
  ['discount-diamond', 'FAIR & UNIFORM', 'The discount is applied equally to all eligible participants during the Early Participation phase.'],
  ['discount-calculator', 'TRANSPARENT METHODOLOGY', 'Our pricing model is clear, verifiable, and based on real asset valuation and market benchmarks.'],
  ['discount-shield', 'REAL ASSET BACKING', 'Every token is 100% backed by physical gemstones stored in secure, insured vaults.'],
  ['discount-lock', 'BUILT ON TRUST', 'We believe transparency builds confidence. You know what you pay, and what you own.']
];

const steps = [
  ['process-chart', 'ASSET VALUATION', 'We determine the fair market value of each gemstone based on quality, rarity, size, and global market data.'],
  ['process-pie', 'TOKENIZATION MODEL', 'The asset value is divided into fixed-supply tokens. The Standard Token Price is established for the public sale.'],
  ['process-ticket', 'EARLY PARTICIPATION DISCOUNT', 'A 20% discount is applied to the Standard Token Price for all eligible participants during the Early Participation phase.'],
  ['process-lock', 'SECURE PURCHASE', 'Participants purchase tokens at the discounted price through our secure platform using approved payment methods.'],
  ['process-shield', 'FULL ASSET BACKING', 'Each token purchased remains 100% backed by the underlying physical gemstone asset in our secure vaults.'],
  ['process-document', 'VALUE REALIZATION', 'As the platform grows and demand increases, the value of your token is supported by real assets and market forces.']
];

const principles = [
  ['principle-scales', 'FAIRNESS', 'The discount is the same for all eligible participants. No exceptions.'],
  ['principle-search', 'TRANSPARENCY', 'Our methodology is public and verifiable at any time.'],
  ['principle-diamond', 'INTEGRITY', 'Discounts apply only to token price, never to asset backing.'],
  ['principle-shield', 'VALUE', 'Early access. Better price. Stronger future potential.'],
  ['principle-group', 'COMMUNITY FIRST', 'Early supporters are the foundation of our ecosystem.']
];

export const DiscountMethodologyPage: React.FC<DiscountMethodologyPageProps> = ({ onNavigate, onOpenWaitlist }) => (
  <div className="discount-page bg-[#020b10] text-[#f4f2ee]">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="py-3 text-[9px] text-[#eee] sm:py-4"><span className="text-[#f0a000]">HOME</span><span className="mx-2 text-[#777]">›</span><span className="text-[#f0a000]">INVESTORS</span><span className="mx-2 text-[#777]">›</span>20% DISCOUNT METHODOLOGY</div>

      <section className="relative flex min-h-[330px] items-start overflow-hidden sm:min-h-[300px] lg:min-h-[325px]">
        <div className="relative z-10 w-full pt-3 sm:w-[47%]">
          <h1 className="font-serif text-[42px] font-normal leading-[.98] tracking-tight sm:text-[51px]">20% Discount<br /><span className="text-[#f0a000]">Methodology</span></h1>
          <p className="mt-3 text-[14px] text-[#74d4e6]">Real Value. Transparent Calculation. Built on Integrity.</p>
          <p className="mt-3 max-w-[350px] text-[12px] leading-[1.62] text-[#eee] sm:text-[13px]">At GemReserve.io, our 20% Early Participation Discount is designed to reward the first supporters of our platform. This discount is applied transparently and uniformly during the pre-sale phase, ensuring fair access to tokenized gemstone assets at a preferential price.</p>
        </div>
        <picture className="absolute inset-0 z-0 block bg-[#020b10]">
          <source media="(max-width: 640px)" srcSet="/20-percent-discount-methodology/hero/mobile-2160x3840.png" />
          <source media="(max-width: 1024px)" srcSet="/20-percent-discount-methodology/hero/tablet-landscape-2732x2048.png" />
          <img src="/20-percent-discount-methodology/hero/desktop-3840x2160.png" alt="Aquamarine gemstone reserve" className="mx-auto h-[97%] w-[98%] object-cover object-[center_28%]" />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020b10]/85 via-[#020b10]/25 to-[#020b10]/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020b10]/10 via-transparent to-[#020b10]/75" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#020b10]/45 to-[#020b10]" />
      </section>

      <section className="grid grid-cols-2 overflow-hidden rounded-md border border-[#8b560b] bg-[#021117]/80 sm:grid-cols-5">
        {features.map(([image, title, text]) => <article key={title} className="home-box-line relative border-[#945b0c] px-3 py-5 text-center"><img src={icon(image)} alt="" className="mx-auto mb-2 h-10 w-10" /><h2 className="text-[10px] font-medium text-[#f0a000]">{title}</h2><p className="mx-auto mt-2 max-w-[155px] text-[9px] leading-[1.55] text-[#ddd]">{text}</p></article>)}
      </section>

      <SectionTitle tone="blue">HOW THE 20% DISCOUNT IS CALCULATED</SectionTitle>
      <p className="mx-auto mb-3 max-w-[690px] text-center text-[11px] leading-[1.45] text-[#e7e7e4]">Our discount is applied to the Token Price, not to the underlying asset value. This ensures the integrity of the asset backing remains 100% intact while providing early supporters with a meaningful advantage.</p>
      <section className="grid overflow-visible rounded-md border border-[#28768a] bg-[#020d12]/60 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map(([image, title, text], index) => <article key={title} className="home-box-line discount-calculation-line relative min-h-[180px] border-b border-[#28768a] p-4 text-center lg:border-b-0"><span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#55bfd2] bg-[#19586a] text-sm">{index + 1}</span><img src={icon(image)} alt="" className="discount-blue-icon mx-auto my-2 h-10 w-10" /><h3 className="text-[10px] font-medium text-[#74d4e6]">{title}</h3><p className="mt-2 text-[9px] leading-[1.55] text-[#ddd]">{text}</p>{index < steps.length - 1 && <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-2xl text-[#74d4e6] lg:block">→</span>}</article>)}
      </section>

      <h2 className="my-4 text-center font-serif text-[17px] font-normal text-[#f0a000]">EXAMPLE: HOW THE 20% DISCOUNT WORKS</h2>
      <section className="relative grid overflow-hidden rounded-md border border-[#69767a] bg-[#031016]/80 sm:grid-cols-2">
        <PriceColumn title="STANDARD PUBLIC SALE PRICE" value="$10.00" total="$10,000.00" />
        <PriceColumn title="EARLY PARTICIPATION PRICE (20% DISCOUNT)" value="$8.00" total="$8,000.00" discounted />
        <div className="absolute left-1/2 top-3 z-20 hidden h-[106px] w-[106px] -translate-x-1/2 flex-col items-center justify-center rounded-full border border-[#60757c] bg-[#06141b] font-serif text-[#f0a000] sm:flex"><b className="text-[34px] font-normal leading-none">20%</b><small className="font-sans text-[9px]">DISCOUNT</small></div>
        <div className="col-span-full border-t border-[#76500c]/40 py-3 text-center text-[10px] text-[#dfe4e3]"><span className="mr-2 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#e5b54e] text-[#e5b54e]">✓</span>You pay $8.00 per token instead of $10.00, saving 20% while still receiving tokens 100% backed by the same real asset.</div>
      </section>

      <SectionTitle>OUR PRICING PRINCIPLES</SectionTitle>
      <section className="grid overflow-hidden rounded-md border border-[#8b560b] bg-[#021117]/80 sm:grid-cols-5">{principles.map(([image, title, text]) => <article key={title} className="home-box-line relative border-[#945b0c] px-3 py-4 text-center"><img src={icon(image)} alt="" className="mx-auto mb-2 h-9 w-9" /><h2 className="text-[10px] font-medium text-[#f0a000]">{title}</h2><p className="mt-2 text-[9px] leading-[1.55] text-[#ddd]">{text}</p></article>)}</section>

      <section className="my-3 grid overflow-hidden rounded-md border border-[#87530a] bg-gradient-to-r from-[#04141a] to-[#020f14] sm:grid-cols-[30%_1fr_28%] sm:items-center"><div className="hidden h-[90px] bg-[#0b1215] sm:block" /><div className="p-4 text-center sm:text-left"><h2 className="font-serif text-[21px] font-normal text-[#e5b54e]">Be Early. Be Rewarded.</h2><p className="mt-1 text-[10px] leading-[1.45] text-[#ddd]">Our 20% Early Participation Discount is our way of thanking the pioneers who believe in our mission. Join the waitlist to get early access and secure your tokens at the best price.</p></div><div className="p-4 text-center"><button onClick={onOpenWaitlist} className="enterprise-btn-sm w-full !py-3 !text-sm">JOIN THE WAITLIST <span className="arrow">→</span></button><small className="mt-2 block text-xs">Limited Time. Limited Spots.</small></div></section>

      <div className="border-t border-[#73490c] py-4 text-center text-[9px] text-[#cfcfcf] sm:flex sm:justify-between"><span>© 2024 GemReserve.io. All rights reserved.</span><span className="font-serif text-[#f0a000]">Built on Trust. Backed by Gems.</span><span className="font-serif tracking-[2px] text-[#f0a000]">OWN. TRADE. REDEEM.</span></div>
    </div>
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode; tone?: 'gold' | 'blue' }> = ({ children, tone = 'gold' }) => <h2 className={`discount-section-title my-4 flex items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide ${tone === 'blue' ? 'discount-section-title-blue text-[#74d4e6]' : 'text-[#efa00b]'}`}><span className="discount-heading-line" aria-hidden="true" /><span className="relative z-10 bg-[#020b10] px-1">{children}</span><span className="discount-heading-line discount-heading-line-right" aria-hidden="true" /></h2>;

const PriceColumn: React.FC<{ title: string; value: string; total: string; discounted?: boolean }> = ({ title, value, total, discounted }) => <div className="home-box-line discount-price-column relative border-b border-[#76500c] last:border-b-0 sm:border-b-0"><div className={`flex h-9 items-center justify-center text-[11px] ${discounted ? 'bg-gradient-to-r from-[#9c6512] to-[#b7790d]' : 'bg-gradient-to-r from-[#19586a] to-[#28768a]'}`}>{title}</div><div className="space-y-0 px-4 pb-2 pt-[50px] text-[10px] text-[#ddd] sm:px-14"><div className="flex justify-between border-b border-[#76500c]/25 py-1.5"><span>Asset: Aquamarine (Premium Grade)</span></div><div className="flex justify-between border-b border-[#76500c]/25 py-1.5"><span>Total Asset Value</span><span>$500,000</span></div><div className="flex justify-between border-b border-[#76500c]/25 py-1.5"><span>Total Tokens Available</span><span>50,000</span></div><div className="flex justify-between border-b border-[#76500c]/25 py-1.5"><span>{discounted ? 'Discounted' : 'Standard'} Token Price</span><span>{value}</span></div><div className={`flex justify-between py-1.5 text-[11px] ${discounted ? 'text-[#e5b54e]' : 'text-[#e5b54e]'}`}><span>Investment Amount (1,000 Tokens)</span><span>{total}</span></div></div></div>;
