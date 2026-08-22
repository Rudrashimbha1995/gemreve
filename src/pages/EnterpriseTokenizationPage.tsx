import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

const root = '/enterprise-tokenization-services';
const icon = (name: string) => `${root}/icons/scalable-svg/${name}.svg`;

const valueProps = [
  ['token-cubes', 'END-TO-END SOLUTIONS', 'From asset onboarding to token issuance and secondary market enablement.'],
  ['token-shield', 'INSTITUTIONAL GRADE', 'Built with compliance, security, and transparency at every layer.'],
  ['token-globe', 'GLOBAL REACH', 'Access a worldwide investor network and expand your asset market potential.'],
  ['token-droplet', 'ENHANCED LIQUIDITY', 'Unlock liquidity and enable fractional ownership for greater market efficiency.'],
  ['token-chart', 'DATA & INSIGHTS', 'Real-time analytics and reporting for informed decision-making.'],
  ['token-handshake', 'DEDICATED PARTNERSHIP', 'White-glove support and custom solutions tailored to your needs.'],
];

const services = [
  ['phase-search', 'ASSET EVALUATION & ONBOARDING', 'We assess, verify, and onboard your real assets with industry-leading due diligence and compliance.'],
  ['phase-document', 'STRUCTURING & COMPLIANCE', 'We structure token models that align with your business objectives and regulatory requirements.'],
  ['phase-code', 'TOKEN CREATION & SMART CONTRACTS', 'We develop secure, audited smart contracts and mint tokens on leading blockchain networks.'],
  ['phase-lock', 'CUSTODY & ASSET SECURITY', 'Your assets are protected in insured, institution-grade vaults with 24/7 monitoring.'],
  ['phase-rocket', 'PRIMARY TOKEN ISSUANCE', 'We manage your token launch with seamless issuance and investor onboarding.'],
  ['phase-arrows', 'SECONDARY MARKET ENABLEMENT', 'We provide liquidity solutions and marketplace integration to support trading, settlement, and transfers.'],
  ['phase-pie', 'ONGOING ADMIN & REPORTING', 'We deliver continuous reporting, distributions, and lifecycle management.'],
];

const process = [
  ['1', 'DISCOVER', 'Understand your asset, goals, and requirements.', 'process-search'],
  ['2', 'STRUCTURE', 'Design the optimal tokenization model.', 'process-document-shield'],
  ['3', 'SECURE & PREPARE', 'Store assets in secure custody and prepare smart contracts.', 'process-shield'],
  ['4', 'TOKENIZE', 'Issue tokens and onboard investors.', 'process-cubes'],
  ['5', 'DISTRIBUTE', 'Enable trading, liquidity, and global market access.', 'process-globe'],
  ['6', 'MANAGE & GROW', 'Provide ongoing support, reporting, and asset performance insights.', 'process-chart'],
];

const assetGallery = [
  ['gallery-precious-gemstones-2048x2048.png', 'PRECIOUS GEMSTONES'],
  ['gallery-minerals-raw-materials-2048x2048.png', 'MINERALS & RAW MATERIALS'],
  ['gallery-precious-metals-2048x2048.png', 'PRECIOUS METALS'],
  ['gallery-luxury-watch-2048x2048.png', 'LUXURY GOODS'],
  ['gallery-fine-art-2048x2048.png', 'FINE ART & COLLECTIBLES'],
  ['gallery-real-estate-2048x2048.png', 'REAL ESTATE & PROPERTIES'],
  ['gallery-infrastructure-energy-2048x2048.png', 'INFRASTRUCTURE & ENERGY'],
];

const trustItems = [
  ['cta-lock', 'SECURE', 'Your assets are protected with top-tier security and encryption.'],
  ['cta-document', 'COMPLIANT', 'We adhere to global regulations and best practices.'],
  ['cta-globe', 'TRANSPARENT', 'On-chain transparency and real-time reporting.'],
  ['cta-group', 'GLOBAL ACCESS', 'Reach investors anywhere in the world, 24/7.'],
  ['cta-diamond', 'REAL VALUE', 'Built for long-term value creation and sustainable growth.'],
];

