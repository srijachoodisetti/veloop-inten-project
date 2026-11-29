import React, { useState, useRef } from 'react';
import { useXP } from '../../hooks/useXP';
import { initialLevels } from '../../data/levelData';
import type { LevelInfo, LevelStatus } from '../../types/dashboard';
import Badge from '../common/Badge';
import { CircleCheck, Lock, Zap, Gem, ChevronRight, ChevronLeft, X, Sparkles } from 'lucide-react';

export const LevelRoadmap: React.FC = () => {
  const { level: userLevel, xp } = useXP();
  const [selectedLevel, setSelectedLevel] = useState<LevelInfo | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Dynamically compute statuses based on current user level
  const computedLevels: LevelInfo[] = initialLevels.map((lvl) => {
    let status: LevelStatus;
    if (lvl.level < userLevel) {
      status = 'completed';
    } else if (lvl.level === userLevel) {
      status = 'current';
    } else {
      status = 'locked';
    }
    return {
      ...lvl,
      status,
    };
  });

  return (
    <div className="level-roadmap-section veloop-card p-4 p-md-5 mb-4 position-relative">
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-2">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h4 className="text-white fw-bold mb-0">Level Roadmap Journey</h4>
            <Badge variant="gold" size="sm">
              Levels 1 – 8
            </Badge>
          </div>
          <p className="text-secondary small mb-0">
            Track your tier advancement. Click any level to inspect unlocked perks, requirements, and simulated bonuses.
          </p>
        </div>

        {/* Legend and Scroll Controls */}
        <div className="d-flex align-items-center gap-3">
          <div className="d-none d-sm-flex align-items-center gap-3">
            <div className="d-flex align-items-center gap-1 small text-secondary">
              <span className="dot bg-success rounded-circle" style={{ width: 8, height: 8 }} />
              Completed
            </div>
            <div className="d-flex align-items-center gap-1 small text-secondary">
              <span className="dot bg-warning rounded-circle" style={{ width: 8, height: 8 }} />
              Current (Lvl {userLevel})
            </div>
            <div className="d-flex align-items-center gap-1 small text-secondary">
              <span className="dot bg-secondary rounded-circle" style={{ width: 8, height: 8 }} />
              Locked
            </div>
          </div>

          <div className="d-flex align-items-center gap-1">
            <button
              type="button"
              className="btn btn-sm btn-icon-only text-secondary border border-subtle rounded-circle"
              onClick={() => handleScroll('left')}
              title="Scroll Left"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="btn btn-sm btn-icon-only text-secondary border border-subtle rounded-circle"
              onClick={() => handleScroll('right')}
              title="Scroll Right"
              aria-label="Scroll Right"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="d-md-none text-muted small mb-2 d-flex align-items-center gap-1">
        <span>← Swipe horizontally to explore all 8 levels →</span>
      </div>

      {/* Horizontal Scrollable Roadmap Track */}
      <div className="roadmap-scroll-wrapper py-2" ref={scrollRef}>
        <div className="roadmap-track d-flex gap-3">
          {computedLevels.map((lvl) => {
            const isCompleted = lvl.status === 'completed';
            const isCurrent = lvl.status === 'current';
            const isLocked = lvl.status === 'locked';
            const isSelected = selectedLevel?.level === lvl.level;

            return (
              <div
                key={lvl.level}
                className={`roadmap-card p-3 rounded-4 cursor-pointer transition-all ${
                  isCurrent
                    ? 'border-gold-glow active-roadmap-card'
                    : isCompleted
                    ? 'completed-roadmap-card'
                    : 'locked-roadmap-card'
                } ${isSelected ? 'ring-2 ring-warning' : ''}`}
                onClick={() => setSelectedLevel(lvl)}
                style={{
                  minWidth: '220px',
                  flex: '0 0 auto',
                  outline: isSelected ? '2px solid var(--accent-gold)' : undefined,
                  outlineOffset: isSelected ? '2px' : undefined,
                }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span
                    className={`level-number-bubble ${
                      isCurrent
                        ? 'bg-warning text-dark fw-bold'
                        : isCompleted
                        ? 'bg-success-subtle text-success'
                        : 'bg-dark text-secondary'
                    } rounded-circle d-flex align-items-center justify-content-center`}
                    style={{ width: '32px', height: '32px' }}
                  >
                    {lvl.level}
                  </span>

                  {isCompleted && (
                    <Badge variant="green" size="sm">
                      <CircleCheck size={12} className="me-1" /> Done
                    </Badge>
                  )}
                  {isCurrent && (
                    <Badge variant="gold" size="sm" dot>
                      You Are Here
                    </Badge>
                  )}
                  {isLocked && (
                    <Badge variant="silver" size="sm">
                      <Lock size={12} className="me-1" /> Locked
                    </Badge>
                  )}
                </div>

                <h6 className="text-white fw-bold mb-1">{lvl.title}</h6>
                <p className="text-secondary small mb-2" style={{ fontSize: '0.78rem' }}>
                  {lvl.requiredXP.toLocaleString()} XP Req.
                </p>

                <div className="p-2 rounded-2 bg-surface border border-subtle mb-3">
                  <span className="text-muted small d-block" style={{ fontSize: '0.7rem' }}>
                    Reward Allocation
                  </span>
                  <span className="text-gold fw-semibold small d-flex align-items-center gap-1">
                    <Gem size={12} /> {lvl.rewardValue}
                  </span>
                </div>

                <div className="d-flex align-items-center justify-content-between text-secondary small" style={{ fontSize: '0.75rem' }}>
                  <span className="text-primary">{isSelected ? 'Active Details' : 'View Perks'}</span>
                  <ChevronRight size={14} className={isSelected ? 'text-gold' : 'text-secondary'} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Level Detail Panel */}
      {selectedLevel && (
        <div className="level-detail-panel mt-4 p-4 rounded-4 bg-surface border border-warning position-relative animate-fade-in shadow-lg">
          <button
            type="button"
            className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
            onClick={() => setSelectedLevel(null)}
            aria-label="Close detail panel"
          >
            <X size={18} />
          </button>

          <div className="row g-4 align-items-center">
            <div className="col-12 col-md-4">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-3 p-3 bg-warning-subtle text-warning d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '56px', height: '56px' }}
                >
                  <Zap size={28} />
                </div>
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h5 className="text-white fw-bold mb-0">Level {selectedLevel.level}: {selectedLevel.title}</h5>
                  </div>
                  <span className="text-secondary small">
                    Required XP: <strong className="text-white">{selectedLevel.requiredXP.toLocaleString()} XP</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-5">
              <h6 className="text-gold small fw-bold text-uppercase mb-2 d-flex align-items-center gap-1">
                <Sparkles size={14} /> Unlocked Tier Privileges
              </h6>
              <ul className="list-unstyled mb-0 text-secondary small">
                {selectedLevel.perks.map((perk, idx) => (
                  <li key={idx} className="d-flex align-items-center gap-2 mb-1">
                    <CircleCheck size={14} className="text-success flex-shrink-0" />
                    <span className="text-white">{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-12 col-md-3 text-md-end">
              <div className="p-3 rounded-3 bg-dark border border-subtle d-inline-block text-start w-100">
                <span className="text-muted small d-block">Milestone Reward</span>
                <span className="text-gold fw-bold">{selectedLevel.rewardText}</span>
                <p className="text-secondary small mb-0 mt-1" style={{ fontSize: '0.74rem' }}>
                  {selectedLevel.level <= userLevel ? (
                    <span className="text-success fw-medium">✓ Unlocked & Active</span>
                  ) : (
                    <span className="text-info">{Math.max(0, selectedLevel.requiredXP - xp).toLocaleString()} XP to unlock</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelRoadmap;
