import React, { useRef } from 'react';
import { useXP } from '../../hooks/useXP';
import {
  PREMIUM_TIERS,
  getTierStatus,
  type PremiumTier,
} from '../../data/premiumTiersData';
import LevelBadge from '../common/LevelBadge';
import {
  TbSparkles,
  TbChevronRight,
  TbChevronLeft,
  TbCheck,
  TbCoins,
  TbMapPinFilled,
} from 'react-icons/tb';

interface ProgressionJourneyTimelineProps {
  onSelectTier: (tier: PremiumTier) => void;
}

export const ProgressionJourneyTimeline: React.FC<ProgressionJourneyTimelineProps> = ({
  onSelectTier,
}) => {
  const { level: userLevel } = useXP();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Progress percentage across the full 8 tiers (based on user level)
  const journeyPercent = Math.min(100, Math.max(0, ((userLevel - 1) / 7) * 100));

  return (
    <div className="progression-journey-section veloop-card p-4 p-md-5 mb-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <TbSparkles size={22} className="text-gold" />
            <h3 className="text-white fw-bold mb-0">Progression Journey Timeline</h3>
          </div>
          <p className="text-secondary small mb-0">
            Interactive roadmap from Bronze Initiate to Apex Black Elite. Your current location is marked on the track.
          </p>
        </div>

        {/* Scroll Controls */}
        <div className="d-flex align-items-center gap-2">
          <span className="small text-secondary d-none d-sm-inline" style={{ fontSize: '0.74rem' }}>
            Scroll track
          </span>
          <button
            type="button"
            className="btn btn-sm btn-icon-only text-secondary border border-subtle rounded-circle"
            onClick={() => handleScroll('left')}
            title="Scroll Left"
            aria-label="Scroll Left"
          >
            <TbChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="btn btn-sm btn-icon-only text-secondary border border-subtle rounded-circle"
            onClick={() => handleScroll('right')}
            title="Scroll Right"
            aria-label="Scroll Right"
          >
            <TbChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="d-md-none text-muted small mb-2 d-flex align-items-center gap-1" style={{ fontSize: '0.72rem' }}>
        <span>← Swipe horizontally to view all 8 milestone stations →</span>
      </div>

      {/* Horizontal Scrollable Timeline Container */}
      <div className="timeline-track-container" ref={scrollRef}>
        <div className="timeline-horizontal-track">
          {/* Background Track Line */}
          <div className="timeline-connector-line" />

          {/* Active Glowing Progress Track Line */}
          <div
            className="timeline-connector-progress"
            style={{
              width: `calc(${journeyPercent}% * 0.92)`,
            }}
          />

          {/* 8 Milestone Stations */}
          {PREMIUM_TIERS.map((tier) => {
            const status = getTierStatus(tier.level, userLevel);
            const isCompleted = status === 'completed';
            const isCurrent = status === 'current';

            return (
              <div
                key={tier.level}
                className={`timeline-node ${
                  isCurrent
                    ? 'timeline-node-current'
                    : isCompleted
                    ? 'timeline-node-completed'
                    : 'timeline-node-locked'
                }`}
                onClick={() => onSelectTier(tier)}
                style={{ width: '100px', flex: '0 0 auto' }}
              >
                {/* Current Station Pin Indicator */}
                {isCurrent && (
                  <div
                    className="badge rounded-pill bg-gold-gradient text-dark fw-bold px-2 py-0.5 mb-2 d-inline-flex align-items-center gap-1 shadow-sm animate-bounce"
                    style={{ fontSize: '0.64rem', letterSpacing: '0.04em' }}
                  >
                    <TbMapPinFilled size={10} /> YOU ARE HERE
                  </div>
                )}
                {!isCurrent && <div style={{ height: '22px' }} />}

                {/* Node Halo with Level Badge */}
                <div className="timeline-node-halo mb-2 mx-auto">
                  <LevelBadge
                    level={tier.level}
                    size="sm"
                    showGlow={isCurrent}
                    status={status}
                  />
                </div>

                {/* Level Title & XP Target */}
                <span
                  className="fw-bold d-block text-truncate w-100"
                  style={{
                    fontSize: '0.78rem',
                    color: isCurrent ? '#f5b83d' : isCompleted ? '#ffffff' : '#94a3b8',
                  }}
                  title={tier.name}
                >
                  {tier.name}
                </span>

                <span className="small text-secondary d-block" style={{ fontSize: '0.68rem' }}>
                  {tier.requiredXP.toLocaleString()} XP
                </span>

                <span
                  className="badge rounded-pill mt-1.5 px-2 py-0.5 d-inline-flex align-items-center gap-1"
                  style={{
                    fontSize: '0.62rem',
                    background: isCurrent
                      ? 'rgba(245, 184, 61, 0.2)'
                      : isCompleted
                      ? 'rgba(16, 185, 129, 0.15)'
                      : 'rgba(255, 255, 255, 0.05)',
                    color: isCurrent
                      ? '#f5b83d'
                      : isCompleted
                      ? '#10b981'
                      : '#64748b',
                  }}
                >
                  {isCompleted ? (
                    <>
                      <TbCheck size={10} /> Completed
                    </>
                  ) : (
                    <>
                      <TbCoins size={10} /> +{tier.rewardValue}
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressionJourneyTimeline;
