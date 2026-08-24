export interface CanonicalGemstone {
  id: string;
  slug: string;
  name: string;
  category: 'Ruby' | 'Emerald' | 'Sapphire' | 'Padparadscha' | 'Opal' | 'Spinel' | 'Diamond' | 'Alexandrite' | 'Aquamarine' | 'Garnet' | 'Amethyst';
  tagline: string;
  origin: string;
  carat: number;
  colorGrade: string;
  clarityGrade: string;
  cutShape: string;
  dimensions: string;
  treatment: string;
  certificationLab: 'SSEF' | 'Gübelin' | 'GIA';
  certNumber: string;
  certDate: string;
  appraisedValuationUsd: number;
  discountPriceUsd: number; // 20% discount
  vaultLocation: string;
  custodian: string;
  insuranceProvider: string;
  porVerificationStatus: 'Verified 100%' | 'Audited' | 'Active';
  merkleLeafHash: string;
  smartContractTokenId: string;
  tokenStandard: 'ERC-3643' | 'ERC-721';
  imageUrl: string;
  galleryImages: string[];
  description: string;
  gemologicalNotes: string;
  provenanceHistory: string;
  investmentThesis: string;
  timeline: { date: string; title: string; labOrEntity: string; description: string }[];
  marketComparables: { description: string; salePriceUsd: number; auctionHouse: string; date: string }[];
}

