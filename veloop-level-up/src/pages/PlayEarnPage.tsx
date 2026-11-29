import React from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import GamesCenter from '../components/game/GamesCenter';

export const PlayEarnPage: React.FC = () => {
  return (
    <div className="play-earn-page">
      <DisclaimerBanner />
      <GamesCenter />
    </div>
  );
};

export default PlayEarnPage;
