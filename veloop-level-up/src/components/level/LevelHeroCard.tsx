import React, { useMemo } from 'react';
import { useXP } from '../../hooks/useXP';
import { getTierByLevel, getNextTier } from '../../data/premiumTiersData';
import LevelBadge from '../common/LevelBadge';
import {
  TbSparkles,
  TbTrendingUp,
  TbCoins,
  TbTarget,
  TbShieldCheck,
  TbArrowUpRight,
} from 'react-icons/tb';
import { Link } from 'react-router-dom';

export const LevelHeroCard: React.FC = () => {
  const {
    xp,
    level: userLevel,
    xpRequiredForNext,
    xpRemaining,
    progressPercent,
    customerProfile,
  } = useXP();

  const currentTier = getTierByLevel(userLevel);
  const nextTier = getNextTier(userLevel);

  // Friendly time-of-day greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const hasName = Boolean(customerProfile.name && customerProfile.name.trim());

  return (
    <div className="hero-level-card p-4 p-md-5 mb-4 position-relative">
      {/* Decorative ambient elements */}
      <div
        className="hero-glow-ambient"
        style={{
          background: `radial-gradient(circle, ${currentTier.gradient.glow} 0%, transparent 70%)`,
        }}
      />
      <div className="hero-mesh-grid" />

      <div className="row align-items-center g-4 g-lg-5 position-relative" style={{ zIndex: 1 }}>
        {/* Left Column: Hero Badge & Emblem Showcase */}
        <div className="col-12 col-md-5 col-lg-4 text-center">
          <div className="hero-badge-container">
            <LevelBadge
              level={userLevel}
              size="hero"
              showGlow={true}
              status="current"
            />
          </div>

          <div className="mt-3">
            <span
              className="badge rounded-pill px-3 py-1 fw-bold text-uppercase tracking-wider shadow-sm"
              style={{
                background: currentTier.gradient.secondary,
                color: currentTier.gradient.accent,
                border: `1px solid ${currentTier.gradient.border}`,
                fontSize: '0.74rem',
              }}
            >
              Active Level {userLevel} • {currentTier.finishName}
            </span>
            <h4 className="text-white fw-bold mt-2 mb-1">{currentTier.name}</h4>
            <span className="small text-secondary">{currentTier.subtitle}</span>
          </div>
        </div>

        {/* Right Column: User Greeting, XP Progress Bar & Metrics */}
        <div className="col-12 col-md-7 col-lg-8">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <span className="text-secondary small fw-semibold text-uppercase tracking-wider" style={{ fontSize: '0.72rem' }}>
              Verified Membership Portal
            </span>
            <span className="badge rounded-pill bg-success-subtle text-success border border-success px-2.5 py-0.5 small d-inline-flex align-items-center gap-1">
              <TbShieldCheck size={13} /> Active Tier Status
            </span>
          </div>

          <h2 className="text-white fw-bold display-6 mb-2">
            {hasName ? (
              <>
                {greeting}, <span style={{ color: currentTier.gradient.accent }}>{customerProfile.name}</span>
              </>
            ) : (
              <>
                Welcome, <span style={{ color: currentTier.gradient.accent }}>{currentTier.name} Member</span>
              </>
            )}
          </h2>

          <p className="text-secondary fs-6 mb-4" style={{ maxWidth: '620px', lineHeight: 1.6 }}>
            {currentTier.summary} Currently operating with a{' '}
            <strong className="text-white">{currentTier.multiplier}</strong> earning boost across all simulated activities.
          </p>

          {/* XP Progress Bar Section */}
          <div className="p-3.5 rounded-4 bg-surface border border-subtle mb-4">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <span className="text-secondary small fw-semibold d-flex align-items-center gap-1">
                <TbSparkles size={14} className="text-gold" />
                Progress to {nextTier ? nextTier.name : 'Max Apex Rank'}
              </span>
              <span className="text-white fw-bold small" style={{ fontSize: '0.9rem' }}>
                {progressPercent}% Complete
              </span>
            </div>

            {/* Glowing Custom Progress Bar */}
            <div className="xp-progress-track mb-2.5">
              <div
                className="xp-progress-bar-fill"
                style={{
                  width: `${Math.min(100, Math.max(0, progressPercent))}%`,
                  background: `linear-gradient(90deg, ${currentTier.gradient.secondary} 0%, ${currentTier.gradient.primary} 60%, ${currentTier.gradient.accent} 100%)`,
                  boxShadow: `0 0 12px ${currentTier.gradient.glow}`,
                }}
              />
            </div>

            {/* XP Breakdown Row */}
            <div className="d-flex flex-wrap align-items-center justify-content-between text-secondary small gap-2">
              <div className="d-flex align-items-baseline gap-1">
                <span className="text-muted">Current:</span>
                <strong className="text-white">{xp.toLocaleString()} XP</strong>
              </div>
              <div className="d-flex align-items-baseline gap-1">
                <span className="text-muted">Target:</span>
                <strong className="text-gold">{xpRequiredForNext.toLocaleString()} XP</strong>
              </div>
              <div className="text-info fw-semibold">
                {nextTier ? (
                  <span>
                    <strong>{xpRemaining.toLocaleString()} XP</strong> remaining to rank up
                  </span>
                ) : (
                  <span className="text-gold">Peak Apex Status Reached!</span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="row g-2 g-sm-3">
            <div className="col-6 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
                <span className="text-secondary small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                  Active Multiplier
                </span>
                <span className="h4 text-white fw-bold mb-0 d-flex align-items-center gap-1">
                  <TbTrendingUp size={18} className="text-gold" />
                  {currentTier.multiplier}
                </span>
                <span className="text-muted d-block mt-1" style={{ fontSize: '0.72rem' }}>
                  {currentTier.finishName}
                </span>
              </div>
            </div>

            <div className="col-6 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
                <span className="text-secondary small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                  Next Level
                </span>
                <span className="h4 text-white fw-bold mb-0 d-flex align-items-center gap-1">
                  <TbTarget size={18} className="text-info" />
                  Level {nextTier ? nextTier.level : '8'}
                </span>
                <span className="text-muted d-block mt-1" style={{ fontSize: '0.72rem' }}>
                  {nextTier ? nextTier.name : 'Zenith Reached'}
                </span>
              </div>
            </div>

            <div className="col-12 col-sm-4">
              <div className="p-3 rounded-3 bg-surface border border-warning h-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="text-gold small text-uppercase tracking-wider d-block mb-1" style={{ fontSize: '0.68rem', fontWeight: 600 }}>
                    Milestone Award
                  </span>
                  <span className="h5 text-gold fw-bold mb-0 d-flex align-items-center gap-1">
                    <TbCoins size={18} />
                    {nextTier ? nextTier.rewardValue : 'Permanent Privileges'}
                  </span>
                </div>
                <Link
                  to="/play-earn"
                  className="small text-decoration-none text-warning d-inline-flex align-items-center gap-1 mt-2 fw-semibold"
                  style={{ fontSize: '0.75rem' }}
                >
                  Earn XP in Arcade <TbArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelHeroCard;
