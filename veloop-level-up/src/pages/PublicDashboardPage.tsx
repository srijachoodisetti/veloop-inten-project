import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Badge from '../components/common/Badge';
import {
  TrendingUp,
  Zap,
  Gift,
  Gamepad2,
  LogIn,
  UserPlus,
  ArrowRight,
  Lock,
  Coins,
  ChevronRight,
  Trophy,
} from 'lucide-react';

export const PublicDashboardPage: React.FC = () => {
  const { isAuthenticated, currentUser } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="public-dashboard-page" style={{ minHeight: '100vh', backgroundColor: '#161827' }}>
      {/* 1. Public Top Navigation Header */}
      <header
        className="veloop-topbar d-flex align-items-center justify-content-between px-3 px-md-4 sticky-top border-bottom"
        style={{
          backgroundColor: 'rgba(22, 24, 39, 0.95)',
          backdropFilter: 'blur(12px)',
          borderColor: '#262e49',
          height: '70px',
          zIndex: 1000,
        }}
      >
        {/* Brand Logo */}
        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="d-flex align-items-center gap-2 brand-logo text-decoration-none">
            <div className="logo-icon-box d-flex align-items-center justify-content-center">
              <span className="fw-bold text-gold" style={{ fontSize: '1.2rem' }}>
                V
              </span>
            </div>
            <div className="d-flex flex-column">
              <span className="brand-title fw-bold text-white tracking-wide">
                VELOOP<span className="text-gold">.</span>
              </span>
              <span className="brand-subtitle text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>
                Rewards Hub
              </span>
            </div>
          </Link>

          <span className="badge bg-secondary-subtle text-secondary border border-secondary px-2 py-1 rounded-pill small d-none d-sm-inline-flex align-items-center gap-1" style={{ fontSize: '0.72rem' }}>
            <span className="dot bg-warning rounded-circle d-inline-block" style={{ width: 6, height: 6 }} />
            Basic Dashboard Preview
          </span>
        </div>

        {/* Navigation Actions */}
        <div className="d-flex align-items-center gap-2 gap-sm-3">
          {isAuthenticated ? (
            <div className="d-flex align-items-center gap-2">
              <span className="text-secondary small d-none d-md-inline">
                Signed in as <strong className="text-white">{currentUser?.displayName || currentUser?.email}</strong>
              </span>
              <button
                type="button"
                className="btn btn-warning btn-sm fw-semibold text-dark rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                onClick={() => navigate('/Lvl-Dashboard')}
              >
                Go to Main Dashboard <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-outline-secondary btn-sm text-white rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                style={{ borderColor: '#262e49' }}
              >
                <LogIn size={14} className="text-gold" />
                <span>Sign In</span>
              </Link>
              <Link
                to="/register"
                className="btn btn-warning btn-sm fw-semibold text-dark rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
              >
                <UserPlus size={14} />
                <span className="d-none d-xs-inline">Create Account</span>
                <span className="d-inline d-xs-none">Register</span>
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Main Content Container */}
      <div className="container-xl px-3 px-md-4 py-4">
        {/* Compliance Notice Banner */}
        <DisclaimerBanner />

        {/* 2. Hero Welcome Section */}
        <div
          className="veloop-card p-4 p-md-5 mb-4 position-relative overflow-hidden rounded-4"
          style={{
            background: 'linear-gradient(135deg, rgba(28, 32, 53, 0.95) 0%, rgba(20, 23, 38, 0.98) 100%)',
            border: '1px solid rgba(245, 184, 61, 0.25)',
          }}
        >
          {/* Subtle gold glow in background */}
          <div
            className="position-absolute top-0 end-0 rounded-circle"
            style={{
              width: 320,
              height: 320,
              background: 'radial-gradient(circle, rgba(245, 184, 61, 0.08) 0%, transparent 70%)',
              pointerEvents: 'none',
              transform: 'translate(30%, -30%)',
            }}
          />

          <div className="row align-items-center gy-4">
            <div className="col-12 col-lg-8">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <Badge variant="gold" size="sm">
                  First-Time Guest Overview
                </Badge>
                <Badge variant="blue" size="sm">
                  8 Loyalty Tiers
                </Badge>
                <Badge variant="purple" size="sm">
                  8 Interactive Mini-Games
                </Badge>
              </div>

              <h1 className="text-white fw-bold mb-3 display-6">
                Welcome to <span className="text-gold">VELOOP Rewards</span>
              </h1>

              <p className="text-secondary fs-6 mb-4" style={{ maxWidth: '640px', lineHeight: 1.6 }}>
                You are currently exploring the <strong>Basic Dashboard Preview</strong>. Sign in to access your
                personal authenticated dashboard, save XP to Cloud Firestore, climb loyalty tiers, and redeem real financial perks.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link
                  to="/login"
                  className="btn btn-warning px-4 py-2 fw-semibold text-dark rounded-pill d-inline-flex align-items-center gap-2 shadow-sm"
                >
                  <LogIn size={16} /> Sign In to Main Dashboard
                </Link>
                <Link
                  to="/register"
                  className="btn btn-outline-light px-4 py-2 fw-medium rounded-pill d-inline-flex align-items-center gap-2"
                  style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                >
                  <UserPlus size={16} /> Create Free Account
                </Link>
              </div>
            </div>

            {/* Quick Starter Stat Preview */}
            <div className="col-12 col-lg-4">
              <div
                className="p-3 p-md-4 rounded-3 border"
                style={{ backgroundColor: '#191c2e', borderColor: '#262e49' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="text-secondary small fw-semibold text-uppercase" style={{ fontSize: '0.72rem' }}>
                    Starter Membership
                  </span>
                  <Badge variant="gold" size="sm">
                    Level 1 • Bronze
                  </Badge>
                </div>

                <div className="d-flex align-items-baseline gap-2 mb-1">
                  <span className="display-6 fw-bold text-white">0</span>
                  <span className="text-gold fw-semibold">XP</span>
                </div>
                <p className="text-muted small mb-3" style={{ fontSize: '0.78rem' }}>
                  Progress to Level 2: 1,000 XP required
                </p>

                {/* Simulated Progress Bar */}
                <div className="progress mb-2" style={{ height: '8px', backgroundColor: '#131522' }}>
                  <div
                    className="progress-bar bg-gold-gradient"
                    role="progressbar"
                    style={{ width: '15%' }}
                    aria-valuenow={15}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                <div className="d-flex justify-content-between text-secondary small" style={{ fontSize: '0.7rem' }}>
                  <span>Level 1 (0 XP)</span>
                  <span>Level 2 (1,000 XP)</span>
                </div>

                <div className="mt-3 pt-3 border-top border-dark text-center">
                  <Link
                    to="/login"
                    className="text-gold text-decoration-none small fw-semibold d-inline-flex align-items-center gap-1 hover-underline"
                  >
                    Sign in to track your personal XP <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Three Highlight Cards (Why Join VELOOP) */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="veloop-card p-3 p-md-4 rounded-3 h-100 border border-subtle">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 36, height: 36, backgroundColor: 'rgba(245, 184, 61, 0.15)', color: '#f5b83d' }}
                >
                  <TrendingUp size={18} />
                </div>
                <h5 className="text-white fw-bold mb-0 fs-6">8 Progression Tiers</h5>
              </div>
              <p className="text-secondary small mb-3">
                Advance from Novice Initiate to Apex Black Elite. Each level unlocks real fee discounts and perks.
              </p>
              <Link to="/login" className="text-warning small text-decoration-none fw-medium d-inline-flex align-items-center gap-1">
                View Roadmap after sign-in <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="veloop-card p-3 p-md-4 rounded-3 h-100 border border-subtle">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 36, height: 36, backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}
                >
                  <Gamepad2 size={18} />
                </div>
                <h5 className="text-white fw-bold mb-0 fs-6">5 Skill Mini-Games</h5>
              </div>
              <p className="text-secondary small mb-3">
                Test reflexes, memory, and logic. Earn +50 to +150 XP per session verified with anti-cheat protection.
              </p>
              <Link to="/login" className="text-info small text-decoration-none fw-medium d-inline-flex align-items-center gap-1">
                Play & earn after sign-in <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="veloop-card p-3 p-md-4 rounded-3 h-100 border border-subtle">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 36, height: 36, backgroundColor: 'rgba(129, 140, 248, 0.15)', color: '#818cf8' }}
                >
                  <Gift size={18} />
                </div>
                <h5 className="text-white fw-bold mb-0 fs-6">Simulated Rewards</h5>
              </div>
              <p className="text-secondary small mb-3">
                Redeem earned VE points for vouchers, trading fee rebates, crypto boosters, and exclusive merch.
              </p>
              <Link to="/login" className="text-purple small text-decoration-none fw-medium d-inline-flex align-items-center gap-1">
                Browse catalog after sign-in <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Interactive Mini-Games Showcase */}
        <div className="veloop-card p-4 p-md-5 mb-4 rounded-4 border border-subtle">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <Gamepad2 size={18} className="text-gold" />
                <h3 className="text-white fw-bold mb-0 h5">Interactive Mini-Games Preview</h3>
              </div>
              <p className="text-secondary small mb-0">
                Play skill-based challenges to earn daily XP and boost your tier status.
              </p>
            </div>
            <Link
              to="/login"
              className="btn btn-outline-warning btn-sm rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
            >
              <LogIn size={14} /> Sign In to Play All
            </Link>
          </div>

          <div className="row g-3">
            {/* Game 1: Quick Tap */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-warning-subtle text-warning small px-2 py-1 rounded">Quick Tap</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +100 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Speed Click Challenge</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Tap the target button as many times as possible within a 10-second timer to claim XP tiers.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 2: Memory Match */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-info-subtle text-info small px-2 py-1 rounded">Memory Match</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +120 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Pair Concentration</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Flip cards, remember crypto and fintech symbol positions, and match pairs in minimal moves.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 3: Speed Reaction */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-success-subtle text-success small px-2 py-1 rounded">Speed Reaction</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +100 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Millisecond Reflex</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Wait for the green signal and click instantly. Benchmark your reaction time down to the millisecond.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 4: Brain Quiz */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-primary-subtle text-primary small px-2 py-1 rounded">Brain Quiz</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +150 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Fintech & Tech IQ</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Answer curated questions on digital finance, security, and algorithms before the timer expires.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 5: Number Sequence */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-purple-subtle text-purple small px-2 py-1 rounded" style={{ color: '#c084fc' }}>
                    Number Sequence
                  </span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +120 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Pattern Recognition</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Analyze numerical progressions, identify missing mathematical values, and unlock multiplier bonuses.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 6: Coin Catcher */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-warning-subtle text-warning small px-2 py-1 rounded">Coin Catcher</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +150 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Crypto Vault Collector</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Catch falling gold tokens (+10) and gems (+25) in your vault while dodging penalty bombs.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 7: Color Pattern */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-info-subtle text-info small px-2 py-1 rounded">Color Pattern</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +140 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Cyber Memory Matrix</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Replicate progressive glowing cyber audio-visual sequences with increasing speed and stages.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Game 8: Word Scramble */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="badge bg-success-subtle text-success small px-2 py-1 rounded">Word Scramble</span>
                  <span className="text-gold small fw-bold d-inline-flex align-items-center gap-1">
                    <Zap size={13} /> +140 XP
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Fintech Word Decoder</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.8rem' }}>
                  Decipher scrambled anagrams to solve 5 essential blockchain and financial technology terms.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-light rounded-pill w-100 d-flex align-items-center justify-content-center gap-1"
                  style={{ fontSize: '0.78rem' }}
                >
                  <Lock size={12} className="text-gold" /> Sign In to Play
                </Link>
              </div>
            </div>

            {/* Unlocking All Games CTA Card */}
            <div className="col-12 col-md-6 col-lg-4">
              <div
                className="p-3 rounded-3 border h-100 d-flex flex-column justify-content-center text-center"
                style={{ backgroundColor: 'rgba(245, 184, 61, 0.05)', borderColor: 'rgba(245, 184, 61, 0.3)' }}
              >
                <Trophy size={24} className="text-gold mx-auto mb-2" />
                <h6 className="text-white fw-bold mb-1">Save High Scores & XP</h6>
                <p className="text-secondary small mb-3" style={{ fontSize: '0.78rem' }}>
                  Create an account or sign in to save your game sessions directly to Cloud Firestore.
                </p>
                <Link
                  to="/register"
                  className="btn btn-sm btn-warning rounded-pill fw-semibold text-dark mx-auto px-4"
                  style={{ fontSize: '0.78rem' }}
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Rewards Showcase Preview */}
        <div className="veloop-card p-4 p-md-5 mb-4 rounded-4 border border-subtle">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <Gift size={18} className="text-gold" />
                <h3 className="text-white fw-bold mb-0 h5">Rewards Catalogue Preview</h3>
              </div>
              <p className="text-secondary small mb-0">
                Redeem your earned VEs for perks, vouchers, fee rebates, and VIP privileges.
              </p>
            </div>
            <Link
              to="/login"
              className="btn btn-outline-warning btn-sm rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
            >
              <LogIn size={14} /> Sign In to Redeem
            </Link>
          </div>

          <div className="row g-3">
            {/* Reward 1 */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <Badge variant="blue" size="sm">
                    Fintech Perk
                  </Badge>
                  <span className="text-gold fw-bold small d-inline-flex align-items-center gap-1">
                    <Coins size={12} /> 250 VEs
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">5% Crypto Cashback Voucher</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.75rem' }}>
                  Boost all crypto swap rewards by an extra 5% for 30 consecutive calendar days.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-secondary text-secondary rounded-pill w-100 small"
                  style={{ fontSize: '0.75rem' }}
                >
                  Sign In to Claim
                </Link>
              </div>
            </div>

            {/* Reward 2 */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <Badge variant="green" size="sm">
                    Rebate Pass
                  </Badge>
                  <span className="text-gold fw-bold small d-inline-flex align-items-center gap-1">
                    <Coins size={12} /> 400 VEs
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">Zero Exchange Fee Pass</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.75rem' }}>
                  Enjoy 0% trading and exchange commission on up to $5,000 in monthly volume.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-secondary text-secondary rounded-pill w-100 small"
                  style={{ fontSize: '0.75rem' }}
                >
                  Sign In to Claim
                </Link>
              </div>
            </div>

            {/* Reward 3 */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <Badge variant="purple" size="sm">
                    Game Boost
                  </Badge>
                  <span className="text-gold fw-bold small d-inline-flex align-items-center gap-1">
                    <Coins size={12} /> 150 VEs
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">2.0x Tap XP Multiplier</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.75rem' }}>
                  Doubles all XP earned in the Quick Tap challenge for 48 hours.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-secondary text-secondary rounded-pill w-100 small"
                  style={{ fontSize: '0.75rem' }}
                >
                  Sign In to Claim
                </Link>
              </div>
            </div>

            {/* Reward 4 */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="p-3 rounded-3 bg-surface border border-subtle h-100 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <Badge variant="gold" size="sm">
                    VIP Access
                  </Badge>
                  <span className="text-gold fw-bold small d-inline-flex align-items-center gap-1">
                    <Coins size={12} /> 1,200 VEs
                  </span>
                </div>
                <h6 className="text-white fw-bold mb-1">VIP Concierge Service</h6>
                <p className="text-secondary small mb-3 flex-grow-1" style={{ fontSize: '0.75rem' }}>
                  24/7 dedicated support priority queue and annual private portfolio review.
                </p>
                <Link
                  to="/login"
                  className="btn btn-sm btn-outline-secondary text-secondary rounded-pill w-100 small"
                  style={{ fontSize: '0.75rem' }}
                >
                  Sign In to Claim
                </Link>
              </div>
            </div>
          </div>
        </div>


        {/* 7. Footer */}
        <footer className="text-center py-4 border-top border-dark text-secondary small">
          <p className="mb-1">
            VELOOP Rewards &copy; {new Date().getFullYear()} &bull; Professional Level-Up Gamification Platform
          </p>
          <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>
            Simulated prototype rewards economy. Educational & gamification demonstration purposes only.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PublicDashboardPage;
