import React, { useState } from 'react';
import { useXP } from '../../hooks/useXP';
import { PREMIUM_TIERS, getTierStatus } from '../../data/premiumTiersData';
import {
  TbCoins,
  TbTrendingUp,
  TbDeviceGamepad2,
  TbShieldCheck,
  TbSparkles,
  TbCheck,
  TbLock,
} from 'react-icons/tb';

type CategoryKey = 'tokens' | 'multipliers' | 'games' | 'privileges';

export const TierBenefitsSection: React.FC = () => {
  const { level: userLevel } = useXP();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('tokens');

  return (
    <div className="tier-benefits-section veloop-card p-4 p-md-5 mb-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <TbSparkles size={22} className="text-gold" />
            <h3 className="text-white fw-bold mb-0">Tier Benefits & Privilege Matrix</h3>
          </div>
          <p className="text-secondary small mb-0">
            Compare verified fintech rewards, automated token bonuses, and game privileges across all 8 tiers.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap align-items-center gap-1.5 p-1 bg-surface border border-subtle rounded-pill">
          <button
            type="button"
            className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold small d-flex align-items-center gap-1.5 transition-all ${
              activeCategory === 'tokens' ? 'btn-warning text-dark' : 'text-secondary'
            }`}
            onClick={() => setActiveCategory('tokens')}
            style={{ fontSize: '0.74rem' }}
          >
            <TbCoins size={14} /> VEs Token Grants
          </button>
          <button
            type="button"
            className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold small d-flex align-items-center gap-1.5 transition-all ${
              activeCategory === 'multipliers' ? 'btn-warning text-dark' : 'text-secondary'
            }`}
            onClick={() => setActiveCategory('multipliers')}
            style={{ fontSize: '0.74rem' }}
          >
            <TbTrendingUp size={14} /> XP Multipliers
          </button>
          <button
            type="button"
            className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold small d-flex align-items-center gap-1.5 transition-all ${
              activeCategory === 'games' ? 'btn-warning text-dark' : 'text-secondary'
            }`}
            onClick={() => setActiveCategory('games')}
            style={{ fontSize: '0.74rem' }}
          >
            <TbDeviceGamepad2 size={14} /> Arcade & Runners
          </button>
          <button
            type="button"
            className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold small d-flex align-items-center gap-1.5 transition-all ${
              activeCategory === 'privileges' ? 'btn-warning text-dark' : 'text-secondary'
            }`}
            onClick={() => setActiveCategory('privileges')}
            style={{ fontSize: '0.74rem' }}
          >
            <TbShieldCheck size={14} /> VIP Privileges
          </button>
        </div>
      </div>

      {/* Dynamic Category Card Grid */}
      <div className="row g-3">
        {PREMIUM_TIERS.map((tier) => {
          const status = getTierStatus(tier.level, userLevel);
          const isCurrent = status === 'current';
          const isCompleted = status === 'completed';

          return (
            <div key={tier.level} className="col-12 col-sm-6 col-lg-3">
              <div
                className={`benefit-spec-card ${
                  isCurrent
                    ? 'border-warning'
                    : isCompleted
                    ? 'border-success-subtle'
                    : 'border-subtle'
                }`}
                style={{
                  background: isCurrent ? 'rgba(245, 184, 61, 0.05)' : undefined,
                }}
              >
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span
                    className="badge rounded-pill px-2 py-0.5 text-uppercase fw-bold"
                    style={{
                      fontSize: '0.64rem',
                      background: tier.gradient.secondary,
                      color: tier.gradient.accent,
                    }}
                  >
                    Level {tier.level}
                  </span>

                  <span
                    className="small d-flex align-items-center gap-1"
                    style={{
                      fontSize: '0.7rem',
                      color: isCurrent ? '#f5b83d' : isCompleted ? '#10b981' : '#64748b',
                    }}
                  >
                    {isCurrent ? 'Current' : isCompleted ? <TbCheck size={12} /> : <TbLock size={12} />}
                  </span>
                </div>

                <h6 className="text-white fw-bold mb-1" style={{ fontSize: '0.88rem' }}>
                  {tier.name}
                </h6>
                <span className="small text-muted d-block mb-3" style={{ fontSize: '0.68rem' }}>
                  {tier.finishName}
                </span>

                {/* Specific Category Content */}
                {activeCategory === 'tokens' && (
                  <div>
                    <span className="text-gold fw-bold h5 d-block mb-1">+{tier.rewardValue}</span>
                    <p className="text-secondary small mb-2" style={{ fontSize: '0.72rem', lineHeight: 1.4 }}>
                      Automated deposit upon reaching {tier.requiredXP.toLocaleString()} verified XP.
                    </p>
                    <span className="badge bg-surface border border-subtle text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
                      {tier.vesBonus} Total Tokens
                    </span>
                  </div>
                )}

                {activeCategory === 'multipliers' && (
                  <div>
                    <span className="text-info fw-bold h5 d-block mb-1">{tier.multiplier}</span>
                    <p className="text-secondary small mb-2" style={{ fontSize: '0.72rem', lineHeight: 1.4 }}>
                      {tier.multiplierNumeric >= 2.0
                        ? 'Permanent double earning velocity active on all modes.'
                        : `Boosts XP acquisition rate to ${tier.multiplierNumeric}x across activities.`}
                    </p>
                    <span className="badge bg-surface border border-subtle text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
                      +{Math.round((tier.multiplierNumeric - 1) * 100)}% Boost
                    </span>
                  </div>
                )}

                {activeCategory === 'games' && (
                  <div>
                    <span className="text-warning fw-bold small d-block mb-1">
                      {tier.gameUnlocks[0]}
                    </span>
                    <p className="text-secondary small mb-2" style={{ fontSize: '0.72rem', lineHeight: 1.4 }}>
                      {tier.level >= 7
                        ? 'Includes High-Tier 3D Runner Games (Temple & Quantum).'
                        : 'Full access to daily arcade reflex and memory challenges.'}
                    </p>
                    <span className="badge bg-surface border border-subtle text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
                      {tier.gameUnlocks.length} Modes Accessible
                    </span>
                  </div>
                )}

                {activeCategory === 'privileges' && (
                  <div>
                    <span className="text-white fw-bold small d-block mb-1">
                      {tier.exclusiveUnlock}
                    </span>
                    <p className="text-secondary small mb-2" style={{ fontSize: '0.72rem', lineHeight: 1.4 }}>
                      {tier.keyPerks[1] || 'Dedicated membership services.'}
                    </p>
                    <span className="badge bg-surface border border-subtle text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
                      {tier.subtitle}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TierBenefitsSection;
