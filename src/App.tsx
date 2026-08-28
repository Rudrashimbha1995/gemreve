import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ReferencePage, referencePages } from './pages/ReferencePage';
import { DiscountMethodologyPage } from './pages/DiscountMethodologyPage';
import { PlatformPage } from './pages/PlatformPage';
import { AssetsPage } from './pages/AssetsPage';
import { ParticipationPage } from './pages/ParticipationPage';
import { BusinessPage } from './pages/BusinessPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { CompanyPage } from './pages/CompanyPage';
import { PortalPage } from './pages/PortalPage';
import { ContactPage } from './pages/ContactPage';
import { CanonicalHtmlPage } from './pages/CanonicalHtmlPage';

// Modals
import { WaitlistModal } from './components/Modals/WaitlistModal';
import { AssetPassportModal } from './components/Modals/AssetPassportModal';
import { RedemptionModal } from './components/Modals/RedemptionModal';
import { DiscountCalculatorModal } from './components/Modals/DiscountCalculatorModal';
import { MerkleVerifierModal } from './components/Modals/MerkleVerifierModal';
import { WalletModal } from './components/Modals/WalletModal';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';

// Canonical Data & Types
import { CanonicalGemstone, CANONICAL_GEMSTONES } from './data/canonicalGemstones';
import { GemstoneAsset } from './types';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  // Modal states
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isVerifierOpen, setIsVerifierOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [inspectedAsset, setInspectedAsset] = useState<GemstoneAsset | null>(null);
  const [redemptionAsset, setRedemptionAsset] = useState<GemstoneAsset | null>(null);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const handleNavigate = (route: string) => {
    setCurrentRoute(route === '/assets/explore' ? '/assets/programs' : route);
  };

  const handleInitiateRedemption = (gemstone: CanonicalGemstone) => {
    // Map canonical gemstone to modal asset structure
    const mapped: GemstoneAsset = {
      id: gemstone.id,
      name: gemstone.name,
      category: (gemstone.category === 'Padparadscha' ? 'Sapphire' : gemstone.category === 'Alexandrite' ? 'Ruby' : gemstone.category === 'Opal' ? 'Diamond' : gemstone.category === 'Garnet' ? 'Ruby' : gemstone.category) as any,
      variety: gemstone.category,
      carat: gemstone.carat,
      cut: gemstone.cutShape,
      colorGrade: gemstone.colorGrade,
      clarity: gemstone.clarityGrade,
      origin: gemstone.origin,
      dimensions: gemstone.dimensions,
      treatment: 'Unheated / No Indications of Treatment',
      estimatedValueUsd: gemstone.appraisedValuationUsd,
      tokenPriceUsd: gemstone.appraisedValuationUsd,
      discountPriceUsd: gemstone.discountPriceUsd,
      tokenSymbol: `GEM-${gemstone.id}`,
      tokenId: gemstone.smartContractTokenId,
      contractAddress: '0x38F0a887b2A3C41763131718F3B087094b8eC364',
      merkleLeafHash: gemstone.merkleLeafHash,
      vaultLocation: (gemstone.vaultLocation.includes('GemVault Capital Vilnius') ? 'GemVault Capital Vilnius secure custody facility, Lithuania' : 'GemVault Capital Vilnius secure custody facility, Lithuania'),
      vaultDepositBox: 'Lithuanian Depository Safe Box #771',
      custodian: (gemstone.custodian.includes('Malca') ? 'UAB GemVault Capital' : 'UAB GemVault Capital International'),
      insuranceProvider: "Lloyd's of London (100% Full Replacement)",
      certificationLab: gemstone.certificationLab as any,
      certNumber: gemstone.certNumber,
      certDate: gemstone.certDate,
      imageUrl: gemstone.imageUrl,
      status: 'Vaulted & Verified',
      spectralHash: gemstone.merkleLeafHash,
      laserInscription: `SSEF-${gemstone.id}`,
      description: gemstone.description,
      historicalSignificance: gemstone.provenanceHistory
    };
    setRedemptionAsset(mapped);
  };

  // Determine which page to render based on currentRoute
  const renderCurrentPage = () => {
    if (currentRoute === '/platform/how-it-works') {
      return (
        <CanonicalHtmlPage
          source="/How%20GemReserve.io%20Works.html"
          title="GemReserve.io - How It Works"
        />
      );
    }

    if (currentRoute === '/participation/acquisition') {
      return (
        <CanonicalHtmlPage
          source="/How%20Token%20Acquisition.html"
          title="How Token Acquisition Will Work - GemReserve.io"
        />
      );
    }

    if (currentRoute === '/resources/presentation') {
      return (
        <CanonicalHtmlPage
          source="/INVESTOR%20PRESENTATION.html"
          title="Investor Presentation - GemReserve.io"
        />
      );
    }

    if (currentRoute === '/company/contact') {
      return (
        <ContactPage
          key={currentRoute}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
        />
      );
    }

    if (currentRoute === '/participation/discount-methodology') {
      return (
        <DiscountMethodologyPage
          key={currentRoute}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
        />
      );
    }

    if (currentRoute === '/platform/custody') {
      return (
        <PlatformPage
          key={currentRoute}
          currentSubroute="custody"
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onOpenVerifier={() => setIsVerifierOpen(true)}
        />
      );
    }

    const referencePage = referencePages[currentRoute];
    if (referencePage) {
      return (
        <ReferencePage
          key={currentRoute}
          page={referencePage}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenVerifier={() => setIsVerifierOpen(true)}
        />
      );
    }

    if (currentRoute === '/' || currentRoute === '') {
      return (
        <HomePage
          key={currentRoute}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onOpenVerifier={() => setIsVerifierOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/platform') || currentRoute === '/how-it-works' || currentRoute === '/technology') {
      const sub = currentRoute === '/how-it-works' ? 'how-it-works' : currentRoute === '/technology' ? 'technology' : (currentRoute.replace('/platform/', '').replace('/platform', '') || 'how-it-works');
      return (
        <PlatformPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onOpenVerifier={() => setIsVerifierOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/assets')) {
      const requestedSubroute = currentRoute.replace('/assets/', '').replace('/assets', '') || 'programs';
      return (
        <AssetsPage
          key={currentRoute}
          currentSubroute={requestedSubroute}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onOpenVerifier={() => setIsVerifierOpen(true)}
          onInitiateRedemption={handleInitiateRedemption}
        />
      );
    }

    if (currentRoute.startsWith('/participation') || currentRoute.startsWith('/investors')) {
      const sub = currentRoute.replace('/participation/', '').replace('/participation', '').replace('/investors/', '').replace('/investors', '') || 'program';
      return (
        <ParticipationPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/business') || currentRoute.startsWith('/enterprise')) {
      const sub = currentRoute.replace('/business/', '').replace('/business', '').replace('/enterprise/', '').replace('/enterprise', '') || 'owners';
      return (
        <BusinessPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/resources')) {
      const sub = currentRoute.replace('/resources/', '').replace('/resources', '') || 'hub';
      return (
        <ResourcesPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/company')) {
      const sub = currentRoute.replace('/company/', '').replace('/company', '') || 'about';
      return (
        <CompanyPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
        />
      );
    }

    if (currentRoute.startsWith('/portal')) {
      const sub = currentRoute.replace('/portal/', '').replace('/portal', '') || 'participant';
      return (
        <PortalPage
          key={currentRoute}
          currentSubroute={sub}
          onNavigate={handleNavigate}
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenWallet={() => setIsWalletOpen(true)}
          walletAddress={walletAddress}
        />
      );
    }

    return (
      <HomePage
        key={currentRoute}
        onNavigate={handleNavigate}
        onOpenWaitlist={() => setIsWaitlistOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenVerifier={() => setIsVerifierOpen(true)}
      />
    );
  };

  return (
    <div className={`min-h-screen flex flex-col bg-black text-slate-100 selection:bg-[#E5B54E]/30 selection:text-[#F3E0A3] ${currentRoute === '/' ? 'home-active' : ''}`}>
      
      {/* Main Luxury Navbar */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenWaitlist={() => setIsWaitlistOpen(true)}
        onOpenWallet={() => setIsWalletOpen(true)}
        walletAddress={walletAddress}
      />

      {/* Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Lithuanian Luxury Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenWaitlist={() => setIsWaitlistOpen(true)}
      />

      {/* MODALS */}
      <WaitlistModal
        isOpen={isWaitlistOpen}
        onClose={() => setIsWaitlistOpen(false)}
      />

      <AssetPassportModal
        asset={inspectedAsset}
        isOpen={inspectedAsset !== null}
        onClose={() => setInspectedAsset(null)}
        onInitiateRedemption={(asset) => {
          setInspectedAsset(null);
          setRedemptionAsset(asset);
        }}
      />

      <RedemptionModal
        asset={redemptionAsset}
        isOpen={redemptionAsset !== null}
        onClose={() => setRedemptionAsset(null)}
      />

      <DiscountCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onOpenWaitlist={() => setIsWaitlistOpen(true)}
      />

      <MerkleVerifierModal
        isOpen={isVerifierOpen}
        onClose={() => setIsVerifierOpen(false)}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
        onConnectWallet={(addr) => setWalletAddress(addr || null)}
        currentAddress={walletAddress}
      />

      {/* Floating Cookie Preferences Banner */}
      <CookiePreferencesModal />

    </div>
  );
}