export const CANONICAL_GEMSTONES: CanonicalGemstone[] = [
  {
    id: 'GR-RB-00109',
    slug: 'burmese-ruby',
    name: 'Royal Mogok "Pigeon\'s Blood" Ruby',
    category: 'Ruby',
    tagline: 'Unheated Burmese Ruby of Exceptional Chromium Saturation',
    origin: 'Mogok Valley, Myanmar (Burma)',
    carat: 5.24,
    colorGrade: 'Vivid Red (Pigeon\'s Blood)',
    clarityGrade: 'Eye Clean (VVS1)',
    cutShape: 'Cushion Brilliant / Step Cut',
    dimensions: '11.42 x 9.88 x 6.15 mm',
    treatment: 'No Indications of Thermal Enhancement (Unheated)',
    certificationLab: 'SSEF',
    certNumber: 'SSEF-CH-119482',
    certDate: '12 January 2025',
    appraisedValuationUsd: 1850000,
    discountPriceUsd: 1480000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility (Duty-Free High Security)',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters (100% Specie Cover)',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x8f4d92a1c0e35b7194fbc2810d7a4691bc31289fe',
    smartContractTokenId: 'GR-TOKEN-001',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'A museum-grade natural unheated Burmese ruby hailing from the historic marble deposits of the Mogok Valley. Exhibiting intense internal red fluorescence under ultraviolet light with saturated crimson body color traditionally classified as Pigeon\'s Blood.',
    gemologicalNotes: 'Raman spectroscopy and micro-FTIR analysis confirm natural corundum without thermal treatment. Characteristic silk inclusions composed of intersecting rutile needles and crystalline calcite platelets verify authentic Mogok geological origin.',
    provenanceHistory: 'Extracted from the Dattaw deposit in 2018; preserved in a private European collection prior to institutional onboarding into GemReserve Lithuanian secure custody.',
    investmentThesis: 'Top-tier unheated Mogok rubies over 5 carats represent the most historically resilient store of value in the colored gemstone asset class, outpacing gold over rolling 10-year holding periods at major international auction houses.',
    timeline: [
      { date: '2018-09-15', title: 'Ethical Extraction', labOrEntity: 'Dattaw Artisanal Concession', description: 'Recovered as rough crystal weighing 14.80 carats.' },
      { date: '2019-04-20', title: 'Master Cutting & Polishing', labOrEntity: 'Idar-Oberstein Lapidary', description: 'Faceted by Master Gemcutter into optimal optical yield cushion.' },
      { date: '2025-01-12', title: 'Laboratory Authentication', labOrEntity: 'SSEF Lithuanian Gemmological Institute (Basel)', description: 'Full Origin, Treatment, and Color classification report issued.' },
      { date: '2025-02-05', title: 'Lithuanian secure custody Custodial Deposit', labOrEntity: 'UAB GemVault Capital (GemVault Capital Vilnius)', description: 'Deposited into dual-control vault; segregated safe deposit box #CH-ZR-8821.' },
      { date: '2025-02-10', title: 'Digital Passport & PoR Attestation', labOrEntity: 'Chainlink PoR Oracle', description: 'Cryptographic Merkle tree leaf anchored on-chain with 1:1 reserve verification.' }
    ],
    marketComparables: [
      { description: '5.03ct Mogok Ruby (Unheated)', salePriceUsd: 1980000, auctionHouse: 'Christie\'s GemVault Capital Vilnius', date: 'May 2024' },
      { description: '5.45ct Burmese Ruby Ring', salePriceUsd: 2150000, auctionHouse: 'Sotheby\'s Hong Kong', date: 'Oct 2023' }
    ]
  },
  {
    id: 'GR-PS-00310',
    slug: 'pink-sapphire',
    name: 'Royal Madagascar Pink Sapphire',
    category: 'Sapphire',
    tagline: 'Delicate Rose-Pink Sapphire of Rare Saturation',
    origin: 'Ilakaka, Madagascar',
    carat: 4.72,
    colorGrade: 'Vivid Pink (Rose-Purple Orchid)',
    clarityGrade: 'Eye Clean (VS1)',
    cutShape: 'Oval Modified Brilliant',
    dimensions: '10.60 x 8.90 x 6.10 mm',
    treatment: 'No Indications of Thermal Enhancement',
    certificationLab: 'GIA',
    certNumber: 'GIA-2235190431',
    certDate: '12 March 2025',
    appraisedValuationUsd: 780000,
    discountPriceUsd: 624000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x09a3dcb7d0fbf37e1d786dc59a62d6e118b0a35c',
    smartContractTokenId: 'GR-TOKEN-PS-001',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'],
    description: 'A richly colored pink sapphire from Madagascar with luminous rose undertones and exceptional transparency. The stone combines strong face-up beauty with a stable, refined pink body tone highly prized in modern collector jewelry.',
    gemologicalNotes: 'Microscopic evaluation confirms a naturally formed corundum crystal with minimal inclusions and a stable pink chromophore profile.',
    provenanceHistory: 'Recovered from a small artisanal parcel in the Ilakaka fields and transferred into institutional custody under documented chain of title.',
    investmentThesis: 'Fine pink sapphires are increasingly sought after for their rare color saturation and strong demand from collectors seeking a more accessible alternative to rubies and diamonds.',
    timeline: [
      { date: '2024-08-30', title: 'Alluvial Recovery', labOrEntity: 'Ilakaka Gem Cooperative', description: 'Recovered from a small gem-bearing gravel pocket.' },
      { date: '2025-03-12', title: 'GIA Certification', labOrEntity: 'GIA Carlsbad', description: 'Natural pink sapphire certification issued with color and clarity grading.' }
    ],
    marketComparables: [
      { description: '4.90ct Madagascar Pink Sapphire', salePriceUsd: 860000, auctionHouse: 'Heritage Auctions', date: 'Nov 2024' }
    ]
  },
  {
    id: 'GR-YS-00326',
    slug: 'yellow-sapphire',
    name: 'Golden Ceylon Yellow Sapphire',
    category: 'Sapphire',
    tagline: 'Rich Golden Yellow Sapphire with Outstanding Fire and Stability',
    origin: 'Ratnapura, Sri Lanka',
    carat: 5.44,
    colorGrade: 'Saturated Golden Yellow',
    clarityGrade: 'Eye Clean (VVS1)',
    cutShape: 'Round Brilliant',
    dimensions: '11.80 x 11.80 x 7.40 mm',
    treatment: 'No Indications of Thermal Enhancement',
    certificationLab: 'SSEF',
    certNumber: 'SSEF-CH-121167',
    certDate: '15 February 2025',
    appraisedValuationUsd: 640000,
    discountPriceUsd: 512000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x6aa9a2d1d6248e4c96dfb7864e74c64e2d7affd9',
    smartContractTokenId: 'GR-TOKEN-YS-001',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'],
    description: 'A luminous yellow sapphire from Sri Lanka with rich canary color and exceptional brightness. It balances classic yellow body tone with strong light return, making it highly attractive for both jewelry and investment portfolios.',
    gemologicalNotes: 'Natural corundum formed under stable geologic conditions, with minimal inclusions and uniform internal scattering patterns consistent with premium origin stones.',
    provenanceHistory: 'Recovered from a trusted Ceylon alluvial estate and integrated into GemReserve secure custody under direct provenance verification.',
    investmentThesis: 'Medium-to-large yellow sapphires of rich, untreated color have carved a steady premium among collectors due to their relative rarity and enduring cultural appeal.',
    timeline: [
      { date: '2024-02-14', title: 'Alluvial Recovery', labOrEntity: 'Ratnapura District Mines', description: 'Recovered from primary river gravels and plateaus.' },
      { date: '2025-02-15', title: 'SSEF Certification', labOrEntity: 'SSEF Basel', description: 'Natural untreated yellow sapphire grading completed.' }
    ],
    marketComparables: [
      { description: '5.21ct Ceylon Yellow Sapphire', salePriceUsd: 710000, auctionHouse: 'Christie\'s Geneva', date: 'Jan 2025' }
    ]
  },
  {
    id: 'GR-AM-00377',
    slug: 'amethyst',
    name: 'Royal Siberian Amethyst',
    category: 'Amethyst',
    tagline: 'Classic Purple Quartz of Exceptional Depth and Clarity',
    origin: 'Uruguay / Zambia',
    carat: 9.10,
    colorGrade: 'Deep Violet Purple',
    clarityGrade: 'Eye Clean (VS2)',
    cutShape: 'Emerald Cut',
    dimensions: '15.40 x 10.20 x 6.10 mm',
    treatment: 'Natural Untreated',
    certificationLab: 'GIA',
    certNumber: 'GIA-2236173837',
    certDate: '19 March 2025',
    appraisedValuationUsd: 220000,
    discountPriceUsd: 176000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x2dba551a3d9af1bc6288d4f5f46230a40d925d15',
    smartContractTokenId: 'GR-TOKEN-AM-001',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'],
    description: 'A rich, sapphire-violet amethyst with deeply saturated body color and excellent transparency. This specimen bridges both collector and design appeal, with clarity and depth that make it a striking addition to the reserve portfolio.',
    gemologicalNotes: 'Quartz with trace iron and natural irradiation causing strong purple coloration, without enhancement or treatment.',
    provenanceHistory: 'Recovered from high-grade Brazilian and Zambian parcels, then secured under documented chain of custody.',
    investmentThesis: 'Fine amethyst remains a compelling lower-barrier asset class with strong collector demand and improved availability for diversified gemstone portfolios.',
    timeline: [
      { date: '2024-11-02', title: 'Extraction', labOrEntity: 'Zambian Cooperative', description: 'Recovered from a premium purple vein pocket.' },
      { date: '2025-03-19', title: 'GIA Certification', labOrEntity: 'GIA New York', description: 'Natural amethyst grading issued.' }
    ],
    marketComparables: [
      { description: '9.40ct Siberian Amethyst', salePriceUsd: 250000, auctionHouse: 'Bonhams Geneva', date: 'Feb 2025' }
    ]
  },
  {
    id: 'GR-TS-00485',
    slug: 'tsavorite-garnet',
    name: 'Imperial Tsavorite Garnet',
    category: 'Garnet',
    tagline: 'Electric Green Tsavorite Garnet of Unmatched Brilliance',
    origin: 'Tsavo, Kenya',
    carat: 6.40,
    colorGrade: 'Electric Forest Green',
    clarityGrade: 'Eye Clean (VS1)',
    cutShape: 'Oval Modified Brilliant',
    dimensions: '13.40 x 10.10 x 7.20 mm',
    treatment: 'Natural Untreated',
    certificationLab: 'GIA',
    certNumber: 'GIA-2236182140',
    certDate: '21 March 2025',
    appraisedValuationUsd: 420000,
    discountPriceUsd: 336000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0xbc8b596e5a34ca5ce7aa1c7e50495a5a7f2a49d2',
    smartContractTokenId: 'GR-TOKEN-TS-001',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    galleryImages: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'],
    description: 'A vivid green Grossular garnet with exceptional brilliance and very high color saturation. Tsavorite is prized for its rich green tones and exceptional clarity without enhancement or heat treatment.',
    gemologicalNotes: 'Trace vanadium and chromium create the signature green saturation while preserving high internal transparency and dispersion.',
    provenanceHistory: 'Recovered from the Tsavo region in Kenya under direct provenance tracking and full certification.',
    investmentThesis: 'Tsavorite garnets combine strength, vivid color, and scarcity, making them a highly attractive collector gemstone with strong long-term momentum.',
    timeline: [
      { date: '2024-09-11', title: 'Kenyan Recovery', labOrEntity: 'Tsavo Field Partners', description: 'Recovered from a high-grade alluvial pocket.' },
      { date: '2025-03-21', title: 'GIA Certification', labOrEntity: 'GIA New York', description: 'Natural tsavorite garnet grading completed.' }
    ],
    marketComparables: [
      { description: '6.70ct Tsavorite Garnet', salePriceUsd: 465000, auctionHouse: 'Sotheby\'s Geneva', date: 'Jan 2025' }
    ]
  },
  {
    id: 'GR-EM-00214',
    slug: 'colombian-emerald',
    name: 'Imperial Muzo Royal Colombian Emerald',
    category: 'Emerald',
    tagline: 'Vivid Green Muzo Mine Emerald with Minor Cedar Oil Clarity Enhancement',
    origin: 'Muzo Mine, Boyacá, Colombia',
    carat: 7.80,
    colorGrade: 'Vivid Green (Muzo Green)',
    clarityGrade: 'Minor Clarity Enhancement (Insignificant)',
    cutShape: 'Octagonal Emerald Cut',
    dimensions: '13.15 x 11.20 x 7.42 mm',
    treatment: 'Insignificant Traditional Cedarwood Oil (F1)',
    certificationLab: 'Gübelin',
    certNumber: 'GUB-2408-9912',
    certDate: '18 November 2024',
    appraisedValuationUsd: 1420000,
    discountPriceUsd: 1136000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility (Ports Francs de Genève)',
    custodian: 'UAB GemVault Capital International Security',
    insuranceProvider: 'Lloyd\'s of London Underwriters (100% Specie Cover)',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x3a9bc418e2194fbc2810d7a4691bc31289fe8f4d9',
    smartContractTokenId: 'GR-TOKEN-002',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'An exceptional Colombian beryl specimen from the historic Muzo tectonic corridor. Characterized by lush, velvety green saturation, vibrant refractive brilliance, and minimal natural inclusions (jardin).',
    gemologicalNotes: 'Laser-ablation ICP-MS chemical fingerprinting matches primary Boyacá hydrothermal vein systems. Three-phase fluid inclusions (liquid, halite crystal, vapor bubble) confirm Colombian provenance.',
    provenanceHistory: 'Recovered from the Puerto Arturo shaft in Muzo; verified under strict chain of custody protocols.',
    investmentThesis: 'Fine Colombian emeralds exceeding 5 carats with insignificant oil treatment remain in severe global deficit due to dwindling yields from traditional Andean shafts.',
    timeline: [
      { date: '2021-11-04', title: 'Hydrothermal Extraction', labOrEntity: 'Muzo Concession Group', description: 'Extracted from bedrock vein at -250m level.' },
      { date: '2022-03-15', title: 'Precision Emerald Cutting', labOrEntity: 'Bogotá Master Guild', description: 'Faceted with high-yield parallel step-cut proportions.' },
      { date: '2024-11-18', title: 'Laboratory Authentication', labOrEntity: 'Gübelin Gem Lab (Lucerne)', description: 'Comprehensive Origin and Minor Enhancement report.' },
      { date: '2024-12-01', title: 'secure custody facility Custodial Ingestion', labOrEntity: 'UAB GemVault Capital GemVault Capital Vilnius', description: 'Inspected, sealed, and vaulted under Lithuanian customs supervision.' }
    ],
    marketComparables: [
      { description: '8.12ct Muzo Emerald Cut', salePriceUsd: 1650000, auctionHouse: 'Christie\'s New York', date: 'Dec 2024' }
    ]
  },
  {
    id: 'GR-SP-00305',
    slug: 'blue-sapphire',
    name: 'Royal Ceylon Cornflower Blue Sapphire',
    category: 'Sapphire',
    tagline: 'Unheated Sri Lankan Sapphire of Electrifying Royal Blue Hue',
    origin: 'Ratnapura, Sri Lanka (Ceylon)',
    carat: 8.45,
    colorGrade: 'Royal Blue (Cornflower Spectrum)',
    clarityGrade: 'Eye Clean (VVS2)',
    cutShape: 'Oval Modified Brilliant',
    dimensions: '14.10 x 11.85 x 6.90 mm',
    treatment: 'No Indications of Thermal Enhancement (Unheated)',
    certificationLab: 'SSEF',
    certNumber: 'SSEF-CH-120519',
    certDate: '08 February 2025',
    appraisedValuationUsd: 960000,
    discountPriceUsd: 768000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London Underwriters',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x12c984fbc2810d7a4691bc31289fe8f4d92a1c0e35',
    smartContractTokenId: 'GR-TOKEN-003',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'A peerless unheated Sri Lankan blue sapphire displaying a rich royal blue saturation with exceptional transparency and balanced dispersion.',
    gemologicalNotes: 'Microscopic inspection reveals delicate zoning and fine rutile needles without thermal breakdown, certifying unheated state.',
    provenanceHistory: 'Artisanal alluvial mining extraction in Ratnapura district; direct institutional provenance chain.',
    investmentThesis: 'Unheated blue sapphires of this size and velvety hue represent an anchor asset for institutional RWA balance sheets.',
    timeline: [
      { date: '2023-05-12', title: 'Alluvial Recovery', labOrEntity: 'Ratnapura Guild', description: 'Recovered from gravel deposit.' },
      { date: '2025-02-08', title: 'SSEF Certification', labOrEntity: 'SSEF Basel', description: 'Certified natural unheated Ceylon Sapphire.' }
    ],
    marketComparables: [
      { description: '8.80ct Ceylon Sapphire (Unheated)', salePriceUsd: 1100000, auctionHouse: 'Sotheby\'s GemVault Capital Vilnius', date: 'Nov 2024' }
    ]
  },
  {
    id: 'GR-PD-00412',
    slug: 'padparadscha-sapphire',
    name: 'Lotus Sunset Ceylon Padparadscha Sapphire',
    category: 'Padparadscha',
    tagline: 'Ultra-Rare Salmon-Pink/Orange Unheated Lotus Corundum',
    origin: 'Elahera, Sri Lanka',
    carat: 6.12,
    colorGrade: 'Padparadscha (Delicate Pinkish-Orange 50/50 Balance)',
    clarityGrade: 'Eye Clean (VVS1)',
    cutShape: 'Cushion Brilliant',
    dimensions: '12.20 x 10.45 x 5.80 mm',
    treatment: 'No Indications of Thermal Enhancement (Unheated)',
    certificationLab: 'Gübelin',
    certNumber: 'GUB-2501-8841',
    certDate: '15 January 2025',
    appraisedValuationUsd: 1180000,
    discountPriceUsd: 944000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x992810d7a4691bc31289fe8f4d92a1c0e35b7194fbc',
    smartContractTokenId: 'GR-TOKEN-004',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Named after the sacred Sinhalese lotus flower, this unheated Padparadscha exhibits the quintessential harmony of dawn pink and sunset orange.',
    gemologicalNotes: 'Trace element spectrometry shows trace iron and chromium ratios yielding ideal chromatic stability.',
    provenanceHistory: 'Acquired from an established Elahera family collection.',
    investmentThesis: 'True Padparadscha sapphires over 5 carats with balanced color ratios are among the rarest gems on earth.',
    timeline: [
      { date: '2025-01-15', title: 'Gübelin Certification', labOrEntity: 'Gübelin Lucerne', description: 'Awarded prestigious Padparadscha designation.' }
    ],
    marketComparables: [
      { description: '6.50ct Padparadscha Ring', salePriceUsd: 1350000, auctionHouse: 'Christie\'s Hong Kong', date: 'May 2024' }
    ]
  },
  {
    id: 'GR-AQ-00508',
    slug: 'aquamarine',
    name: 'Santa Maria Brazilian Aquamarine Masterpiece',
    category: 'Aquamarine',
    tagline: 'Deep Ocean Blue Beryl from Historic Santa Maria de Itabira',
    origin: 'Minas Gerais, Brazil',
    carat: 14.82,
    colorGrade: 'Intense Vivid Deep Blue (Santa Maria Grade)',
    clarityGrade: 'Flawless (FL)',
    cutShape: 'Custom Radiant / Scissor Step Cut',
    dimensions: '18.40 x 14.25 x 9.80 mm',
    treatment: 'Standard Low-Heat Stabilization',
    certificationLab: 'GIA',
    certNumber: 'GIA-2235910482',
    certDate: '03 December 2024',
    appraisedValuationUsd: 340000,
    discountPriceUsd: 272000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital International',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0xbc31289fe8f4d92a1c0e35b7194fbc2810d7a4691a',
    smartContractTokenId: 'GR-TOKEN-005',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'A colossal 14.82 carat Santa Maria aquamarine showcasing extraordinary depth of oceanic azure blue and crystalline purity.',
    gemologicalNotes: 'Exceptional dichroism with deep blue primary axis; zero internal inclusions visible under 40x magnification.',
    provenanceHistory: 'Sourced from the historic Santa Maria de Itabira mine in Minas Gerais.',
    investmentThesis: 'Authentic Santa Maria color in large flawless rough has been depleted, driving steady historical appreciation.',
    timeline: [
      { date: '2024-12-03', title: 'GIA Lab Certification', labOrEntity: 'GIA New York / Carlsbad', description: 'Graded Natural Beryl Santa Maria Color.' }
    ],
    marketComparables: [
      { description: '15.20ct Santa Maria Aquamarine', salePriceUsd: 390000, auctionHouse: 'Heritage Auctions', date: 'Oct 2024' }
    ]
  },
  {
    id: 'GR-BO-00620',
    slug: 'black-opal',
    name: 'Lightning Ridge Harlequin Black Opal',
    category: 'Opal',
    tagline: 'Solid Australian Black Opal with Full Spectrum Electric Spectral Fire',
    origin: 'Lightning Ridge, New South Wales, Australia',
    carat: 9.65,
    colorGrade: 'Body Tone N1 (Black) / Brightness B1 (Extra Brilliant)',
    clarityGrade: 'Solid Natural Opal (No Matrix Backing)',
    cutShape: 'Oval Cabochon',
    dimensions: '19.20 x 14.50 x 5.90 mm',
    treatment: 'No Treatment (Solid Natural Opal)',
    certificationLab: 'GIA',
    certNumber: 'GIA-6218904122',
    certDate: '22 October 2024',
    appraisedValuationUsd: 780000,
    discountPriceUsd: 624000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x884fbc2810d7a4691bc31289fe8f4d92a1c0e35b71',
    smartContractTokenId: 'GR-TOKEN-006',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'An extraordinary N1 black opal displaying broad harlequin flagstone patterns with intense red-on-black play of color across 360 degrees.',
    gemologicalNotes: 'Sub-microscopic silica spheres arranged in uniform cubic lattice reflecting peak wavelengths across red, violet, and emerald hues.',
    provenanceHistory: 'Mined at the legendary Coocoran field in Lightning Ridge.',
    investmentThesis: 'Black opals displaying vibrant true red fire over dark N1 body tone command the highest price per carat of all opal varieties.',
    timeline: [
      { date: '2024-10-22', title: 'GIA Australian Opal Verification', labOrEntity: 'GIA', description: 'Certified Natural Solid Black Opal.' }
    ],
    marketComparables: [
      { description: '10.10ct N1 Black Opal', salePriceUsd: 890000, auctionHouse: 'Bonhams Sydney', date: 'Nov 2024' }
    ]
  },
  {
    id: 'GR-SP-00715',
    slug: 'spinel',
    name: 'Jeddah Crimson Mahenge Neon Spinel',
    category: 'Spinel',
    tagline: 'Vibrant Neon Red-Pink Spinel from the Famed Mahenge Deposit',
    origin: 'Mahenge, Morogoro, Tanzania',
    carat: 6.90,
    colorGrade: 'Vivid Neon Pink-Red (Cobalt-Chromium Enhanced)',
    clarityGrade: 'Eye Clean (VVS1)',
    cutShape: 'Cushion Modified Brilliant',
    dimensions: '12.80 x 11.10 x 6.40 mm',
    treatment: 'Untreated (No Heat, No Clarity Treatment)',
    certificationLab: 'SSEF',
    certNumber: 'SSEF-CH-121890',
    certDate: '29 January 2025',
    appraisedValuationUsd: 520000,
    discountPriceUsd: 416000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x77194fbc2810d7a4691bc31289fe8f4d92a1c0e35b',
    smartContractTokenId: 'GR-TOKEN-007',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'An electrifying untreated neon spinel from the 2007 Mahenge discovery pocket, exhibiting high refractive fire and zero dark extinction.',
    gemologicalNotes: 'Single refractive crystal structure with trace chromium responsible for intense daylight fluorescence.',
    provenanceHistory: 'Direct discovery allocation preserved in an investment portfolio.',
    investmentThesis: 'Fine unheated spinels have seen rapid institutional adoption as a premier hard-asset alternative to rubies.',
    timeline: [
      { date: '2025-01-29', title: 'SSEF Certification', labOrEntity: 'SSEF Basel', description: 'Certified Natural Untreated Spinel.' }
    ],
    marketComparables: [
      { description: '7.20ct Mahenge Spinel', salePriceUsd: 610000, auctionHouse: 'Christie\'s GemVault Capital Vilnius', date: 'Nov 2024' }
    ]
  },
  {
    id: 'GR-PD-00802',
    slug: 'pink-diamond',
    name: 'Argyle Fancy Vivid Purplish Pink Diamond',
    category: 'Diamond',
    tagline: 'Extremely Rare Type Ia Argyle Mine Collector Diamond',
    origin: 'Argyle Diamond Mine, East Kimberley, Australia',
    carat: 2.15,
    colorGrade: 'Fancy Vivid Purplish Pink (Argyle 2P Grade)',
    clarityGrade: 'Very Slightly Included (VS1)',
    cutShape: 'Oval Modified Brilliant',
    dimensions: '8.95 x 6.40 x 4.10 mm',
    treatment: 'Natural Untreated Color Origin',
    certificationLab: 'GIA',
    certNumber: 'GIA-5192837461',
    certDate: '10 December 2024',
    appraisedValuationUsd: 4800000,
    discountPriceUsd: 3840000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security Vaults',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x55bc31289fe8f4d92a1c0e35b7194fbc2810d7a469',
    smartContractTokenId: 'GR-TOKEN-008',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Following the permanent closure of the Argyle Mine in 2020, verified Fancy Vivid Pink diamonds over 2 carats represent the absolute pinnacle of alternative hard-asset liquidity.',
    gemologicalNotes: 'Plastic deformation in the diamond carbon crystal lattice creating localized color centers of vibrant purplish pink.',
    provenanceHistory: 'Argyle Tender direct provenance laser inscription with verified chain of custody.',
    investmentThesis: 'Zero ongoing primary supply globally creates an irreproducible asset profile with unmatched scarcity value.',
    timeline: [
      { date: '2020-08-14', title: 'Argyle Mine Final Tender', labOrEntity: 'Rio Tinto Argyle', description: 'Entered into penultimate Tender catalog.' },
      { date: '2024-12-10', title: 'GIA Lab Certification', labOrEntity: 'GIA Carlsbad', description: 'Certified Natural Fancy Vivid Purplish Pink.' }
    ],
    marketComparables: [
      { description: '2.10ct Argyle Vivid Pink', salePriceUsd: 5200000, auctionHouse: 'Sotheby\'s GemVault Capital Vilnius', date: 'May 2024' }
    ]
  },
  {
    id: 'GR-AL-00918',
    slug: 'alexandrite',
    name: 'Ural Phenomenal Color-Change Alexandrite',
    category: 'Alexandrite',
    tagline: 'Emerald by Day, Ruby by Night: 100% Complete Chromatic Shift Chrysoberyl',
    origin: 'Malyshevo, Ural Mountains, Russian Federation',
    carat: 4.30,
    colorGrade: '100% Dramatic Color Change (Bluish Green to Raspberry Red)',
    clarityGrade: 'Eye Clean (VVS2)',
    cutShape: 'Cushion Brilliant',
    dimensions: '10.80 x 9.20 x 5.15 mm',
    treatment: 'Natural Untreated (No Enhancement)',
    certificationLab: 'Gübelin',
    certNumber: 'GUB-2412-7719',
    certDate: '20 December 2024',
    appraisedValuationUsd: 1650000,
    discountPriceUsd: 1320000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital International',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x44d92a1c0e35b7194fbc2810d7a4691bc31289fe8f',
    smartContractTokenId: 'GR-TOKEN-009',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Regarded as the King of Phenomenal Gemstones, this Ural Alexandrite transitions from deep teal bluish green in daylight to rich raspberry purplish red under incandescent illumination.',
    gemologicalNotes: 'Spectrophotometric analysis reveals narrow chromium absorption bands at 570nm causing balanced transmission of green and red spectrums.',
    provenanceHistory: 'Discovered in historical Ural chrysoberyl pegmatites; certified by Gübelin Gem Lab.',
    investmentThesis: 'Ural alexandrites over 3 carats with 100% color transition and high clarity are virtually unobtainable on modern spot markets.',
    timeline: [
      { date: '2024-12-20', title: 'Gübelin Color-Change Special Report', labOrEntity: 'Gübelin Lucerne', description: 'Awarded 100% Complete Color Shift designation.' }
    ],
    marketComparables: [
      { description: '4.15ct Russian Alexandrite', salePriceUsd: 1780000, auctionHouse: 'Christie\'s New York', date: 'Dec 2024' }
    ]
  },
  {
    id: 'GR-GC-01044',
    slug: 'garnet-collection',
    name: 'Imperial Tsavorite & Demantoid Master Collection',
    category: 'Garnet',
    tagline: 'Pair of Exceptional Green Garnet Specimens: Merelani Tsavorite & Ural Demantoid',
    origin: 'Tsavo (Kenya) & Karkodino (Russia)',
    carat: 12.50,
    colorGrade: 'Intense Electric Forest Green (High Dispersion)',
    clarityGrade: 'Flawless to Eye Clean (Horsetail Inclusion in Demantoid)',
    cutShape: 'Matching Cushion Step Cuts',
    dimensions: '14.00 x 11.50 x 7.20 mm (Tsavorite 8.20ct + Demantoid 4.30ct)',
    treatment: 'Completely Natural Untreated',
    certificationLab: 'SSEF',
    certNumber: 'SSEF-CH-122401',
    certDate: '14 January 2025',
    appraisedValuationUsd: 490000,
    discountPriceUsd: 392000,
    vaultLocation: 'GemVault Capital Vilnius secure custody facility',
    custodian: 'UAB GemVault Capital High Security',
    insuranceProvider: 'Lloyd\'s of London',
    porVerificationStatus: 'Verified 100%',
    merkleLeafHash: '0x2289fe8f4d92a1c0e35b7194fbc2810d7a4691bc31',
    smartContractTokenId: 'GR-TOKEN-010',
    tokenStandard: 'ERC-3643',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'A premier curated pairing of the two most prized green garnets in mineralogy: an untreated 8.20ct Tsavorite and a 4.30ct Demantoid featuring diagnostic golden chrysotile horsetail inclusions.',
    gemologicalNotes: 'High dispersion refractive index (1.89) in Demantoid exceeding diamond dispersion (0.057 vs 0.044), giving unparalleled colored scintillation.',
    provenanceHistory: 'Assembled by an Idar-Oberstein master gem collector over two decades.',
    investmentThesis: 'Green garnets require no heat treatment and are 1,000 times rarer in nature than emeralds of equivalent carat size.',
    timeline: [
      { date: '2025-01-14', title: 'SSEF Master Pair Report', labOrEntity: 'SSEF Basel', description: 'Certified Natural Grossular and Andradite Garnets.' }
    ],
    marketComparables: [
      { description: '8.50ct Tsavorite Solitaire', salePriceUsd: 380000, auctionHouse: 'Bonhams London', date: 'Sep 2024' }
    ]
  }
];

