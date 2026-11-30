import React from 'react';
import { useXP } from '../../hooks/useXP';
import { getNextTier } from '../../data/premiumTiersData';
import LevelBadge from '../common/LevelBadge';
import {
  TbCoins,
  TbLockOpen,
  TbArrowRight,
  TbDeviceGamepad2,
  TbCheck,
} from 'react-icons/tb';
import { Link } from 'react-router-dom';

export const NextLevelPreviewCard: React.FC = () => {
  const { level: userLevel, xpRequiredForNext, xpRemaining, progressPercent } = useXP();
  const nextTier = getNextTier(userLevel);

  if (!nextTier) {
    return null; // Already at maximum tier
  }

  return (
    <div className="next-level-card p-4 p-md-5 mb-4 position-relative">
      <div
        className="next-level-ambient-glow"
        style={{
          background: `radial-gradient(circle, ${nextTier.gradient.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="row align-items-center g-4 position-relative" style={{ zIndex: 1 }}>
        {/* Left Column: Next Badge Presentation */}
        <div className="col-12 col-md-4 col-lg-3 text-center">
          <div className="tier-badge-podium mb-3">
            <LevelBadge
              level={nextTier.level}
              size="xl"
              showGlow={true}
              status="locked"
            />
          </div>

          <span
            className="badge rounded-pill px-3 py-1 fw-bold text-uppercase"
            style={{
              background: nextTier.gradient.secondary,
              color: nextTier.gradient.accent,
              border: `1px solid ${nextTier.gradient.border}`,
              fontSize: '0.72rem',
            }}
          >
            Target: Level {nextTier.level}
          </span>
          <h5 className="text-white fw-bold mt-2 mb-0">{nextTier.name}</h5>
          <span className="small text-secondary">{nextTier.finishName}</span>
        </div>

        {/* Center Column: Upcoming Benefits & Specs */}
        <div className="col-12 col-md-8 col-lg-6">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span
              className="badge rounded-pill bg-info-subtle text-info border border-info px-2.5 py-0.5 small d-inline-flex align-items-center gap-1"
              style={{ fontSize: '0.72rem' }}
            >
              <TbLockOpen size={13} /> Upcoming Milestone Privilege
            </span>
            <span className="badge rounded-pill bg-surface border border-subtle text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
              Requires {nextTier.requiredXP.toLocaleString()} XP
            </span>
          </div>

          <h3 className="text-white fw-bold mb-2">
            Unlock <span style={{ color: nextTier.gradient.accent }}>{nextTier.name}</span> Privileges
          </h3>

          <p className="text-secondary small mb-3" style={{ lineHeight: 1.6 }}>
            Reach <strong>{xpRequiredForNext.toLocaleString()} XP</strong> to trigger the automated grant of{' '}
            <strong className="text-gold">+{nextTier.rewardValue}</strong>, activate a{' '}
            <strong className="text-white">{nextTier.multiplier}</strong> earning boost, and unlock prestigious tier perks.
          </p>

          {/* Perks Preview Grid */}
          <div className="row g-2 mb-3">
            {nextTier.keyPerks.slice(0, 4).map((perk, idx) => (
              <div key={idx} className="col-12 col-sm-6">
                <div className="p-2 rounded-3 bg-surface border border-subtle d-flex align-items-center gap-2">
                  <span
                    className="p-1 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      background: nextTier.gradient.secondary,
                      color: nextTier.gradient.accent,
                    }}
                  >
                    <TbCheck size={12} />
                  </span>
                  <span className="text-white small" style={{ fontSize: '0.76rem' }}>
                    {perk}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Progress to next tier bar */}
          <div className="d-flex align-items-center justify-content-between text-secondary small mb-1" style={{ fontSize: '0.76rem' }}>
            <span>Milestone Completion</span>
            <span className="text-white fw-bold">{progressPercent}%</span>
          </div>
          <div className="xp-progress-track">
            <div
              className="xp-progress-bar-fill"
              style={{
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${nextTier.gradient.secondary} 0%, ${nextTier.gradient.primary} 100%)`,
              }}
            />
          </div>
        </div>

        {/* Right Column: CTA Box */}
        <div className="col-12 col-lg-3">
          <div className="p-3.5 rounded-4 bg-surface border border-subtle text-center h-100 d-flex flex-column justify-content-between">
            <div>
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-2"
                style={{
                  background: nextTier.gradient.glow,
                  color: nextTier.gradient.accent,
                }}
              >
                <TbCoins size={26} />
              </div>
              <h6 className="text-white fw-bold mb-1">Instant Milestone Grant</h6>
              <p className="text-gold fw-bold h5 mb-2">+{nextTier.rewardValue}</p>
              <p className="text-muted small mb-3" style={{ fontSize: '0.74rem' }}>
                Only <strong className="text-info">{xpRemaining.toLocaleString()} XP</strong> left to claim this milestone.
              </p>
            </div>

            <div className="d-flex flex-column gap-2">
              <Link
                to="/play-earn"
                className="btn btn-warning w-100 btn-sm fw-bold d-flex align-items-center justify-content-center gap-1.5 shadow-sm py-2"
              >
                <TbDeviceGamepad2 size={16} /> Play Games for XP
              </Link>
              <Link
                to="/earn-more"
                className="btn btn-outline-secondary w-100 btn-sm d-flex align-items-center justify-content-center gap-1 py-1.5"
                style={{ fontSize: '0.76rem' }}
              >
                Complete Daily Tasks <TbArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextLevelPreviewCard;
