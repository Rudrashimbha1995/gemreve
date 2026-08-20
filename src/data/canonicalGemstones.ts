export interface CanonicalGemstone {
  id: string;
  slug: string;
  name: string;
  category: 'Ruby' | 'Emerald' | 'Sapphire' | 'Padparadscha' | 'Opal' | 'Spinel' | 'Diamond' | 'Alexandrite' | 'Aquamarine' | 'Garnet';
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
