import React from 'react';

interface ReferencePageProps {
  page: ReferencePageConfig;
  onNavigate: (route: string) => void;
  onOpenWaitlist: () => void;
  onOpenVerifier: () => void;
}

export interface ReferencePageConfig {
  eyebrow: string;
  breadcrumb: string;
  title: string;
  accent: string;
  description: string;
  root: string;
  image: string;
  primary: string;
  secondary: string;
  cards: Array<{ title: string; text: string }>;
  stats: Array<[string, string]>;
  theme?: 'gold' | 'teal' | 'cyan';
}

export const referencePages: Record<string, ReferencePageConfig> = {
  '/participation/discount-methodology': {
    eyebrow: 'VALUATION & PARTICIPATION', breadcrumb: '20% DISCOUNT METHODOLOGY', title: 'Institutional Valuation', accent: 'with a 20% Early Discount', description: 'A transparent methodology connecting independent gemstone appraisal, physical reserves, and an early participation allocation.', root: '20-percent-discount-methodology', image: 'imagery/discount-comparison.png', primary: 'Join Early Participation', secondary: 'View the Methodology', stats: [['20%', 'Early discount'], ['1:1', 'Physical backing'], ['3', 'Independent labs']], cards: [{ title: 'Independent Appraisal', text: 'Certified gemological valuations establish the reference price for every reserve asset.' }, { title: 'Transparent Allocation', text: 'The discount is applied consistently across eligible early participation allocations.' }, { title: 'Asset-Level Evidence', text: 'Every price connects to a named gemstone, certificate, custody record, and registry entry.' }]
  },
  '/company/anti-fraud': {
    eyebrow: 'SECURITY & TRUST', breadcrumb: 'ANTI-FRAUD NOTICE', title: 'Verify Every Official', accent: 'GemReserve Communication', description: 'Protect your information and assets by using only official GemReserve channels, domains, and verified representatives.', root: 'anti-fraud-notice', image: 'imagery/official-channel-security-shield-2048x2048.png', primary: 'Contact GemReserve', secondary: 'Read Security Notice', stats: [['1', 'Official domain'], ['0', 'Token sales today'], ['24/7', 'Verification mindset']], cards: [{ title: 'Official Channels', text: 'GemReserve communication will only originate from verified company channels and approved domains.' }, { title: 'No Unsolicited Offers', text: 'We never request wallet transfers, private keys, passwords, or payments through direct messages.' }, { title: 'Report Suspicious Activity', text: 'Forward questionable messages to the official contact desk so they can be reviewed.' }]
  },
  '/assets/aquamarine': {
    eyebrow: 'MASTER GEMSTONE PROFILE', breadcrumb: 'AQUAMARINE', title: 'Natural Aquamarine', accent: 'The Ocean in a Gem', description: 'Explore the color, provenance, certification, and reserve identity of this exceptional natural aquamarine.', root: 'aquamarine', image: 'imagery/details-aquamarine-square.png', primary: 'Request Allocation', secondary: 'Inspect Asset Registry', stats: [['Natural', 'Treatment status'], ['SSEF', 'Certification'], ['1:1', 'Reserve backing']], cards: [{ title: 'Identity & Origin', text: 'Each specimen is assigned a permanent digital identity with documented origin and dimensions.' }, { title: 'Gemological Record', text: 'Laboratory evidence, visual inspection, and quality attributes are linked to the asset passport.' }, { title: 'Secure Custody', text: 'The physical gemstone remains in institutional custody while its ownership record is maintained digitally.' }]
  },
  '/business/future': {
    eyebrow: 'RWA ROADMAP & EXPANSION', breadcrumb: 'THE FUTURE OF GEMSTONE ASSET INFRASTRUCTURE', title: 'Building the Bridge Between', accent: 'Real Gems and Digital Assets', description: 'GemReserve is building infrastructure for a more transparent, programmable, and globally accessible gemstone market.', root: 'building-the-bridge-between-real-gems-and-digital-assets', image: 'imagery/bridge-gemstone-3840x2160.png', primary: 'Join the Partner Ecosystem', secondary: 'Explore the Platform', stats: [['12', 'Infrastructure layers'], ['3', 'Expansion markets'], ['1', 'Connected reserve ledger']], cards: [{ title: 'Physical First', text: 'The system begins with tangible gemstones, independent verification, and institutional custody.' }, { title: 'Programmable Ownership', text: 'Digital assets bring identity, compliance, reporting, and transfer logic to the reserve.' }, { title: 'A Global Standard', text: 'The long-term vision is interoperable infrastructure for originators, buyers, and institutions.' }]
  },
  '/company/contact': {
    eyebrow: 'GEMRESERVE.IO', breadcrumb: 'CONTACT GEMRESERVE.IO', title: 'Start a Conversation', accent: 'with GemReserve', description: 'Connect with the team about gemstone reserves, enterprise infrastructure, partnerships, or the early participation program.', root: 'contact-gemreserve-io', image: 'imagery/swiss-matterhorn-3840x2160.png', primary: 'Send an Inquiry', secondary: 'Explore the Company', stats: [['3', 'Inquiry desks'], ['1', 'Official contact'], ['48h', 'Target response window']], cards: [{ title: 'General Inquiries', text: 'Questions about GemReserve, the platform, and the reserve model.' }, { title: 'Enterprise Desk', text: 'Partnerships, tokenization services, licensing, and institutional integrations.' }, { title: 'Participant Support', text: 'Early participation, eligibility, documentation, and allocation questions.' }]
  },
  '/company/status': {
    eyebrow: 'CORPORATE ROADMAP', breadcrumb: 'CORPORATE DEVELOPMENT', title: 'Measured Progress', accent: 'Toward Reserve Infrastructure', description: 'Track the work completed, underway, and planned as GemReserve develops its physical and digital asset infrastructure.', root: 'corporate-development', image: 'imagery/corporate-development-3840x2160.png', primary: 'View Platform Status', secondary: 'Join the Waitlist', stats: [['03', 'Workstreams'], ['12', 'Infrastructure layers'], ['2026', 'Current roadmap']], cards: [{ title: 'Completed', text: 'Core reserve data, gemstone profiles, custody design, and platform foundations are documented.' }, { title: 'In Progress', text: 'Verification workflows, participant onboarding, and institutional integrations continue to mature.' }, { title: 'Planned', text: 'Future releases expand access, reporting, redemption workflows, and enterprise deployment.' }]
  },
  '/platform/custody': {
    eyebrow: 'LITHUANIAN HIGH-SECURITY CUSTODY', breadcrumb: 'CUSTODY & VAULT STRUCTURE', title: 'Physical Reserves in', accent: 'Institutional Custody', description: 'A segregated custody architecture designed to preserve physical control, insurance, and transparent reserve reconciliation.', root: 'custody-and-vault-structure', image: 'imagery/emerald-record-3840x2160.png', primary: 'Review Custody Model', secondary: 'Verify Reserves', stats: [['2', 'Custodian controls'], ['100%', 'Replacement insurance'], ['1:1', 'Reserve reconciliation']], cards: [{ title: 'Segregated Storage', text: 'Assets are held in identified, climate-controlled safe-deposit environments rather than pooled invisibly.' }, { title: 'Dual Control', text: 'Custody operations use multiple approval and verification layers for movement and release.' }, { title: 'Proof of Reserves', text: 'Physical records and digital registry states are reconciled through auditable reporting.' }]
  },
  '/resources/documents': {
    eyebrow: 'KNOWLEDGE & EVIDENCE', breadcrumb: 'DOCUMENTS', title: 'Research, Reports,', accent: 'and Reference Documents', description: 'A central library for the technical, legal, operational, and gemological material behind GemReserve.', root: 'documents', image: 'imagery/document-library-3840x2160.png', primary: 'Browse Documents', secondary: 'Read the Whitepaper', stats: [['06', 'Document groups'], ['24/7', 'Public access'], ['1', 'Reference library']], cards: [{ title: 'Technical', text: 'Infrastructure, tokenization, proof of reserves, and digital asset passport documentation.' }, { title: 'Gemological', text: 'Certification, provenance, valuation, and gemstone-specific reference material.' }, { title: 'Legal & Risk', text: 'Disclosures, eligibility, governance, and participation information.' }]
  }
};

