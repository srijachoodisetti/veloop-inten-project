import React from 'react';
import { useXP } from '../../hooks/useXP';
import {
  PREMIUM_TIERS,
  getTierStatus,
  type PremiumTier,
} from '../../data/premiumTiersData';
import LevelBadge from '../common/LevelBadge';
import {
  TbCircleCheck,
  TbLock,
  TbTrendingUp,
  TbCoins,
  TbSparkles,
  TbInfoCircle,
  TbCheck,
} from 'react-icons/tb';

interface TierGridProps {
  onSelectTier: (tier: PremiumTier) => void;
}

export const TierGrid: React.FC<TierGridProps> = ({ onSelectTier }) => {
  const { level: userLevel } = useXP();

  return (
    <div className="tier-grid-section mb-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h3 className="text-white fw-bold mb-0">All 8 Progression Tiers</h3>
            <span className="badge rounded-pill bg-warning-subtle text-warning border border-warning px-2.5 py-0.5 small fw-semibold">
              Full Tier Hierarchy
            </span>
          </div>
          <p className="text-secondary small mb-0">
            Explore the 8 institutional membership ranks, their metallic emblems, milestone grants, and exclusive perks.
          </p>
        </div>

        {/* Legend */}
        <div className="d-flex flex-wrap align-items-center gap-3">
          <div className="d-flex align-items-center gap-1.5 small text-secondary">
            <span className="rounded-circle d-inline-block bg-success" style={{ width: 8, height: 8 }} />
            Completed
          </div>
          <div className="d-flex align-items-center gap-1.5 small text-secondary">
            <span
              className="rounded-circle d-inline-block bg-warning"
              style={{ width: 8, height: 8, boxShadow: '0 0 6px #f5b83d' }}
            />
            Current (Level {userLevel})
          </div>
          <div className="d-flex align-items-center gap-1.5 small text-secondary">
            <span className="rounded-circle d-inline-block bg-secondary" style={{ width: 8, height: 8 }} />
            Locked
          </div>
        </div>
      </div>

      {/* Responsive Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
      <div className="row g-3 g-md-4">
        {PREMIUM_TIERS.map((tier) => {
          const status = getTierStatus(tier.level, userLevel);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';

          return (
            <div key={tier.level} className="col-12 col-sm-6 col-lg-3">
              <div
                className={`tier-card p-3.5 p-lg-4 d-flex flex-column justify-content-between cursor-pointer ${
                  isCurrent
                    ? 'tier-card-current'
                    : isCompleted
                    ? 'tier-card-completed'
                    : 'tier-card-locked'
                }`}
                onClick={() => onSelectTier(tier)}
              >
                <div>
                  {/* Status Badge & Level Pill */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span
                      className="badge rounded-pill px-2.5 py-1 text-uppercase fw-bold"
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.04em',
                        background: isCurrent
                          ? 'rgba(245, 184, 61, 0.2)'
                          : isCompleted
                          ? 'rgba(16, 185, 129, 0.15)'
                          : 'rgba(255, 255, 255, 0.05)',
                        color: isCurrent
                          ? '#f5b83d'
                          : isCompleted
                          ? '#10b981'
                          : '#94a3b8',
                        border: isCurrent
                          ? '1px solid rgba(245, 184, 61, 0.5)'
                          : isCompleted
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {isCurrent ? (
                        <span className="d-flex align-items-center gap-1">
                          <TbSparkles size={11} /> Current Tier
                        </span>
                      ) : isCompleted ? (
                        <span className="d-flex align-items-center gap-1">
                          <TbCircleCheck size={11} /> Unlocked
                        </span>
                      ) : (
                        <span className="d-flex align-items-center gap-1">
                          <TbLock size={11} /> Locked
                        </span>
                      )}
                    </span>

                    <span className="small text-secondary fw-semibold" style={{ fontSize: '0.72rem' }}>
                      Level {tier.level}
                    </span>
                  </div>

                  {/* Emblem Showcase Podium */}
                  <div className="tier-badge-podium mb-3">
                    <LevelBadge
                      level={tier.level}
                      size="lg"
                      showGlow={isCurrent}
                      status={status}
                    />
                  </div>

                  {/* Tier Title & Material Finish */}
                  <div className="text-center mb-3">
                    <h5 className="text-white fw-bold mb-0.5">{tier.name}</h5>
                    <span
                      className="small d-block fw-semibold"
                      style={{ fontSize: '0.74rem', color: tier.gradient.accent }}
                    >
                      {tier.finishName}
                    </span>
                    <span className="small text-muted" style={{ fontSize: '0.68rem' }}>
                      {tier.subtitle}
                    </span>
                  </div>

                  {/* Requirements & Grant Box */}
                  <div className="p-2.5 rounded-3 bg-surface border border-subtle mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="text-secondary small" style={{ fontSize: '0.72rem' }}>
                        Required XP
                      </span>
                      <span className="text-white fw-bold small" style={{ fontSize: '0.78rem' }}>
                        {tier.requiredXP.toLocaleString()} XP
                      </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="text-secondary small" style={{ fontSize: '0.72rem' }}>
                        Milestone Grant
                      </span>
                      <span className="text-gold fw-bold small d-flex align-items-center gap-1" style={{ fontSize: '0.78rem' }}>
                        <TbCoins size={12} /> {tier.rewardValue}
                      </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-secondary small" style={{ fontSize: '0.72rem' }}>
                        Earning Multiplier
                      </span>
                      <span className="text-info fw-bold small d-flex align-items-center gap-1" style={{ fontSize: '0.78rem' }}>
                        <TbTrendingUp size={12} /> {tier.multiplier}
                      </span>
                    </div>
                  </div>

                  {/* Perks Preview Bullet List */}
                  <div className="mb-3">
                    <span className="text-secondary small text-uppercase tracking-wider d-block mb-1.5" style={{ fontSize: '0.66rem', fontWeight: 600 }}>
                      Key Privileges
                    </span>
                    <ul className="list-unstyled mb-0 d-flex flex-column gap-1.5">
                      {tier.keyPerks.slice(0, 3).map((perk, pIdx) => (
                        <li key={pIdx} className="small d-flex align-items-start gap-1.5 text-secondary" style={{ fontSize: '0.73rem', lineHeight: 1.35 }}>
                          <TbCheck
                            size={13}
                            className="flex-shrink-0 mt-0.5"
                            style={{ color: isCurrent ? '#f5b83d' : isCompleted ? '#10b981' : '#64748b' }}
                          />
                          <span className={isCurrent ? 'text-white' : undefined}>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Inspect Details Button */}
                <button
                  type="button"
                  className={`btn btn-sm w-100 fw-semibold d-flex align-items-center justify-content-center gap-1.5 py-1.5 rounded-3 transition-all ${
                    isCurrent
                      ? 'btn-warning text-dark shadow-sm'
                      : isCompleted
                      ? 'btn-outline-success text-success'
                      : 'btn-outline-secondary text-secondary'
                  }`}
                  style={{ fontSize: '0.75rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTier(tier);
                  }}
                >
                  <TbInfoCircle size={14} />
                  <span>Inspect Privileges</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TierGrid;
