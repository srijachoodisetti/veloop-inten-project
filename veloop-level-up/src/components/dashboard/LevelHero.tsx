import React, { useMemo } from 'react';
import { useXP } from '../../hooks/useXP';
import CircularProgress from '../common/CircularProgress';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import { TrendingUp, Trophy, ArrowUpRight, Zap, Target, Sparkles, CircleHelp, UserRound, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LevelHero: React.FC = () => {
  const {
    xp,
    level,
    xpRequiredForNext,
    xpRemaining,
    progressPercent,
    nextLevelReward,
    nextLevel,
    customerProfile,
    openProfileModal,
  } = useXP();

  // Friendly time-of-day greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const hasName = Boolean(customerProfile.name && customerProfile.name.trim());

  return (
    <div className="level-hero-card veloop-card p-4 p-lg-5 mb-4 position-relative overflow-hidden">
      {/* Subtle background ambient element */}
      <div className="hero-glow-blob" />

      <div className="row align-items-center g-4 position-relative">
        {/* Left Column: Greeting, User & Level Status */}
        <div className="col-12 col-lg-7">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="badge rounded-pill bg-warning-subtle text-warning border border-warning px-3 py-1 small fw-semibold d-inline-flex align-items-center gap-1">
              <TrendingUp size={14} /> Level {level} of 8 • {customerProfile.tierStatus}
            </span>
            <Badge variant="blue" size="sm">
              Member ID: {customerProfile.memberId}
            </Badge>
            {!hasName && (
              <button
                type="button"
                className="btn btn-sm btn-outline-warning rounded-pill px-3 py-0.5 small d-inline-flex align-items-center gap-1"
                onClick={openProfileModal}
                style={{ fontSize: '0.74rem' }}
              >
                <UserRound size={13} /> Set Up Your Profile
              </button>
            )}
            <span className="badge rounded-pill bg-surface border border-subtle text-secondary small px-2 py-0.5 d-none d-sm-inline-flex align-items-center gap-1">
              <Sparkles size={12} className="text-gold" /> Active Session
            </span>
          </div>

          <h2 className="text-white fw-bold display-6 mb-2">
            {hasName ? (
              <>
                {greeting}, <span className="text-gold">{customerProfile.name}</span>
              </>
            ) : (
              <>
                Welcome to <span className="text-gold">VELOP</span>
              </>
            )}
          </h2>
          <p className="text-secondary lead fs-6 mb-4" style={{ maxWidth: '600px' }}>
            Welcome to your premium VELOOP Rewards dashboard. Earn verified simulated XP through daily activities and 5 interactive challenges to advance toward <strong>Level 5 Platinum</strong> privileges.
          </p>

          {/* Quick Metrics Bar with enhanced visual cards */}
          <div className="row g-2 g-sm-3 pt-1">
            <div className="col-6 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 transition-all hover-lift">
                <span className="text-secondary small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                  Total XP Earned
                </span>
                <span className="h4 text-white fw-bold mb-0 d-flex align-items-center gap-1">
                  <Zap size={18} className="text-gold" /> {xp.toLocaleString()}
                </span>
                <span className="text-muted d-block mt-1" style={{ fontSize: '0.72rem' }}>
                  {progressPercent}% to next tier
                </span>
              </div>
            </div>

            <div className="col-6 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 transition-all hover-lift">
                <span className="text-secondary small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                  To Level {nextLevel}
                </span>
                <span className="h4 text-white fw-bold mb-0 d-flex align-items-center gap-1">
                  <Target size={18} className="text-info" /> {xpRemaining.toLocaleString()}
                </span>
                <span className="text-muted d-block mt-1" style={{ fontSize: '0.72rem' }}>
                  XP needed to rank up
                </span>
              </div>
            </div>

            <div className="col-12 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-warning h-100 transition-all hover-lift">
                <span className="text-gold small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                  Next Tier Grant
                </span>
                <span className="h5 text-gold fw-bold mb-0 d-flex align-items-center gap-1">
                  <Trophy size={18} /> {nextLevelReward}
                </span>
                <span className="text-muted d-block mt-1" style={{ fontSize: '0.72rem' }}>
                  Automated at Level {nextLevel}
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="d-flex flex-column flex-sm-row flex-wrap align-items-stretch align-items-sm-center gap-2 gap-sm-3 mt-4">
            <Link to="/play-earn" className="btn btn-warning px-4 py-2 fw-semibold rounded-pill text-dark d-inline-flex align-items-center justify-content-center gap-2 shadow-sm">
              <Gamepad2 size={18} /> Games Center (5 Games)
            </Link>
            <Link to="/earn-more" className="btn btn-outline-secondary px-4 py-2 text-white rounded-pill d-inline-flex align-items-center justify-content-center gap-2">
              Earn More XP <ArrowUpRight size={16} />
            </Link>
            <Link to="/level-progress" className="btn btn-link text-secondary text-decoration-none small d-inline-flex align-items-center justify-content-center gap-1 py-1">
              <CircleHelp size={14} /> View All 8 Tiers
            </Link>
          </div>
        </div>

        {/* Right Column: Circular XP Progress & Next Milestone */}
        <div className="col-12 col-lg-5">
          <div className="hero-progress-panel p-4 rounded-4 text-center">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-secondary small fw-semibold text-uppercase tracking-wider">
                Level {level} Progress
              </span>
              <Badge variant="gold" size="sm">
                Target: {xpRequiredForNext.toLocaleString()} XP
              </Badge>
            </div>

            {/* Circular Progress Gauge */}
            <div className="my-3 d-flex justify-content-center">
              <CircularProgress value={progressPercent} size={140} strokeWidth={11} color="#f5b83d">
                <span className="display-6 fw-bold text-white leading-none">{progressPercent}%</span>
                <span className="text-secondary small" style={{ fontSize: '0.75rem' }}>to Level {nextLevel}</span>
              </CircularProgress>
            </div>

            {/* Linear Progress Bar with Shimmer */}
            <div className="mt-3">
              <div className="d-flex justify-content-between text-secondary small mb-2">
                <span>{xp.toLocaleString()} XP</span>
                <span className="text-gold fw-semibold">{xpRequiredForNext.toLocaleString()} XP</span>
              </div>
              <ProgressBar value={progressPercent} height={10} variant="gold" animated />
              <div className="p-2 rounded-3 bg-surface border border-subtle mt-3 text-start">
                <p className="text-secondary small mb-0" style={{ fontSize: '0.78rem' }}>
                  💡 <strong>Pro Tip:</strong> Earn <strong className="text-white">{xpRemaining.toLocaleString()} more XP</strong> to unlock the <strong>{nextLevelReward}</strong> allocation and ascend to <strong>Velocity Platinum</strong> status!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelHero;
