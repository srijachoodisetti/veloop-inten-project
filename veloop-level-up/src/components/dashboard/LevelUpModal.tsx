import React from 'react';
import { useXP } from '../../hooks/useXP';
import { Gem, Trophy, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LevelUpModal: React.FC = () => {
  const { levelUpModalOpen, unlockedLevelReward, closeLevelUpModal } = useXP();

  if (!levelUpModalOpen || !unlockedLevelReward) return null;

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3 animate-fade-in">
      {/* Confetti Particle Layer */}
      <div className="confetti-container" aria-hidden="true">
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className={`confetti-piece confetti-${(i % 5) + 1}`} />
        ))}
      </div>

      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-lg w-100 position-relative text-center border-gold-glow">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={closeLevelUpModal}
          aria-label="Close Level-Up Modal"
        >
          <X size={20} />
        </button>

        {/* Celebration Trophy Icon */}
        <div className="celebration-trophy-wrapper mx-auto mb-3 position-relative d-inline-block">
          <div
            className="rounded-circle bg-warning-subtle text-warning d-flex align-items-center justify-content-center shadow-lg"
            style={{ width: '88px', height: '88px' }}
          >
            <Trophy size={48} className="text-gold animate-bounce" />
          </div>
          <span className="celebration-sparkle-pill position-absolute bottom-0 start-50 translate-middle-x badge bg-gold text-dark px-3 py-1 rounded-pill fw-bold small">
            PROMOTED!
          </span>
        </div>

        <h2 className="text-white fw-bold mb-1">LEVEL UP ACHIEVED!</h2>
        <h4 className="text-gold fw-bold mb-3">Welcome to Level {unlockedLevelReward.level}</h4>

        <p className="text-secondary small mb-4">
          Congratulations! Your dedicated engagement has elevated your VELOOP status. The upcoming tier rewards have been credited to your simulated profile.
        </p>

        {/* Unlocked Reward Pod */}
        <div className="p-3 rounded-3 bg-surface border border-warning mb-4 text-start">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="text-secondary small fw-semibold text-uppercase">Unlocked Grant</span>
            <span className="badge bg-success-subtle text-success small">Credited</span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="p-2 rounded-2 bg-warning-subtle text-warning">
              <Gem size={24} />
            </div>
            <div>
              <h5 className="text-white fw-bold mb-0">{unlockedLevelReward.reward}</h5>
              <span className="text-gold small fw-semibold">+{unlockedLevelReward.ves} Simulated VEs Added</span>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
          <Link
            to="/rewards"
            className="btn btn-warning px-4 py-2 fw-semibold rounded-pill text-dark d-flex align-items-center justify-content-center gap-2"
            onClick={closeLevelUpModal}
          >
            View in Rewards Catalog <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            className="btn btn-outline-secondary px-4 py-2 text-white rounded-pill"
            onClick={closeLevelUpModal}
          >
            Continue Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelUpModal;