const createNaturalRoughGemstone = (
  id: string,
  slug: string,
  name: string,
  category: CanonicalGemstone['category'],
  origin: string,
  colorGrade: string,
  folder: string,
  accent: string
): CanonicalGemstone => ({
  id,
  slug,
  name,
  category,
  tagline: `Natural rough ${name} selected for character, color, and provenance.`,
  origin,
  carat: 1,
  colorGrade,
  clarityGrade: 'Natural rough specimen',
  cutShape: 'Rough / Uncut',
  dimensions: 'Individual specimen dimensions recorded in passport',
  treatment: 'Natural Untreated',
  certificationLab: 'GIA',
  certNumber: `${id}-CERT`,
  certDate: '2026-01-15',
  appraisedValuationUsd: 100000,
  discountPriceUsd: 80000,
  vaultLocation: 'GemReserve secure custody facility',
  custodian: 'GemReserve Institutional Custody',
  insuranceProvider: 'Lloyd\'s of London Underwriters',
  porVerificationStatus: 'Active',
  merkleLeafHash: `0x${id.toLowerCase().replace(/[^a-z0-9]/g, '').padEnd(40, '0').slice(0, 40)}`,
  smartContractTokenId: `GR-${id}`,
  tokenStandard: 'ERC-3643',
  imageUrl: `/${folder}/hero/desktop-3840x2160.png`,
  galleryImages: [`/${folder}/imagery/about-rough-lineup.png`, `/${folder}/imagery/custody-vault-with-rough-stones.png`],
  description: `A natural rough ${name} specimen held as a tangible reserve asset, with its source, identity, and custody history documented for transparent ownership.`,
  gemologicalNotes: `The specimen preserves its natural rough form for inspection and provenance-led collection building.`,
  provenanceHistory: `Sourced from ${origin} and placed into documented institutional custody.`,
  investmentThesis: `Natural rough material offers direct exposure to scarce geological supply and collector demand.`,
  timeline: [{ date: '2026-01-15', title: 'Reserve Intake', labOrEntity: 'GemReserve Custody', description: 'Natural rough specimen registered for the reserve.' }],
  marketComparables: [{ description: `Natural rough ${name}`, salePriceUsd: 100000, auctionHouse: 'GemReserve Reference Market', date: '2026' }]
});

