export type GemstoneType = 
  | 'Ruby' 
  | 'Emerald' 
  | 'Sapphire' 
  | 'Diamond' 
  | 'Spinel' 
  | 'Aquamarine' 
  | 'Tourmaline' 
  | 'Charoite' 
  | 'Jasper' 
  | 'Peridot' 
  | 'Chrysoprase' 
  | 'Trapiche Ruby';

export type VaultLocation = 
  | 'GemVault Capital Vilnius secure custody facility, Lithuania' 
  | 'GemVault Capital Vilnius secure custody facility, Lithuania' 
  | 'UAB GemVault Capital Singapore' 
  | 'Brinks London High-Security Vault';

export type CertificationLab = 'SSEF' | 'Gübelin' | 'GIA' | 'GRS' | 'AGL';

export interface GemstoneAsset {
  id: string;
  name: string;
  category: GemstoneType;
  variety?: string;
  carat: number;
  cut: string;
  colorGrade: string;
  clarity: string;
  origin: string;
  dimensions: string;
  treatment: 'Unheated / No Indications of Treatment' | 'Minor Oil' | 'None' | 'Natural Untreated';
  estimatedValueUsd: number;
  tokenPriceUsd: number;
  discountPriceUsd?: number; // with 20% early investor discount
  tokenSymbol: string;
  tokenId: string;
  contractAddress: string;
  merkleLeafHash: string;
  vaultLocation: VaultLocation;
  vaultDepositBox: string;
  custodian: 'UAB GemVault Capital International' | 'UAB GemVault Capital' | 'Brinks Precious Metals';
  insuranceProvider: 'Lloyd\'s of London (100% Full Replacement)';
  certificationLab: CertificationLab;
  certNumber: string;
  certDate: string;
  imageUrl: string;
  heroBadge?: string;
  featured?: boolean;
  status: 'Vaulted & Verified' | 'Available for Tokenization' | 'Reserved' | 'Redeemed';
  spectralHash: string;
  laserInscription: string;
  description: string;
  historicalSignificance?: string;
}

export interface ProofOfReserveAudit {
  auditId: string;
  reportDate: string;
  auditor: string;
  vaultLocation: string;
  totalAssetsVaulted: number;
  totalValueUsd: number;
  merkleRootHash: string;
  onChainTxHash: string;
  chainlinkOracleContract: string;
  verificationStatus: '100% Matched & Cryptographically Verified';
  pdfDownloadUrl?: string;
}

export interface RedemptionRequest {
  id: string;
  tokenId: string;
  gemstoneName: string;
  requestedDate: string;
  status: 'AML Review' | 'NFT Escrowed' | 'Customs & Logistics' | 'Armored Transit' | 'Delivered';
  destinationCountry: string;
  courier: string;
  trackingNumber: string;
  insuranceValuation: number;
}
