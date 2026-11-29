import React from 'react';
import { useXP } from '../../hooks/useXP';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import { Trophy, Gift, ShieldCheck, ArrowRight, Coins, CircleCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NextLevelReward: React.FC = () => {
  const { xp, level, xpRequiredForNext, xpRemaining, progressPercent, nextLevelReward, nextLevel } = useXP();

  const isUnlocked = xp >= xpRequiredForNext || level >= nextLevel;

  return (
    <div className="next-level-reward-card veloop-card p-4 p-md-5 mb-4 position-relative overflow-hidden">
      <div className="row align-items-center g-4">
        {/* Left Icon & Badge */}
        <div className="col-12 col-md-3 text-center">
          <div className="reward-podium-container position-relative d-inline-block">
            <div
              className={`reward-icon-bubble ${
                isUnlocked ? 'reward-unlocked-glow' : 'reward-locked-glow'
              } rounded-4 d-flex align-items-center justify-content-center mx-auto mb-3 shadow-md`}
              style={{
                width: '88px',
                height: '88px',
                background: isUnlocked
                  ? 'radial-gradient(circle, rgba(245, 184, 61, 0.3) 0%, rgba(28, 32, 53, 0.9) 100%)'
                  : 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(22, 24, 39, 0.9) 100%)',
                border: isUnlocked ? '2px solid var(--accent-gold)' : '1px solid rgba(255, 255, 255, 0.12)',
              }}
            >
              {isUnlocked ? (
                <Trophy size={44} className="text-gold animate-bounce" />
              ) : (
                <Gift size={44} className="text-warning" />
              )}
            </div>
            <Badge variant={isUnlocked ? 'green' : 'gold'} size="md">
              {isUnlocked ? 'Milestone Unlocked!' : `Target: Level ${nextLevel}`}
            </Badge>
          </div>
        </div>

        {/* Center Details */}
        <div className="col-12 col-md-6">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span className="text-secondary small fw-semibold text-uppercase tracking-wider" style={{ fontSize: '0.72rem' }}>
              Upcoming Milestone Privilege
            </span>
            <span className="badge rounded-pill bg-dark border border-secondary text-secondary small px-2 py-0.5" style={{ fontSize: '0.68rem' }}>
              Simulated Demo Token
            </span>
          </div>

          <h3 className="text-white fw-bold mb-2">
            Level {nextLevel} Grant: <span className="text-gold">{nextLevelReward}</span>
          </h3>

          <p className="text-secondary small mb-3">
            Reach <strong>{xpRequiredForNext.toLocaleString()} XP</strong> to trigger the automated grant of{' '}
            <strong>500 Simulated Velocity Enterprise (VEs)</strong>, upgrade to Velocity Platinum status, and activate exclusive member privileges.
          </p>

          {/* Perks list preview */}
          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="badge bg-surface border border-subtle text-white small px-2 py-1 d-inline-flex align-items-center gap-1">
              <Coins size={12} className="text-gold" /> +500 VEs Credit
            </span>
            <span className="badge bg-surface border border-subtle text-white small px-2 py-1 d-inline-flex align-items-center gap-1">
              <CircleCheck size={12} className="text-success" /> 0% FX Demo Fee Pass
            </span>
            <span className="badge bg-surface border border-subtle text-white small px-2 py-1 d-inline-flex align-items-center gap-1">
              <CircleCheck size={12} className="text-info" /> VIP Concierge Access
            </span>
          </div>

          <div className="mb-2">
            <div className="d-flex justify-content-between text-secondary small mb-1">
              <span>Progress towards milestone</span>
              <span className="text-white fw-semibold">{progressPercent}%</span>
            </div>
            <ProgressBar value={progressPercent} height={9} variant="gold" animated />
          </div>

          <div className="d-flex align-items-center justify-content-between text-secondary small" style={{ fontSize: '0.78rem' }}>
            <span>Current: <strong className="text-white">{xp.toLocaleString()} XP</strong></span>
            <span className="text-info"><strong>{xpRemaining.toLocaleString()} XP</strong> remaining</span>
          </div>
        </div>

        {/* Right CTA / Status Box */}
        <div className="col-12 col-md-3">
          <div className="p-3 rounded-3 bg-surface border border-subtle text-center h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="mb-2 d-flex justify-content-center">
                <ShieldCheck size={26} className="text-success" />
              </div>
              <h6 className="text-white fw-bold small mb-1">Deterministic Reward</h6>
              <p className="text-muted small mb-3" style={{ fontSize: '0.74rem' }}>
                Automated credit upon crossing {xpRequiredForNext.toLocaleString()} XP. Zero luck mechanics.
              </p>
            </div>
            <Link
              to="/earn-more"
              className="btn btn-sm btn-outline-warning w-100 rounded-pill d-flex align-items-center justify-content-center gap-1 py-2"
            >
              Accelerate Progress <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextLevelReward;
