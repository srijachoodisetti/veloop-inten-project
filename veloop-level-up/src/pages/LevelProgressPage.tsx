import React, { useState } from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import LevelHeader from '../components/level/LevelHeader';
import LevelHeroCard from '../components/level/LevelHeroCard';
import NextLevelPreviewCard from '../components/level/NextLevelPreviewCard';
import TierGrid from '../components/level/TierGrid';
import ProgressionJourneyTimeline from '../components/level/ProgressionJourneyTimeline';
import TierBenefitsSection from '../components/level/TierBenefitsSection';
import TierDetailModal from '../components/level/TierDetailModal';
import type { PremiumTier } from '../data/premiumTiersData';
import '../components/level/levelPage.css';

export const LevelProgressPage: React.FC = () => {
  const [inspectedTier, setInspectedTier] = useState<PremiumTier | null>(null);

  return (
    <div className="level-progress-page pb-5">
      {/* 1. System Compliance Disclaimer */}
      <DisclaimerBanner />

      {/* 2. Section A: Page Heading & Meta Status */}
      <LevelHeader />

      {/* 3. Section B: Current Membership Hero Section */}
      <LevelHeroCard />

      {/* 4. Section C: Next Level Preview & Unlock Teaser */}
      <NextLevelPreviewCard />

      {/* 5. Section F: Progression Journey Timeline */}
      <ProgressionJourneyTimeline onSelectTier={(tier) => setInspectedTier(tier)} />

      {/* 6. Section D: All Eight Progression Tiers Grid */}
      <TierGrid onSelectTier={(tier) => setInspectedTier(tier)} />

      {/* 7. Section E: Tier Privileges & Rewards Matrix */}
      <TierBenefitsSection />

      {/* 8. Interactive Tier Details Inspection Modal */}
      {inspectedTier && (
        <TierDetailModal
          tier={inspectedTier}
          onClose={() => setInspectedTier(null)}
        />
      )}
    </div>
  );
};

export default LevelProgressPage;
