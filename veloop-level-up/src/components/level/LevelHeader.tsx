import React from 'react';
import { useXP } from '../../hooks/useXP';
import { getTierByLevel } from '../../data/premiumTiersData';
import {
  TbShieldCheck,
  TbCoins,
  TbSparkles,
  TbTrendingUp,
} from 'react-icons/tb';

export const LevelHeader: React.FC = () => {
  const { level: userLevel, veBalance, customerProfile } = useXP();
  const currentTier = getTierByLevel(userLevel);

  return (
    <div className="level-page-header mb-4">
      {/* Top Meta Chips */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div className="d-flex flex-wrap align-items-center gap-2">
          {/* Refined Membership Status Indicator */}
          <div className="level-status-pill px-3 py-1.5 rounded-pill d-inline-flex align-items-center gap-2">
            <span
              className="rounded-circle d-inline-block"
              style={{
                width: 8,
                height: 8,
                background: currentTier.gradient.primary,
                boxShadow: `0 0 8px ${currentTier.gradient.primary}`,
              }}
            />
            <span
              className="fw-bold small text-uppercase tracking-wider"
              style={{ fontSize: '0.74rem', color: currentTier.gradient.text }}
            >
              {currentTier.name} • Level {userLevel}
            </span>
          </div>

          <div className="badge rounded-pill bg-surface border border-subtle text-secondary px-3 py-1.5 small d-inline-flex align-items-center gap-1.5">
            <TbShieldCheck size={14} className="text-info" />
            <span>ID: {customerProfile.memberId || 'VEL-MEMBER'}</span>
          </div>

          <div className="badge rounded-pill bg-surface border border-subtle text-secondary px-3 py-1.5 small d-none d-sm-inline-flex align-items-center gap-1.5">
            <TbSparkles size={14} className="text-gold" />
            <span>8 Tiers Defined</span>
          </div>
        </div>

        {/* Live Balance / Multiplier Pill */}
        <div className="d-flex align-items-center gap-2">
          <div className="badge rounded-pill bg-surface border border-subtle px-3 py-1.5 text-white small d-flex align-items-center gap-2">
            <TbCoins size={15} className="text-gold" />
            <span>
              <strong className="text-gold">{veBalance.toLocaleString()}</strong> VEs Vault
            </span>
          </div>

          <div className="badge rounded-pill bg-warning-subtle text-warning border border-warning px-3 py-1.5 small d-flex align-items-center gap-1.5 fw-bold">
            <TbTrendingUp size={15} />
            <span>{currentTier.multiplier}</span>
          </div>
        </div>
      </div>

      {/* Main Page Title & Fintech Subtitle */}
      <h1 className="text-white fw-bold display-6 mb-2">Level Progression</h1>
      <p className="text-secondary fs-6 mb-0" style={{ maxWidth: '780px', lineHeight: 1.6 }}>
        Advance through 8 institutional membership tiers by earning verified XP from daily tasks, learning modules,
        and interactive challenges. Unlock automated token grants, accelerated multipliers, and exclusive fintech privileges.
      </p>
    </div>
  );
};

export default LevelHeader;