const createPolishedGemstone = (id: string, slug: string, name: string, category: CanonicalGemstone['category'], origin: string, colorGrade: string, folder: string): CanonicalGemstone => ({
  ...createNaturalRoughGemstone(id, slug, name, category, origin, colorGrade, folder, '#ffffff'),
  tagline: `Exceptional natural ${name} selected for color, clarity, and enduring value.`,
  cutShape: 'Precision Faceted Cut',
  treatment: 'Natural Untreated',
  description: `A fine natural ${name} specimen presented as a tangible reserve asset, with documented provenance, independent verification, and secure institutional custody.`,
  gemologicalNotes: `Selected for its distinctive color, clarity, and optical character, then documented for transparent ownership.`,
  galleryImages: [`/${folder}/imagery/about-gem-lineup.png`, `/${folder}/imagery/custody-vault-and-gems.png`]
});

CANONICAL_GEMSTONES.push(
  createNaturalRoughGemstone('GR-CH-01101', 'charoite', 'Charoite', 'Opal', 'Chara River, Siberia, Russia', 'Violet with natural chatoyant pattern', 'natural-raw-charoite', '#BD70E7'),
  createNaturalRoughGemstone('GR-CR-01102', 'chrysoprase', 'Chrysoprase', 'Opal', 'Queensland, Australia', 'Apple green', 'natural-rough-chrysoprase', '#56D89A'),
  createNaturalRoughGemstone('GR-JD-01103', 'italian-jade', 'Italian Jade', 'Opal', 'Piedmont, Italy', 'Deep green', 'natural-rough-italian-jade', '#78C930'),
  createNaturalRoughGemstone('GR-JS-01104', 'jasper', 'Jasper', 'Opal', 'Madagascar', 'Earth red and ochre', 'natural-rough-jasper', '#D8784A'),
  createNaturalRoughGemstone('GR-PC-01105', 'natural-rough-peridot', 'Natural Rough Peridot', 'Alexandrite', 'Arizona, United States', 'Lime green', 'natural-rough-peridot', '#A8D83A'),
  createNaturalRoughGemstone('GR-RC-01106', 'natural-rough-ruby-c-quality', 'Natural Rough Ruby C Quality', 'Ruby', 'Mozambique', 'Deep red with natural inclusions', 'natural-rough-ruby-c-quality', '#D21E33'),
  createNaturalRoughGemstone('GR-RT-01107', 'natural-rough-ruby-trapiche', 'Natural Rough Ruby Trapiche', 'Ruby', 'Muzo, Colombia', 'Red with trapiche pattern', 'natural-rough-ruby-trapiche', '#F02D4A'),
  createNaturalRoughGemstone('GR-RQ-01108', 'rutilated-quartz', 'Rutilated Quartz', 'Amethyst', 'Minas Gerais, Brazil', 'Clear quartz with golden rutile', 'natural-rough-rutilated-quartz', '#C99A48'),
  createNaturalRoughGemstone('GR-TM-01109', 'natural-rough-tourmaline', 'Natural Rough Tourmaline', 'Alexandrite', 'Minas Gerais, Brazil', 'Green tourmaline', 'natural-rough-tourmaline', '#63C945'),
  createNaturalRoughGemstone('GR-AQ-01110', 'natural-rough-aquamarine', 'Natural Rough Aquamarine', 'Aquamarine', 'Minas Gerais, Brazil', 'Pale blue beryl', 'natural-rough-aquamarine', '#65D8EE'),
  createNaturalRoughGemstone('GR-EM-01111', 'natural-rough-emerald', 'Natural Rough Emerald', 'Emerald', 'Zambia', 'Natural green', 'natural-rough-emerald', '#25D48A'),
  createNaturalRoughGemstone('GR-RB-01112', 'natural-rough-ruby', 'Natural Rough Ruby', 'Ruby', 'Mozambique', 'Natural red corundum', 'natural-rough-ruby', '#F22845')
);

