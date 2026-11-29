import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Badge from '../components/common/Badge';
import { useXP } from '../hooks/useXP';
import XPActivity from '../components/activity/XPActivity';
import {
  TrendingUp,
  Zap,
  Gift,
  UserRound,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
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

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const hasName = Boolean(customerProfile.name && customerProfile.name.trim());

  return (
    <div className="dashboard-page-container">
      {/* Compliance banner */}
      <DisclaimerBanner />

      {/* 1. Welcome & Current Level Summary Card */}
      <div className="veloop-card p-4 p-md-5 mb-4 position-relative overflow-hidden">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
          <div className="d-flex align-items-center gap-2">
            <Badge variant="gold" size="sm">
              Level {level}
            </Badge>
            <span className="text-secondary small">
              {customerProfile.tierStatus}
            </span>
          </div>

          {!hasName && (
            <button
              type="button"
              className="btn btn-sm btn-outline-warning rounded-pill px-3 py-1 small d-inline-flex align-items-center gap-1"
              onClick={openProfileModal}
              style={{ fontSize: '0.78rem' }}
            >
              <UserRound size={14} /> Set Up Your Profile
            </button>
          )}
        </div>

        <h2 className="text-white fw-bold mb-2">
          {hasName ? (
            <>
              {greeting}, <span className="text-gold">{customerProfile.name}</span>
            </>
          ) : (
            <>
              Welcome to <span className="text-gold">VELOOP</span>
            </>
          )}
        </h2>

        <p className="text-secondary fs-6 mb-4" style={{ maxWidth: '640px' }}>
          Track your rewards progress, earn XP by playing games and completing activities, and unlock exclusive tier benefits.
        </p>

        {/* Core Metrics: Current Level, Total XP, Next Level Target */}
        <div className="row g-3 pt-2">
          <div className="col-12 col-sm-4">
            <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
              <div className="d-flex align-items-center gap-2 mb-1">
                <TrendingUp size={16} className="text-gold" />
                <span className="text-secondary small text-uppercase" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                  Current Level
                </span>
              </div>
              <h3 className="text-white fw-bold mb-0">Level {level}</h3>
              <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                {customerProfile.tierStatus}
              </span>
            </div>
          </div>

          <div className="col-12 col-sm-4">
            <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
              <div className="d-flex align-items-center gap-2 mb-1">
                <Zap size={16} className="text-gold" />
                <span className="text-secondary small text-uppercase" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                  Total XP
                </span>
              </div>
              <h3 className="text-white fw-bold mb-0">{xp.toLocaleString()} XP</h3>
              <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                {progressPercent}% to Level {nextLevel}
              </span>
            </div>
          </div>

          <div className="col-12 col-sm-4">
            <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
              <div className="d-flex align-items-center gap-2 mb-1">
                <Gift size={16} className="text-info" />
                <span className="text-secondary small text-uppercase" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                  Needed For Level {nextLevel}
                </span>
              </div>
              <h3 className="text-white fw-bold mb-0">{xpRemaining.toLocaleString()} XP</h3>
              <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                Target: {xpRequiredForNext.toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar to Next Level */}
        <div className="mt-4 pt-2">
          <div className="d-flex justify-content-between align-items-center small mb-1">
            <span className="text-secondary">
              Progress to Level {nextLevel}
            </span>
            <span className="text-gold fw-semibold">
              {xp.toLocaleString()} / {xpRequiredForNext.toLocaleString()} XP ({progressPercent}%)
            </span>
          </div>
          <div className="progress" style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)' }}>
            <div
              className="progress-bar bg-warning"
              role="progressbar"
              style={{ width: `${progressPercent}%` }}
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      </div>

      {/* 2. Next Reward Card */}
      <div className="veloop-card p-4 p-md-5 mb-4">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-8">
            <div className="d-flex align-items-center gap-2 mb-2">
              <Badge variant="gold" size="sm">
                Next Reward
              </Badge>
              <span className="text-secondary small">Unlocks at Level {nextLevel}</span>
            </div>
            <h4 className="text-white fw-bold mb-2 d-flex align-items-center gap-2">
              <Gift size={22} className="text-gold" />
              {nextLevelReward}
            </h4>
            <p className="text-secondary small mb-0">
              Reach <strong>{xpRequiredForNext.toLocaleString()} XP</strong> ({xpRemaining.toLocaleString()} XP remaining) to unlock this reward and advance your tier privileges.
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <Link
              to="/rewards"
              className="btn btn-warning px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2 rounded-3 text-dark text-decoration-none"
            >
              <Gift size={16} /> View Rewards
            </Link>
          </div>
        </div>
      </div>

      {/* 3. XP Activity Ledger */}
      <XPActivity />
    </div>
  );
};

export default DashboardPage;