export const EnterpriseTokenizationPage: React.FC<{ onNavigate: (route: string) => void; onOpenWaitlist: () => void }> = ({ onNavigate, onOpenWaitlist }) => (
  <div className="enterprise-page min-h-screen bg-black pb-20 text-gray-200">
    <main className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#d4af37]">Home &gt; Enterprise Tokenization Services</p>
          <h1 className="font-serif text-4xl leading-tight tracking-wide text-[#d4af37] sm:text-5xl">ENTERPRISE<br />TOKENIZATION SERVICES</h1>
          <h2 className="text-lg font-light text-[#38bdf8]">Transform Real Assets Into Digital Value.</h2>
          <p className="max-w-xl text-sm leading-relaxed text-gray-400">GemReserve.io provides end-to-end tokenization solutions for enterprises, institutions, and asset owners. We combine deep domain expertise, robust compliance, and cutting-edge blockchain technology to create secure, transparent, and liquid markets for real-world assets.</p>
          <div className="flex items-center justify-between border border-[#524219] bg-black p-4"><div><p className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Real Assets. Real Value. Real Trust.</p><p className="mt-1 text-xs text-gray-400">Tokenize with confidence. Scale with integrity.</p></div><img src={icon('cta-diamond')} alt="" className="h-8 w-8" /></div>
        </div>
        <div className="flex min-h-[360px] w-full items-center justify-center overflow-hidden sm:min-h-[440px]"><picture className="block h-full w-full"><source media="(max-width: 600px)" srcSet={`${root}/hero/mobile-2160x3840.png`} /><source media="(max-width: 1024px) and (orientation: portrait)" srcSet={`${root}/hero/tablet-portrait-2048x2732.png`} /><source media="(max-width: 1366px)" srcSet={`${root}/hero/tablet-landscape-2732x2048.png`} /><img src={`${root}/hero/desktop-3840x2160.png`} alt="Enterprise tokenization infrastructure" className="h-full w-full object-cover object-center sm:object-contain lg:object-cover lg:object-right" /></picture></div>
      </section>

      <section className="grid grid-cols-2 border-y border-gray-900 py-8 text-center md:grid-cols-3 lg:grid-cols-6">{valueProps.map(([image, title, text]) => <div key={title} className="home-box-line relative space-y-2 p-3"><img src={icon(image)} alt="" className="mx-auto h-9 w-9" /><h3 className="text-xs font-bold uppercase text-[#d4af37]">{title}</h3><p className="text-[10px] text-gray-400">{text}</p></div>)}</section>

      <section className="grid items-stretch gap-10 md:grid-cols-2"><div className="enterprise-surface space-y-6"><SectionTitle>OUR TOKENIZATION SERVICES</SectionTitle>{services.map(([image, title, text]) => <div key={title} className="flex items-start gap-4 border-b border-[#5a3e1c]/70 pb-4 last:border-0"><img src={icon(image)} alt="" className="h-7 w-7 shrink-0" /><div><h3 className="text-xs font-bold uppercase text-[#38bdf8]">{title}</h3><p className="mt-1 text-xs leading-relaxed text-gray-400">{text}</p></div></div>)}</div><div className="enterprise-surface flex min-h-full flex-col space-y-6"><SectionTitle>WHY PARTNER WITH GEMRESERVE.IO?</SectionTitle><ul className="flex-1 space-y-5 text-sm leading-relaxed text-gray-300"><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Proven expertise in real asset tokenization and blockchain technology</span></li><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Regulatory-first approach with global compliance standards (KYC/AML), data protection, and more</span></li><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Secure infrastructure with enterprise-grade technology and risk management</span></li><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Access to a curated network of investors, institutions, and markets</span></li><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Customizable solutions that scale with your business</span></li><li className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" /><span>Long-term partnership focused on sustainable growth and value creation</span></li></ul><div className="grid grid-cols-1 items-center gap-4 border-t border-[#5a3e1c] pt-5 sm:grid-cols-[1fr_170px]"><div><h3 className="text-xs font-bold uppercase text-[#38bdf8]">We Tokenize Value.<br />You Unlock Potential.</h3><p className="mt-1 text-xs leading-relaxed text-gray-400">From precious gemstones to other high-value assets, we turn what you own into opportunities the world can access.</p></div><img src={`${root}/imagery/tokenization-cube-platform-2048x2048.png`} alt="Tokenized real value platform" className="h-36 w-full object-contain" /></div></div></section>

      <section className="space-y-8 text-center"><SectionTitle>OUR TOKENIZATION PROCESS</SectionTitle><div className="relative"><img src={`${root}/ui-shapes/enterprise-tokenization-process.svg`} alt="Six-step tokenization process" className="pointer-events-none absolute left-0 right-0 top-5 z-0 hidden h-16 w-full object-fill opacity-70 lg:block" /><div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">{process.map(([number, title, text, image]) => <div key={number} className="home-box-line relative z-10 space-y-2 bg-black p-4"><span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37] bg-black text-xs text-[#d4af37]">{number}</span><img src={icon(image)} alt="" className="mx-auto h-8 w-8" /><h3 className="text-xs font-bold uppercase text-[#d4af37]">{title}</h3><p className="text-[10px] text-gray-400">{text}</p></div>)}</div></div></section>

      <section><SectionTitle>WE TOKENIZE A WIDE RANGE OF REAL ASSETS</SectionTitle><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">{assetGallery.map(([image, title]) => <article key={title} className="home-box-line relative overflow-hidden border border-[#5a3e1c] bg-black p-2 text-center"><img src={`${root}/imagery/${image}`} alt={title} className="aspect-square w-full object-cover" /><h3 className="mt-2 min-h-8 text-[10px] font-serif text-white">{title}</h3></article>)}</div><p className="mt-4 text-center text-sm text-[#38bdf8]">YOUR ASSETS. OUR TECHNOLOGY. LIMITLESS POSSIBILITIES.</p></section>

      <section className="enterprise-surface grid gap-8 lg:grid-cols-[1.15fr_2fr] lg:items-center"><div><SectionTitle>READY TO TOKENIZE YOUR ASSETS?</SectionTitle><p className="text-xs text-gray-400">Let&apos;s build the future of real asset ownership together.</p><button onClick={onOpenWaitlist} className="enterprise-btn-sm mt-5 !min-w-0">JOIN THE EARLY PARTICIPATION WAITLIST <ArrowRight className="h-4 w-4" /></button></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-5">{trustItems.map(([image, title, text]) => <div key={title} className="home-box-line relative text-center"><img src={icon(image)} alt="" className="mx-auto h-9 w-9" /><h3 className="mt-2 text-[10px] font-bold uppercase text-[#d4af37]">{title}</h3><p className="mt-2 text-[10px] leading-relaxed text-gray-400">{text}</p></div>)}</div></section>
    </main>
  </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => <h2 className="my-4 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[#efa00b]"><span className="home-heading-line home-heading-line-left" aria-hidden="true" /><span className="shrink-0 bg-black px-1">{children}</span><span className="home-heading-line home-heading-line-right" aria-hidden="true" /></h2>;