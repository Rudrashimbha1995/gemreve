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
    eyebrow: 'VALUATION & PARTICIPATION', breadcrumb: '20% DISCOUNT METHODOLOGY', title: 'Institutional Valuation', accent: 'with a 20% Early Discount', description: 'A transparent methodology connecting independent gemstone appraisal, physical reserves, and an early participation allocation.', root: '20-percent-discount-methodology', image: 'vault-door-gemstone-reserves-3840x2160.png', primary: 'Join Early Participation', secondary: 'View the Methodology', stats: [['20%', 'Early discount'], ['1:1', 'Physical backing'], ['3', 'Independent labs']], cards: [{ title: 'Independent Appraisal', text: 'Certified gemological valuations establish the reference price for every reserve asset.' }, { title: 'Transparent Allocation', text: 'The discount is applied consistently across eligible early participation allocations.' }, { title: 'Asset-Level Evidence', text: 'Every price connects to a named gemstone, certificate, custody record, and registry entry.' }]
  },
  '/company/anti-fraud': {
    eyebrow: 'SECURITY & TRUST', breadcrumb: 'ANTI-FRAUD NOTICE', title: 'Verify Every Official', accent: 'GemReserve Communication', description: 'Protect your information and assets by using only official GemReserve channels, domains, and verified representatives.', root: 'anti-fraud-notice', image: 'official-channel-security-shield-2048x2048.png', primary: 'Contact GemReserve', secondary: 'Read Security Notice', stats: [['1', 'Official domain'], ['0', 'Token sales today'], ['24/7', 'Verification mindset']], cards: [{ title: 'Official Channels', text: 'GemReserve communication will only originate from verified company channels and approved domains.' }, { title: 'No Unsolicited Offers', text: 'We never request wallet transfers, private keys, passwords, or payments through direct messages.' }, { title: 'Report Suspicious Activity', text: 'Forward questionable messages to the official contact desk so they can be reviewed.' }]
  },
  '/business/future': {
    eyebrow: 'RWA ROADMAP & EXPANSION', breadcrumb: 'THE FUTURE OF GEMSTONE ASSET INFRASTRUCTURE', title: 'Building the Bridge Between', accent: 'Real Gems and Digital Assets', description: 'GemReserve is building infrastructure for a more transparent, programmable, and globally accessible gemstone market.', root: 'building-the-bridge-between-real-gems-and-digital-assets', image: 'blue-blockchain-network-3840x2160.png', primary: 'Join the Partner Ecosystem', secondary: 'Explore the Platform', stats: [['12', 'Infrastructure layers'], ['3', 'Expansion markets'], ['1', 'Connected reserve ledger']], cards: [{ title: 'Physical First', text: 'The system begins with tangible gemstones, independent verification, and institutional custody.' }, { title: 'Programmable Ownership', text: 'Digital assets bring identity, compliance, reporting, and transfer logic to the reserve.' }, { title: 'A Global Standard', text: 'The long-term vision is interoperable infrastructure for originators, buyers, and institutions.' }]
  },
  '/company/contact': {
    eyebrow: 'GEMRESERVE.IO', breadcrumb: 'CONTACT GEMRESERVE.IO', title: 'Start a Conversation', accent: 'with GemReserve', description: 'Connect with the team about gemstone reserves, enterprise infrastructure, partnerships, or the early participation program.', root: 'contact-gemreserve-io', image: 'swiss-matterhorn-3840x2160.png', primary: 'Send an Inquiry', secondary: 'Explore the Company', stats: [['3', 'Inquiry desks'], ['1', 'Official contact'], ['48h', 'Target response window']], cards: [{ title: 'General Inquiries', text: 'Questions about GemReserve, the platform, and the reserve model.' }, { title: 'Enterprise Desk', text: 'Partnerships, tokenization services, licensing, and institutional integrations.' }, { title: 'Participant Support', text: 'Early participation, eligibility, documentation, and allocation questions.' }]
  },
  '/company/status': {
    eyebrow: 'CORPORATE ROADMAP', breadcrumb: 'CORPORATE DEVELOPMENT', title: 'Measured Progress', accent: 'Toward Reserve Infrastructure', description: 'Track the work completed, underway, and planned as GemReserve develops its physical and digital asset infrastructure.', root: 'corporate-development', image: 'corporate-development-3840x2160.png', primary: 'View Platform Status', secondary: 'Join the Waitlist', stats: [['03', 'Workstreams'], ['12', 'Infrastructure layers'], ['2026', 'Current roadmap']], cards: [{ title: 'Completed', text: 'Core reserve data, gemstone profiles, custody design, and platform foundations are documented.' }, { title: 'In Progress', text: 'Verification workflows, participant onboarding, and institutional integrations continue to mature.' }, { title: 'Planned', text: 'Future releases expand access, reporting, redemption workflows, and enterprise deployment.' }]
  },
  '/platform/custody': {
    eyebrow: 'LITHUANIAN HIGH-SECURITY CUSTODY', breadcrumb: 'CUSTODY & VAULT STRUCTURE', title: 'Physical Reserves in', accent: 'Institutional Custody', description: 'A segregated custody architecture designed to preserve physical control, insurance, and transparent reserve reconciliation.', root: 'custody-and-vault-structure', image: 'emerald-record-3840x2160.png', primary: 'Review Custody Model', secondary: 'Verify Reserves', stats: [['2', 'Custodian controls'], ['100%', 'Replacement insurance'], ['1:1', 'Reserve reconciliation']], cards: [{ title: 'Segregated Storage', text: 'Assets are held in identified, climate-controlled safe-deposit environments rather than pooled invisibly.' }, { title: 'Dual Control', text: 'Custody operations use multiple approval and verification layers for movement and release.' }, { title: 'Proof of Reserves', text: 'Physical records and digital registry states are reconciled through auditable reporting.' }]
  },
  '/resources/documents': {
    eyebrow: 'KNOWLEDGE & EVIDENCE', breadcrumb: 'DOCUMENTS', title: 'Research, Reports,', accent: 'and Reference Documents', description: 'A central library for the technical, legal, operational, and gemological material behind GemReserve.', root: 'documents', image: 'featured-investor-gem-cover-2048x2048.png', primary: 'Browse Documents', secondary: 'Read the Whitepaper', stats: [['06', 'Document groups'], ['24/7', 'Public access'], ['1', 'Reference library']], cards: [{ title: 'Technical', text: 'Infrastructure, tokenization, proof of reserves, and digital asset passport documentation.' }, { title: 'Gemological', text: 'Certification, provenance, valuation, and gemstone-specific reference material.' }, { title: 'Legal & Risk', text: 'Disclosures, eligibility, governance, and participation information.' }]
  },
  '/platform/infrastructure': {
    eyebrow: 'PLATFORM ARCHITECTURE', breadcrumb: 'PLATFORM INFRASTRUCTURE', title: 'The 12-Layer', accent: 'GemReserve Infrastructure', description: 'A comprehensive technical architecture connecting physical gemstones, verification, custody, tokenization, and global market access.', root: 'platform-infrastructure', image: 'open-vault-gem-collection-3840x2160.png', primary: 'Explore Layers', secondary: 'Read Architecture', stats: [['12', 'Infrastructure layers'], ['7', 'Verification steps'], ['24/7', 'Operational readiness']], cards: [{ title: 'Physical Layer', text: 'Sourcing, selection, and custody of authentic gemstones from verified origins.' }, { title: 'Digital Layer', text: 'Tokenization, registry, and smart contracts for programmable ownership.' }, { title: 'Governance Layer', text: 'Compliance, verification, and transparent reporting for institutional participants.' }]
  },
  '/platform/tokenization': {
    eyebrow: 'DIGITAL ASSETS', breadcrumb: 'GEMSTONE TOKENIZATION', title: 'From Physical Gems to', accent: 'Digital Ownership', description: 'How GemReserve converts physical gemstones into liquid, tradeable, and verifiable digital assets on blockchain infrastructure.', root: 'gemstone-tokenization', image: 'emerald-record-3840x2160.png', primary: 'Learn the Process', secondary: 'View Technology', stats: [['ERC-3643', 'Token standard'], ['1:1', 'Physical backing'], ['Smart contracts', 'Ownership rules']], cards: [{ title: 'Legal Ownership', text: 'Each token represents certified legal title to a specific, insured physical gemstone.' }, { title: 'Compliance Ready', text: 'Built on ERC-3643 permissioned token standard for institutional-grade KYC/AML integration.' }, { title: 'Instant Liquidity', text: 'Trade 24/7 on secondary markets or redeem for physical delivery of your gem.' }]
  },
  '/platform/proof-of-reserves': {
    eyebrow: 'TRANSPARENCY & VERIFICATION', breadcrumb: 'PROOF OF GEMSTONE RESERVES', title: 'Verifiable Physical', accent: 'Reserve Status', description: 'Real-time proof that every token is backed by an insured, verified gemstone held in secure custody.', root: 'proof-of-gemstone-reserves', image: 'digital-passport-device-3840x2160.png', primary: 'Verify Reserves', secondary: 'Check Status', stats: [['100%', 'Physical backing'], ['Chainlink', 'Oracle verification'], ['24/7', 'Proof updates']], cards: [{ title: 'Merkle Proof', text: 'Cryptographic proof anchors reserve state to blockchain, verifiable at any time.' }, { title: 'Custody Records', text: 'Physical inventory connects to digital records through secure, auditable depository systems.' }, { title: 'Independent Audit', text: 'Regular independent verification ensures all tokens remain fully backed by physical assets.' }]
  },
  '/platform/redemption': {
    eyebrow: 'PHYSICAL DELIVERY', breadcrumb: 'PHYSICAL REDEMPTION', title: 'Redeem Your Tokens for', accent: 'Physical Gemstones', description: 'Burn your digital token and receive your verified, insured gemstone delivered securely to your location.', root: 'physical-redemption', image: 'gems-shield-banner-3840x2160.png', primary: 'Start Redemption', secondary: 'View Process', stats: [['Fully insured', 'Global delivery'], ['T+5 days', 'Processing time'], ['100%', 'Physical guarantee']], cards: [{ title: 'Token Burn', text: 'Securely burn your digital token through the smart contract redemption interface.' }, { title: 'Custody Transfer', text: 'Physical gemstone is released from secure depository and prepared for armored transport.' }, { title: 'Insured Delivery', text: 'Your gem arrives via fully insured, tracked armored courier to your specified address.' }]
  },
  '/assets/programs': {
    eyebrow: 'GEMSTONE RESERVES', breadcrumb: 'ALL GEMSTONE PROGRAMS', title: 'Explore Every', accent: 'Reserve Program', description: 'Browse all available gemstone categories, current allocations, and unique offerings across the GemReserve platform.', root: 'all-gemstone-programs', image: 'camera-certificate-ruby-3840x2160.png', primary: 'View All Programs', secondary: 'Browse Gemstones', stats: [['20+', 'Gemstone types'], ['500+', 'Verified gems'], ['$50M+', 'Total reserves']], cards: [{ title: 'Ruby Program', text: 'Museum-grade rubies from Myanmar (Burma), Mogok Valley. Unheated, Pigeon\'s Blood red.' }, { title: 'Emerald Program', text: 'Colombian emeralds from Muzo and Coscuez. Vivid green, transparent, certified.' }, { title: 'Sapphire Program', text: 'Ceylon sapphires from Sri Lanka. Blue, padparadscha, and fancy colors available.' }]
  },
  '/participation/acquisition': {
    eyebrow: 'HOW TO PARTICIPATE', breadcrumb: 'HOW TOKEN ACQUISITION WORKS', title: 'Steps to Acquire', accent: 'Gemstone Tokens', description: 'A straightforward path to becoming a token holder: eligibility check, allocation, purchase, and token delivery.', root: 'how-token-acquisition', image: 'open-vault-gem-collection-3840x2160.png', primary: 'Check Eligibility', secondary: 'Start Application', stats: [['4', 'Simple steps'], ['24h', 'Processing'], ['Global', 'Access available']], cards: [{ title: 'Verify Eligibility', text: 'Confirm you meet KYC/KYB requirements for your jurisdiction and profile type.' }, { title: 'Secure Allocation', text: 'Apply for your allocation amount with 20% early participation discount available.' }, { title: 'Complete Purchase', text: 'Send payment, receive your tokens, and gain access to your digital asset portfolio.' }]
  },
  '/participation/eligibility': {
    eyebrow: 'COMPLIANCE & ACCESS', breadcrumb: 'ELIGIBILITY & KYC / KYB', title: 'Participation', accent: 'Requirements and Compliance', description: 'Know Your Customer (KYC) and Know Your Business (KYB) requirements for early participation access.', root: 'eligibility-and-kyc', image: 'privacy-lock-cyber-grid-2048x2048.png', primary: 'Start KYC', secondary: 'View Requirements', stats: [['ISO 27001', 'Information security'], ['AML/CFT', 'Compliance certified'], ['Global', 'Eligible jurisdictions']], cards: [{ title: 'Individual Verification', text: 'Provide identity documentation, proof of address, and source of funds verification.' }, { title: 'Institutional KYB', text: 'Business registration, beneficial ownership documentation, and compliance officer contact.' }, { title: 'Ongoing Monitoring', text: 'Transaction monitoring and periodic compliance reviews for all participants.' }]
  },
  '/participation/restricted-jurisdictions': {
    eyebrow: 'COMPLIANCE ZONES', breadcrumb: 'RESTRICTED JURISDICTIONS', title: 'Jurisdictions Where', accent: 'Participation Is Not Available', description: 'Certain countries and territories are restricted from GemReserve participation due to regulatory constraints and sanctions.', root: 'restricted-jurisdictions', image: 'compliance-gemstone-row-3840x2160.png', primary: 'Check Your Location', secondary: 'View Full List', stats: [['15+', 'Restricted nations'], ['155+', 'Eligible nations'], ['AML/CFT', 'Compliance standard']], cards: [{ title: 'Sanctions Screening', text: 'All participants are screened against OFAC, UN, EU, and UK sanctions lists.' }, { title: 'Regulatory Alignment', text: 'Restrictions comply with current U.S., EU, UK, and Swiss regulatory frameworks.' }, { title: 'Regular Updates', text: 'Jurisdiction status is reviewed and updated as international regulations evolve.' }]
  },
  '/business/owners': {
    eyebrow: 'FOR ORIGINATORS', breadcrumb: 'GEMSTONE OWNERS AND ORIGINATORS', title: 'Tokenize Your', accent: 'Precious Gemstone Collection', description: 'Gemstone owners and originators can tokenize authenticated inventory for institutional market access and liquidity.', root: 'gemstone-owners-and-originators', image: 'emerald-ring-2048x2048.png', primary: 'Become an Originator', secondary: 'View Program', stats: [['24/7', 'Liquidity access'], ['Global', 'Buyer network'], ['Zero', 'Counterparty risk']], cards: [{ title: 'Asset Authentication', text: 'Submit your gemstones for independent laboratory certification and appraisal.' }, { title: 'Token Issuance', text: 'Once verified, we issue 1:1 backed digital tokens representing ownership.' }, { title: 'Market Access', text: 'Your tokens trade on secondary markets, reaching institutional buyers worldwide.' }]
  },
  '/business/buyers': {
    eyebrow: 'FOR BUYERS', breadcrumb: 'GEMSTONE BUYERS AND COLLECTORS', title: 'Acquire, Hold,', accent: 'and Trade Verified Gems', description: 'Collectors and institutional buyers can access a curated selection of authenticated gemstones in digital or physical form.', root: 'gemstone-buyers-and-collectors', image: 'collector-community-gemstones-3840x2160.png', primary: 'Browse Collection', secondary: 'Start Trading', stats: [['1000+', 'Available gems'], ['24/7', 'Trading access'], ['Physical', 'Redemption option']], cards: [{ title: 'Verified Authenticity', text: 'Every gemstone is independently certified by leading laboratories (SSEF, GIA, Gübelin).' }, { title: 'Secure Trading', text: 'Trade tokens 24/7 with zero transaction fees and institutional-grade custody.' }, { title: 'Physical Redemption', text: 'Redeem your tokens for insured physical delivery of your gemstone any time.' }]
  },
  '/business/white-label': {
    eyebrow: 'ENTERPRISE SOLUTIONS', breadcrumb: 'TECHNOLOGY, LICENSING & WHITE LABEL', title: 'Deploy Gemstone', accent: 'Tokenization for Your Brand', description: 'White-label infrastructure for enterprises, financial institutions, and asset managers to launch proprietary gemstone reserve programs.', root: 'technology-licensing-and-white-label', image: 'licensing-world-map-shield-3840x2160.png', primary: 'Schedule Demo', secondary: 'View Solutions', stats: [['API-first', 'Integration'], ['12 weeks', 'Launch timeline'], ['Enterprise', 'SLA support']], cards: [{ title: 'Full Platform', text: 'Complete custody, tokenization, and trading infrastructure licensed to your business.' }, { title: 'Brand Control', text: 'Deploy under your own branding, domain, and compliance framework.' }, { title: 'Technical Support', text: 'Dedicated engineering and compliance support for institutional deployment.' }]
  },
  '/business/enterprise': {
    eyebrow: 'B2B SOLUTIONS', breadcrumb: 'ENTERPRISE TOKENIZATION SERVICES', title: 'Tokenize Your', accent: 'Asset Collections at Scale', description: 'End-to-end tokenization services for enterprises to convert physical asset collections into digital, tradeable instruments.', root: 'enterprise-tokenization-services', image: 'gallery-fine-art-2048x2048.png', primary: 'Get Proposal', secondary: 'View Process', stats: [['Full-stack', 'Solution'], ['Turnkey', 'Implementation'], ['Custom', 'Branding']], cards: [{ title: 'Asset Onboarding', text: 'Inventory assessment, authentication, appraisal, and preparation for tokenization.' }, { title: 'Token Issuance', text: 'Custom smart contracts, regulatory compliance configuration, and token distribution.' }, { title: 'Market Operations', text: 'Primary and secondary market infrastructure, custody integration, and participant management.' }]
  },
  '/resources/whitepaper': {
    eyebrow: 'TECHNICAL DOCUMENTATION', breadcrumb: 'TECHNICAL WHITEPAPER', title: 'The Complete', accent: 'GemReserve Architecture', description: 'A comprehensive technical specification of the tokenization, custody, and blockchain infrastructure underlying GemReserve.', root: 'whitepaper', image: 'global-network-map-3840x2160.png', primary: 'Download Whitepaper', secondary: 'Read Summary', stats: [['120+', 'Pages'], ['12', 'Architecture layers'], ['Open', 'Technical standard']], cards: [{ title: 'Tokenization', text: 'ERC-3643 implementation, smart contract security, and compliance architecture.' }, { title: 'Custody Model', text: 'Segregated depository design, insurance, and physical-digital reconciliation.' }, { title: 'Blockchain', text: 'Chainlink oracle integration, Proof of Reserves, and settlement mechanisms.' }]
  },
  '/resources/presentation': {
    eyebrow: 'FOR INVESTORS', breadcrumb: 'INVESTOR PRESENTATION', title: 'Investment Opportunity', accent: 'in Physical Asset Infrastructure', description: 'Comprehensive overview of the GemReserve market opportunity, team, technology, and business model for potential investors.', root: 'investor-presentation', image: 'investor-presentation-cover-3840x2160.png', primary: 'View Deck', secondary: 'Schedule Call', stats: [['$1B+', 'Market opportunity'], ['Series A', 'Funding stage'], ['12', 'Month roadmap']], cards: [{ title: 'Market Opportunity', text: 'Trillion-dollar precious metals and gemstones market moving to digital infrastructure.' }, { title: 'Business Model', text: 'Token issuance fees, custody revenue, and white-label platform licensing.' }, { title: 'Competitive Advantage', text: 'Only platform combining physical custody, legal framework, and blockchain infrastructure.' }]
  },
  '/resources/news': {
    eyebrow: 'COMPANY UPDATES', breadcrumb: 'NEWS & ANNOUNCEMENTS', title: 'Latest News from', accent: 'GemReserve', description: 'Recent updates on product releases, partnerships, gemstone acquisitions, and platform milestones.', root: 'news-and-announcements', image: 'globe-network-3840x2160.png', primary: 'View All News', secondary: 'Subscribe', stats: [['Monthly', 'Updates'], ['10+', 'Active partnerships'], ['Weekly', 'Releases']], cards: [{ title: 'Platform Updates', text: 'New features, security enhancements, and trading improvements rolled out regularly.' }, { title: 'Partnerships', text: 'Strategic alliances with custody providers, labs, and financial institutions.' }, { title: 'Reserve Growth', text: 'Continuous acquisition of verified gemstones to expand available inventory.' }]
  },
  '/resources/faq': {
    eyebrow: 'HELP & SUPPORT', breadcrumb: 'FREQUENTLY ASKED QUESTIONS', title: 'Common Questions', accent: 'About GemReserve', description: 'Answers to frequently asked questions about tokenization, custody, trading, redemption, and participation.', root: 'frequently-asked-questions', image: 'faq-support-banner-3840x2160.png', primary: 'Browse FAQ', secondary: 'Contact Support', stats: [['100+', 'Questions answered'], ['24h', 'Response time'], ['Expert', 'Support team']], cards: [{ title: 'Participation', text: 'How to become eligible, apply for allocation, and complete KYC verification.' }, { title: 'Technical', text: 'Questions about wallets, token transfers, smart contracts, and blockchain integration.' }, { title: 'Redemption', text: 'Process for burning tokens, physical delivery timelines, and insurance coverage.' }]
  },
  '/company/governance': {
    eyebrow: 'CORPORATE STRUCTURE', breadcrumb: 'GOVERNANCE', title: 'Transparent', accent: 'Corporate Governance', description: 'GemReserve governance model, board structure, decision-making processes, and stakeholder communication.', root: 'governance', image: 'swiss-matterhorn-3840x2160.png', primary: 'View Governance', secondary: 'Board Details', stats: [['7', 'Board members'], ['12', 'Committees'], ['Quarterly', 'Shareholder meetings']], cards: [{ title: 'Board Oversight', text: 'Experienced leadership in gemstones, blockchain, finance, and custody operations.' }, { title: 'Risk Management', text: 'Comprehensive risk assessment and mitigation across physical, digital, and regulatory domains.' }, { title: 'Stakeholder Voice', text: 'Participant advisory board and regular communication on platform decisions.' }]
  },
  '/company/risk': {
    eyebrow: 'TRANSPARENCY', breadcrumb: 'RISK DISCLOSURE', title: 'Important Risks &', accent: 'Disclosures', description: 'Comprehensive disclosure of risks related to gemstone assets, blockchain technology, and digital ownership.', root: 'risk-disclosure', image: 'risk-disclosure-banner-3840x2160.png', primary: 'Read Disclosures', secondary: 'View FAQs', stats: [['Physical', 'Asset risks'], ['Blockchain', 'Technology risks'], ['Legal', 'Regulatory risks']], cards: [{ title: 'Gemstone Risks', text: 'Market volatility, valuation changes, and physical asset handling considerations.' }, { title: 'Technology Risks', text: 'Blockchain security, smart contract audits, and custody system reliability.' }, { title: 'Regulatory Risks', text: 'Changing international regulations affecting tokenization and digital asset ownership.' }]
  },
  '/company/about': {
    eyebrow: 'ABOUT GEMRESERVE', breadcrumb: 'ABOUT GEMRESERVE', title: 'Building Trust', accent: 'Through Gemstones and Technology', description: 'GemReserve is a Swiss-registered platform connecting physical gemstones with blockchain infrastructure for transparent, programmable digital ownership.', root: 'about-gemreserve', image: 'about-gemreserve-hero-3840x2160.png', primary: 'Learn More', secondary: 'Explore Mission', stats: [['2024', 'Founded'], ['Lithuania', 'Custody hub'], ['10+', 'Team experts']], cards: [{ title: 'Our Mission', text: 'Democratize access to museum-grade gemstones through verified digital infrastructure.' }, { title: 'Our Values', text: 'Physical-first, transparent, regulated, and participant-centric infrastructure.' }, { title: 'Our Team', text: 'Experts in gemology, custody, blockchain, finance, and regulatory compliance.' }]
  },
  '/participation/program': {
    eyebrow: 'EARLY ACCESS', breadcrumb: 'EARLY PARTICIPATION PROGRAM', title: 'Join the', accent: 'GemReserve Reserve', description: 'Early participants receive 20% discount on gemstone tokens and gain priority access to exclusive reserve allocations.', root: 'early-participation-program', image: 'secure-vault-and-gems-3840x2160.png', primary: 'Join Program', secondary: 'View Details', stats: [['20%', 'Early discount'], ['Limited', 'Allocation'], ['Institutional', 'Grade access']], cards: [{ title: 'Exclusive Access', text: 'Priority allocation from new gemstone acquisitions before general market release.' }, { title: 'Early Discount', text: '20% discount on institutional valuation for early participation program members.' }, { title: 'Community Benefits', text: 'Voting rights on governance decisions, beta feature access, and partner networking.' }]
  },
  '/resources/hub': {
    eyebrow: 'RESEARCH & KNOWLEDGE', breadcrumb: 'KNOWLEDGE HUB', title: 'Central Research', accent: 'and Gemological Data', description: 'Comprehensive research library with gemological data, market insights, and educational resources.', root: 'resources', image: 'library-compliance-scales-2048x2048.png', primary: 'Explore Hub', secondary: 'Browse Library', stats: [['500+', 'Research articles'], ['Real-time', 'Market data'], ['Expert', 'Gemological data']], cards: [{ title: 'Gemological Guide', text: 'Complete reference for gemstone characteristics, origins, valuation, and certification.' }, { title: 'Market Research', text: 'Historical pricing data, market trends, and institutional investment analysis.' }, { title: 'Educational Resources', text: 'Guides on tokenization, custody, blockchain technology, and digital ownership.' }]
  },
  '/platform/how-it-works': {
    eyebrow: 'PLATFORM WORKFLOW', breadcrumb: 'HOW GEMRESERVE WORKS', title: 'The 7-Step', accent: 'GemReserve Process', description: 'From physical gemstone sourcing through tokenization, custody, and global trading - the complete GemReserve workflow.', root: 'how-gemreserve-io-works', image: 'swiss-matterhorn-3840x2160.png', primary: 'View Process', secondary: 'Explore Details', stats: [['7', 'Process steps'], ['12', 'Infrastructure layers'], ['24/7', 'Global access']], cards: [{ title: 'Sourcing', text: 'Ethically sourced, museum-grade gemstones from verified origins.' }, { title: 'Verification', text: 'Independent laboratory certification and gemological analysis.' }, { title: 'Tokenization', text: 'Blockchain-based ownership with institutional-grade compliance.' }]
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
    <main className="home-reference bg-black text-[#f4f2ee]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="relative -mx-4 mb-4 min-h-[430px] overflow-hidden bg-black sm:-mx-6 sm:min-h-[440px] lg:-mx-8 lg:min-h-[500px]">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[78%] lg:w-[68%] xl:w-[62%]">
          <picture>
            <source media="(min-width: 1280px)" srcSet={`${assetRoot}/hero/desktop-3840x2160.png`} />
            <source media="(min-width: 768px)" srcSet={`${assetRoot}/hero/desktop-3840x2160.png`} />
            <source media="(max-width: 767px)" srcSet={`${assetRoot}/hero/desktop-3840x2160.png`} />
            <img src={`${assetRoot}/hero/desktop-3840x2160.png`} alt={page.title} className="h-full w-full object-cover object-center opacity-95" />
          </picture>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[62%] bg-gradient-to-r from-black via-black/90 to-transparent sm:w-[56%] lg:w-[52%]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[22%] bg-gradient-to-l from-black via-black/75 to-transparent sm:w-[18%] lg:w-[24%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/80" />
        <div className="relative z-10 mx-auto flex min-h-[430px] max-w-7xl items-start px-4 pt-8 sm:min-h-[440px] sm:px-6 sm:pt-9 lg:min-h-[500px] lg:px-8">
          <div className="max-w-[390px] sm:max-w-[420px] lg:max-w-[440px]">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] text-[#f0a000]">{page.eyebrow}</p>
            <h1 className="font-serif text-[38px] font-normal leading-[.98] tracking-tight sm:text-[48px] lg:text-[51px]">{page.title}<br /><span className="text-[#f0a000]">{page.accent}</span></h1>
            <p className="mt-3 text-[13px] text-[#eee] sm:text-[14px]">{page.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={onOpenWaitlist} className="enterprise-btn-sm !min-w-0 !px-4 !py-2 !text-[11px]">{page.primary} <span className="arrow">→</span></button>
              <button onClick={onOpenVerifier} className="inline-flex items-center justify-center gap-2 rounded-md border border-[#d8bc77] bg-transparent px-4 py-2 text-[11px] font-bold text-[#d8bc77] transition-colors hover:bg-[#d8bc77]/10">{page.secondary}</button>
            </div>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-3 overflow-hidden rounded-md border border-[#c37d0d] bg-black md:grid-cols-3 lg:grid-cols-3">
        {page.stats.map(([value, label]) => <div key={label} className="home-box-line relative min-h-[138px] border-[#c37d0d] px-3 py-5 text-center"><strong className="block font-serif text-2xl text-[#f0a000]">{value}</strong><p className="mt-1 text-[10px] text-[#ddd]">{label}</p></div>)}
      </section>
      <section className="grid grid-cols-2 overflow-hidden rounded-md border border-[#c37d0d] bg-black md:grid-cols-3 lg:grid-cols-6">
        {featureLabels.map((label, index) => <div key={label} className="home-box-line relative min-h-[138px] border-[#c37d0d] px-3 py-5 text-center"><div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#f0a000] text-sm text-[#f0a000]">{index + 1}</div><h3 className="font-serif text-[10px] font-medium text-[#f0a000]">{label}</h3><p className="mt-2 text-[9px] leading-[1.55] text-[#ddd]">Transparent evidence for every reserve record.</p></div>)}
      </section>
      <section className="py-8">
        <SectionTitle>THE GEMRESERVE PROCESS</SectionTitle>
        <p className="mx-auto mb-6 max-w-2xl text-center text-[13px] leading-6 text-[#ddd]">A physical-first workflow connects each page, asset, and participant decision to evidence that can be reviewed.</p>
        <div className="relative grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-6">
          {processLabels.map((label, index) => <article key={label} className="home-box-line relative min-h-[180px] rounded-md border border-[#c37d0d] bg-[#030404] p-4 text-center"><span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#f0a000] text-[12px] text-[#f0a000]">{index + 1}</span><h3 className="mt-3 font-serif text-[10px] font-medium text-[#f0a000]">{label}</h3><p className="mt-2 text-[9px] leading-[1.55] text-[#ddd]">{processText[index]}</p>{index < processLabels.length - 1 && <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-2xl text-[#f0a000] lg:block">→</span>}</article>)}
        </div>
      </section>
      <section className="py-8">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="overflow-hidden rounded-lg border border-[#c37d0d] bg-[#030404]">
            <img src={`${assetRoot}/hero/desktop-3840x2160.png`} alt={page.title} className="h-full min-h-[280px] w-full object-cover" />
          </div>
          <div className="rounded-lg border border-[#c37d0d] bg-[#030404] p-6">
            <SectionTitle2>ASSET EVIDENCE</SectionTitle2>
            {detailRows.map(([label, value]) => <div key={label} className="border-b border-[#c37d0d]/30 py-3 last:border-0"><p className="text-[10px] font-semibold tracking-[0.12em] text-[#f0a000]">{label}</p><p className="mt-1 text-[13px] text-[#eee]">{value}</p></div>)}
            <button onClick={() => onNavigate('/assets/registry')} className="mt-5 rounded border border-[#c37d0d] px-5 py-2 text-[10px] font-bold text-[#e9ad27] transition-colors hover:bg-[#c37d0d]/10">Inspect the Registry</button>
          </div>
        </div>
      </section>
      <section className="py-8">
        <SectionTitle>THE GEMRESERVE STANDARD</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {page.cards.map((card) => <article key={card.title} className="home-box-line relative rounded-lg border border-[#c37d0d] bg-[#030404] p-5"><div className="mb-4 h-1 w-12 bg-[#f0a000]" /><h2 className="font-serif text-[13px] font-medium text-white">{card.title}</h2><p className="mt-3 text-[12px] leading-6 text-[#ddd]">{card.text}</p></article>)}
        </div>
      </section>
      <section className="gap-4 border-y border-[#c37d0d] py-8 lg:grid lg:grid-cols-3">
        {['WHAT YOU CAN VERIFY', 'WHY IT MATTERS', 'WHAT COMES NEXT'].map((heading, index) => <div key={heading} className="border-b border-[#c37d0d]/30 px-5 py-6 last:border-0 lg:border-b-0 lg:border-r lg:py-0 lg:last:border-r-0"><h2 className="font-serif text-[13px] font-medium text-[#f0a000]">{heading}</h2><ul className="mt-3 space-y-2 text-[12px] text-[#ddd]">{page.cards.map((card) => <li key={card.title} className="flex gap-2"><span className="text-[#f0a000] shrink-0">✓</span><span>{index === 0 ? card.title : index === 1 ? card.text : 'Follow the documented participant pathway.'}</span></li>)}</ul></div>)}
      </section>
      <section className="py-8">
        <div className="flex flex-col gap-6 border-t border-[#c37d0d] pt-8 md:flex-row md:items-center">
          <img src={`${assetRoot}/imagery/${page.image}`} alt="" className="h-40 w-40 rounded-lg object-cover" onError={(event) => { event.currentTarget.src = `${assetRoot}/hero/desktop-3840x2160.png`; }} />
          <div><p className="text-[10px] font-semibold tracking-[0.12em] text-[#f0a000]">NEXT STEP</p><h2 className="mt-2 font-serif text-[24px] font-normal leading-[1.2] text-white">Explore the reserve infrastructure.</h2><p className="mt-2 text-[13px] text-[#ddd]">Every page connects back to a physical gemstone, a verifiable record, and a clear participant path.</p></div>
        </div>
      </section>
      <section className="mt-8 rounded-lg border border-[#c37d0d] bg-[#030404] px-6 py-7 text-center lg:flex lg:items-center lg:justify-between lg:text-left">
        <div><p className="text-[10px] font-semibold tracking-[0.12em] text-[#f0a000]">BUILD ON TRUST. BACKED BY GEMS.</p><h2 className="mt-2 font-serif text-[24px] font-normal leading-[1.2] text-white">Move from information to participation.</h2><p className="mt-2 text-[13px] text-[#ddd]">Stay close to the reserve, the evidence, and the next release.</p></div><button onClick={onOpenWaitlist} className="enterprise-btn-sm !min-w-0 mt-4 shrink-0 lg:mt-0">Join the Waitlist</button></section>
      </div>
    </main>
  );
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="my-4 flex min-h-[22px] items-center gap-3 text-center font-serif text-[18px] font-medium tracking-wide text-[#f0a000]">
    <span className="home-heading-line home-heading-line-left" aria-hidden="true" />
    <span className="shrink-0 bg-black px-1">{children}</span>
    <span className="home-heading-line home-heading-line-right" aria-hidden="true" />
  </h2>
);

const SectionTitle2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="mb-6 font-serif text-[13px] font-medium text-[#f0a000]">{children}</h2>
);
