import React from 'react';
import { useXP } from '../../hooks/useXP';
import { type PremiumTier, getTierStatus } from '../../data/premiumTiersData';
import LevelBadge from '../common/LevelBadge';
import {
  TbX,
  TbCoins,
  TbTrendingUp,
  TbShieldCheck,
  TbCheck,
  TbLock,
  TbSparkles,
  TbLockOpen,
} from 'react-icons/tb';

interface TierDetailModalProps {
  tier: PremiumTier | null;
  onClose: () => void;
}

export const TierDetailModal: React.FC<TierDetailModalProps> = ({ tier, onClose }) => {
  const { level: userLevel, setUserLevel } = useXP();

  if (!tier) return null;

  const status = getTierStatus(tier.level, userLevel);
  const isCurrent = status === 'current';
  const isCompleted = status === 'completed';
  const isLocked = status === 'locked';

  return (
    <div
      className="modal show d-block"
      style={{ backgroundColor: 'rgba(5, 7, 14, 0.8)', zIndex: 1060, backdropFilter: 'blur(6px)' }}
      tabIndex={-1}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content text-white border shadow-lg overflow-hidden"
          style={{
            background: 'linear-gradient(155deg, #1c2138 0%, #131627 100%)',
            borderColor: tier.gradient.border,
            boxShadow: `0 16px 48px rgba(0,0,0,0.6), 0 0 32px ${tier.gradient.glow}`,
            borderRadius: '20px',
          }}
        >
          {/* Modal Header */}
          <div className="modal-header border-bottom border-dark px-4 py-3 d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <span
                className="badge rounded-pill px-3 py-1 fw-bold text-uppercase"
                style={{
                  background: tier.gradient.secondary,
                  color: tier.gradient.accent,
                  border: `1px solid ${tier.gradient.border}`,
                  fontSize: '0.74rem',
                }}
              >
                Level {tier.level} • {tier.badgeTitle}
              </span>
              <span className="text-secondary small">{tier.finishName}</span>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-icon-only text-secondary border border-subtle rounded-circle"
              onClick={onClose}
              aria-label="Close"
            >
              <TbX size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="modal-body p-4 p-md-5">
            <div className="row g-4 align-items-center">
              {/* Left Column: Big Badge Showcase */}
              <div className="col-12 col-md-4 text-center">
                <div className="tier-badge-podium mb-3">
                  <LevelBadge
                    level={tier.level}
                    size="xl"
                    showGlow={true}
                    status={status}
                  />
                </div>

                <h4 className="text-white fw-bold mb-1">{tier.name}</h4>
                <p className="text-secondary small mb-3">{tier.subtitle}</p>

                <div
                  className="p-2.5 rounded-3 text-center"
                  style={{
                    background: isCurrent
                      ? 'rgba(245, 184, 61, 0.15)'
                      : isCompleted
                      ? 'rgba(16, 185, 129, 0.12)'
                      : 'rgba(255, 255, 255, 0.04)',
                    border: isCurrent
                      ? '1px solid rgba(245, 184, 61, 0.4)'
                      : isCompleted
                      ? '1px solid rgba(16, 185, 129, 0.3)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span
                    className="fw-bold small d-flex align-items-center justify-content-center gap-1.5"
                    style={{
                      color: isCurrent ? '#f5b83d' : isCompleted ? '#10b981' : '#94a3b8',
                      fontSize: '0.78rem',
                    }}
                  >
                    {isCurrent ? (
                      <>
                        <TbSparkles size={14} /> Your Current Active Tier
                      </>
                    ) : isCompleted ? (
                      <>
                        <TbCheck size={14} /> Tier Unlocked & Completed
                      </>
                    ) : (
                      <>
                        <TbLock size={14} /> Unlocks at {tier.requiredXP.toLocaleString()} XP
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Right Column: Detailed Specs & Perks */}
              <div className="col-12 col-md-8">
                <h5 className="text-white fw-bold mb-2">Institutional Tier Specification</h5>
                <p className="text-secondary small mb-4" style={{ lineHeight: 1.6 }}>
                  {tier.summary}
                </p>

                {/* Requirements & Grants Grid */}
                <div className="row g-2 mb-4">
                  <div className="col-4">
                    <div className="p-3 rounded-3 bg-surface border border-subtle text-center">
                      <span className="text-secondary small d-block mb-1" style={{ fontSize: '0.68rem' }}>
                        Required XP
                      </span>
                      <strong className="text-white small" style={{ fontSize: '0.88rem' }}>
                        {tier.requiredXP.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="col-4">
                    <div className="p-3 rounded-3 bg-surface border border-subtle text-center">
                      <span className="text-secondary small d-block mb-1" style={{ fontSize: '0.68rem' }}>
                        Token Grant
                      </span>
                      <strong className="text-gold small d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.88rem' }}>
                        <TbCoins size={14} /> {tier.rewardValue}
                      </strong>
                    </div>
                  </div>

                  <div className="col-4">
                    <div className="p-3 rounded-3 bg-surface border border-subtle text-center">
                      <span className="text-secondary small d-block mb-1" style={{ fontSize: '0.68rem' }}>
                        Multiplier
                      </span>
                      <strong className="text-info small d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.88rem' }}>
                        <TbTrendingUp size={14} /> {tier.multiplier}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Full Perks List */}
                <h6 className="text-white fw-bold small mb-2 d-flex align-items-center gap-1.5">
                  <TbShieldCheck size={16} className="text-gold" /> Comprehensive Tier Privileges
                </h6>
                <div className="d-flex flex-column gap-2 mb-3">
                  {tier.keyPerks.map((perk, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-3 bg-surface border border-subtle d-flex align-items-center gap-2.5"
                    >
                      <span
                        className="p-1 rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          background: tier.gradient.secondary,
                          color: tier.gradient.accent,
                        }}
                      >
                        <TbCheck size={13} />
                      </span>
                      <span className="text-white small" style={{ fontSize: '0.78rem' }}>
                        {perk}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Exclusive Highlight */}
                <div className="p-3 rounded-3 bg-surface border border-warning d-flex align-items-center gap-3">
                  <span className="p-2 rounded-3 bg-warning-subtle text-warning flex-shrink-0">
                    <TbSparkles size={20} />
                  </span>
                  <div>
                    <span className="text-gold fw-bold small d-block" style={{ fontSize: '0.76rem' }}>
                      Exclusive Tier Unlock
                    </span>
                    <span className="text-white small" style={{ fontSize: '0.82rem' }}>
                      {tier.exclusiveUnlock}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-top border-dark px-4 py-3 d-flex justify-content-between">
            {setUserLevel && isLocked ? (
              <button
                type="button"
                className="btn btn-sm btn-outline-warning d-flex align-items-center gap-1.5"
                onClick={() => {
                  setUserLevel(tier.level);
                  onClose();
                }}
              >
                <TbLockOpen size={14} /> Test Rank Up to Level {tier.level}
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              className="btn btn-secondary btn-sm px-4"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TierDetailModal;
