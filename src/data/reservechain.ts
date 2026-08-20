export interface AssetProgram {
  id: string;
  name: string;
  category: string;
  purity: string;
  specs: string;
  description: string;
  imageUrl: string;
  status: 'Initial Program' | 'Future Category' | 'Vaulted' | 'Exploratory';
  jurisdiction: string;
  verificationStatus: 'Pending' | 'Verified' | 'Audited';
  custodyStatus: 'Pending' | 'Secured' | 'Vaulted';
  reserveStatus: 'Pending' | 'Active' | 'Attested';
  blockchainStatus: 'Pending' | 'Minted' | 'ERC-3643';
}

export const INITIAL_PROGRAMS: AssetProgram[] = [
  {
    id: 'RC-CP-000001',
    name: 'Ultrafine Copper Powder',
    category: 'Industrial Metals',
    purity: '99.9999% purity',
    specs: 'advanced industrial applications',
    description: 'High-purity isotopic ultrafine copper powder with particle size distribution calibrated for semiconductor fabrication, aerospace thermal coatings, and high-density electrical contacts.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    status: 'Initial Program',
    jurisdiction: 'Lithuania',
    verificationStatus: 'Pending',
    custodyStatus: 'Pending',
    reserveStatus: 'Pending',
    blockchainStatus: 'Pending'
  },
  {
    id: 'RC-NW-000024',
    name: 'Ultrafine Nickel Wire',
    category: 'Industrial Metals',
    purity: '99.9807% purity',
    specs: '0.025 mm diameter',
    description: 'Micro-calibrated high-tensile ultrafine nickel wire precision-wound on security-sealed metallic spools for high-frequency microwave resonators, cryogenic sensors, and medical instrumentation.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    status: 'Initial Program',
    jurisdiction: 'Lithuania',
    verificationStatus: 'Pending',
    custodyStatus: 'Pending',
    reserveStatus: 'Pending',
    blockchainStatus: 'Pending'
  }
];

export const FUTURE_CATEGORIES = [
  {
    id: 'gold',
    title: 'Gold Reserves',
    imageUrl: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
    desc: 'LBMA-certified physical gold bars in Lithuanian secure custodys'
  },
  {
    id: 'gemstones',
    title: 'Gemstone Assets',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    desc: 'SSEF & Gübelin certified investment-grade gemstones'
  },
  {
    id: 'energy',
    title: 'Energy Assets',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    desc: 'Tokenized infrastructure and production reserve rights'
  },
  {
    id: 'real-estate',
    title: 'Real Estate Opportunities',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    desc: 'Prime commercial assets with audited income streams'
  },
  {
    id: 'art',
    title: 'Art & Collectibles',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    desc: 'Museum-tier historical works with verified provenance'
  }
];

export const LIFECYCLE_STEPS = [
  { step: '1', title: 'Asset', icon: 'cube' },
  { step: '2', title: 'Verify', icon: 'check' },
  { step: '3', title: 'Value', icon: 'tag' },
  { step: '4', title: 'Custody', icon: 'vault' },
  { step: '5', title: 'Passport', icon: 'doc' },
  { step: '6', title: 'Tokenize', icon: 'token' },
  { step: '7', title: 'Reconcile', icon: 'sync' },
  { step: '8', title: 'Redeem', icon: 'package' }
];

export const ENTERPRISE_SOLUTIONS = [
  { id: 'registry', title: 'Asset Registry', icon: 'database' },
  { id: 'white-label', title: 'White Label Platform', icon: 'settings' },
  { id: 'api', title: 'API Integration', icon: 'code' },
  { id: 'tokenization', title: 'Tokenization Infrastructure', icon: 'layers' },
  { id: 'reserve-engine', title: 'Reserve Engine', icon: 'zap' },
  { id: 'portal', title: 'Enterprise Portal', icon: 'building' }
];