export const ReferencePage: React.FC<ReferencePageProps> = ({ page, onNavigate, onOpenWaitlist, onOpenVerifier }) => {
  const assetRoot = `/${page.root}`;
  const theme = page.root === 'anti-fraud-notice' ? 'teal' : page.root === 'aquamarine' ? 'cyan' : 'gold';
  const featureLabels = ['PHYSICAL BACKING', 'INDEPENDENTLY VERIFIED', 'SECURE CUSTODY', 'DIGITAL PASSPORT', 'GLOBAL ACCESS', 'PROOF OF RESERVES'];
  const processLabels = ['SOURCE & IDENTIFY', 'LAB VERIFICATION', 'DIGITAL CAPTURE', 'REGISTRY RECORD', 'SECURE CUSTODY', 'PUBLIC ACCESS'];
  const processText = ['Every reserve begins with a named, physical gemstone and a documented origin.', 'Independent laboratories and specialists verify the asset identity and quality.', 'Images, certificates, dimensions, and market data are captured at unit level.', 'The asset record is versioned and connected to its digital ownership identity.', 'Physical gemstones remain insured and protected in institutional custody.', 'Participants can inspect the evidence, disclosures, and reserve status at any time.'];
  const detailRows = [['Asset identity', 'Named, documented, and independently reviewed'], ['Verification', 'Laboratory evidence and supporting records'], ['Custody status', 'Insured physical reserve in secure storage'], ['Digital record', 'Traceable identity and versioned reporting'], ['Participant path', 'Clear access, eligibility, and redemption steps']];
  return (
    <div className={`reference-page reference-${theme} bg-[#050708] pb-16 text-slate-100`}>
      <section className="relative min-h-[470px] overflow-hidden border-b border-[#76500c]">
        <img src={`${assetRoot}/hero/desktop-3840x2160.png`} alt={page.title} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050708] via-[#050708]/80 to-[#050708]/20" />
        <div className="relative mx-auto flex min-h-[470px] max-w-[1300px] items-center px-6 py-16 lg:px-10">
          <div className="max-w-[560px]">
            <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-[#e5ad27]">HOME <span className="mx-2 text-[#76500c]">/</span> {page.breadcrumb}</p>
            <p className="text-xs font-semibold tracking-[0.16em] text-slate-300">{page.eyebrow}</p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.02] text-white sm:text-6xl">{page.title}<br /><span className="text-[#e5ad27]">{page.accent}</span></h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-slate-200">{page.description}</p>
            <div className="mt-6 flex flex-wrap gap-3"><button onClick={onOpenWaitlist} className="enterprise-btn !min-w-0 px-5">{page.primary}</button><button onClick={onOpenVerifier} className="rounded-md border border-[#b17b16] px-5 py-3 text-sm font-semibold text-[#edb52f]">{page.secondary}</button></div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1260px] grid-cols-3 gap-2 border-x border-b border-[#76500c] bg-[#080d0e] px-2 py-5 md:grid-cols-3">{page.stats.map(([value, label]) => <div key={label} className="border-r border-[#76500c] text-center last:border-0"><strong className="font-serif text-2xl text-[#e9ad27]">{value}</strong><p className="text-xs text-slate-200">{label}</p></div>)}</section>
      <section className="mx-auto grid max-w-[1260px] grid-cols-2 border-x border-b border-[#76500c] bg-[#080d0e] md:grid-cols-3 lg:grid-cols-6">
        {featureLabels.map((label, index) => <div key={label} className="border-r border-[#76500c] px-3 py-5 text-center last:border-0"><div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e9ad27] text-lg text-[#e9ad27]">{index + 1}</div><h3 className="font-serif text-xs text-[#e9ad27]">{label}</h3><p className="mt-2 text-[11px] leading-4 text-slate-300">Transparent evidence for every reserve record.</p></div>)}
      </section>
      <section className="mx-auto max-w-[1260px] px-4 py-10 lg:px-8"><div className="section-title"><h2>THE GEMRESERVE PROCESS</h2></div><p className="mx-auto mb-6 max-w-2xl text-center text-sm leading-6 text-slate-300">A physical-first workflow connects each page, asset, and participant decision to evidence that can be reviewed.</p><div className="grid gap-2 md:grid-cols-3 lg:grid-cols-6">{processLabels.map((label, index) => <article key={label} className="relative border border-[#76500c] bg-[#090d0e] p-4 text-center"><span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#e9ad27] text-sm text-[#e9ad27]">{index + 1}</span><h3 className="mt-3 font-serif text-sm text-[#e9ad27]">{label}</h3><p className="mt-2 text-xs leading-5 text-slate-300">{processText[index]}</p>{index < processLabels.length - 1 && <span className="absolute -right-2 top-1/2 z-10 hidden text-xl text-[#e9ad27] lg:block">➜</span>}</article>)}</div></section>
      <section className="mx-auto grid max-w-[1260px] gap-5 px-4 pb-10 lg:grid-cols-[1.1fr_.9fr] lg:px-8"><div className="overflow-hidden rounded-lg border border-[#76500c] bg-[#090d0e]"><img src={`${assetRoot}/hero/desktop-3840x2160.png`} alt="${page.title}" className="h-full min-h-[280px] w-full object-cover" /></div><div className="rounded-lg border border-[#76500c] bg-[#090d0e] p-6"><div className="section-title !mb-6 !gap-3"><h2>ASSET EVIDENCE</h2></div>{detailRows.map(([label, value]) => <div key={label} className="border-b border-[#76500c]/50 py-3 last:border-0"><p className="text-xs uppercase tracking-wider text-[#e9ad27]">{label}</p><p className="mt-1 text-sm text-slate-200">{value}</p></div>)}<button onClick={() => onNavigate('/assets/registry')} className="mt-5 rounded border border-[#b17b16] px-5 py-2 text-xs text-[#e9ad27]">Inspect the Registry</button></div></section>
      <section className="mx-auto max-w-[1260px] px-4 py-10 lg:px-8"><div className="section-title"><h2>THE GEMRESERVE STANDARD</h2></div><div className="grid gap-4 md:grid-cols-3">{page.cards.map((card) => <article key={card.title} className="rounded-lg border border-[#76500c] bg-[#090d0e] p-5"><div className="mb-4 h-1 w-12 bg-[#e9ad27]" /><h2 className="font-serif text-xl text-white">{card.title}</h2><p className="mt-3 text-sm leading-6 text-slate-300">{card.text}</p></article>)}</div></section>
      <section className="mx-auto grid max-w-[1260px] gap-4 border-y border-[#76500c] px-4 py-8 md:grid-cols-3 lg:px-8">{['WHAT YOU CAN VERIFY', 'WHY IT MATTERS', 'WHAT COMES NEXT'].map((heading, index) => <div key={heading} className="border-r border-[#76500c] px-5 last:border-0"><h2 className="font-serif text-lg text-[#e9ad27]">{heading}</h2><ul className="mt-3 space-y-2 text-sm text-slate-300">{page.cards.map((card) => <li key={card.title} className="flex gap-2"><span className="text-[#e9ad27]">✓</span><span>{index === 0 ? card.title : index === 1 ? card.text : 'Follow the documented participant pathway.'}</span></li>)}</ul></div>)}</section>
      <section className="mx-auto flex max-w-[1260px] flex-col gap-6 border-t border-[#76500c] px-4 pt-8 md:flex-row md:items-center lg:px-8"><img src={`${assetRoot}/imagery/${page.image.split('/').pop()}`} alt="" className="h-40 w-40 rounded-lg border border-[#76500c] object-cover" onError={(event) => { event.currentTarget.src = `${assetRoot}/hero/desktop-3840x2160.png`; }} /><div><p className="text-xs font-semibold tracking-[0.16em] text-[#e9ad27]">NEXT STEP</p><h2 className="mt-2 font-serif text-3xl">Explore the reserve infrastructure.</h2><p className="mt-2 text-sm text-slate-300">Every page connects back to a physical gemstone, a verifiable record, and a clear participant path.</p></div></section>
      <section className="mx-auto mt-8 flex max-w-[1260px] flex-col items-center justify-between gap-5 rounded-lg border border-[#76500c] bg-[#0a1011] px-6 py-7 text-center md:flex-row md:text-left lg:px-10"><div><p className="text-xs font-semibold tracking-[0.18em] text-[#e9ad27]">BUILD ON TRUST. BACKED BY GEMS.</p><h2 className="mt-2 font-serif text-3xl text-white">Move from information to participation.</h2><p className="mt-2 text-sm text-slate-300">Stay close to the reserve, the evidence, and the next release.</p></div><button onClick={onOpenWaitlist} className="enterprise-btn !min-w-0 shrink-0">Join the Waitlist</button></section>
    </div>
  );
};