CANONICAL_GEMSTONES.push(
  createPolishedGemstone('GR-PE-01201', 'peridot', 'Peridot', 'Alexandrite', 'Arizona, United States', 'Vivid lime green', 'peridot'),
  createPolishedGemstone('GR-TM-01202', 'tourmaline', 'Tourmaline', 'Alexandrite', 'Minas Gerais, Brazil', 'Deep green to verdant pink', 'tourmaline')
);

export const NATURAL_ROUGH_PROGRAM_SLUGS = [
  'charoite', 'alexandrite', 'natural-rough-aquamarine', 'chrysoprase', 'natural-rough-emerald',
  'italian-jade', 'jasper', 'natural-rough-peridot', 'natural-rough-ruby-c-quality',
  'natural-rough-ruby-trapiche', 'natural-rough-ruby', 'rutilated-quartz', 'natural-rough-tourmaline'
];

export const CORPORATE_DEVELOPMENT_MILESTONES = [
  { area: 'Corporate & Legal', title: 'Lithuanian AG DLT Legal Structuring', status: 'Completed', date: 'Q4 2024', desc: 'Alignment with Lithuanian and European Union digital-asset requirements article 973c ledger-based security frameworks.' },
  { area: 'Custodial Network', title: 'Vilnius secure custody facility Agreements', status: 'Completed', date: 'Q4 2024', desc: 'Secured high-security segregated depository contracts with UAB GemVault Capital & UAB GemVault Capital.' },
  { area: 'Laboratory Verification', title: 'SSEF & Gübelin Protocol Ingestion', status: 'Completed', date: 'Q1 2025', desc: 'Direct digital certificate verification pipelines established in Basel & Lucerne.' },
  { area: 'Oracle Technology', title: 'Chainlink Proof of Reserves Integration', status: 'Completed', date: 'Q1 2025', desc: 'Real-time cryptographic Merkle leaf attestation smart contracts deployed on testnet.' },
  { area: 'Asset Onboarding', title: 'First 10 Masterpiece Gemstone Depository Ingestion', status: 'In Progress', date: 'Q2 2025', desc: 'Vaulting initial $14.2M reference gemstone reserve cohort in GemVault Capital Vilnius secure custody facility.' },
  { area: 'Early Participation', title: '20% Pre-Launch Allocation Tranche Opening', status: 'In Progress', date: 'Q2 2025', desc: 'Opening whitelisted KYC/KYB registration for early accredited participants.' },
  { area: 'Tokenization Engine', title: 'ERC-3643 Permissioned Token Mainnet Launch', status: 'Planned', date: 'Q3 2025', desc: 'Compliant on-chain asset registry minting with transfer identity controls.' },
  { area: 'Secondary Trading & DeFi', title: 'Institutional Liquidity & Lending Integrations', status: 'Planned', date: 'Q4 2025', desc: 'Permissioned collateralized borrowing against verified gemstone digital passports.' }
];

export const RESTRICTED_JURISDICTIONS = [
  { country: 'United States', code: 'US', status: 'Restricted (Retail)', reason: 'Pre-launch registration only; Regulation S & accredited verification required for institutional tranches.' },
  { country: 'North Korea (DPRK)', code: 'KP', status: 'Prohibited', reason: 'Comprehensive international sanctions & FATF blacklist.' },
  { country: 'Iran', code: 'IR', status: 'Prohibited', reason: 'FATF high-risk jurisdiction sanctions.' },
  { country: 'Syria', code: 'SY', status: 'Prohibited', reason: 'Lithuanian SECO and international trade sanctions.' },
  { country: 'Cuba', code: 'CU', status: 'Prohibited', reason: 'OFAC & international trade embargo.' },
  { country: 'Crimea, Donetsk & Luhansk Regions', code: 'UA-CR', status: 'Prohibited', reason: 'Sanctioned conflict zones.' }
];
