import React from 'react';
import { Zap, Timer, Target, Award, Play, ShieldAlert } from 'lucide-react';
import Badge from '../common/Badge';

interface GameStartProps {
  onStartGame: () => void;
  highScore: number;
}

export const GameStart: React.FC<GameStartProps> = ({ onStartGame, highScore }) => {
  return (
    <div className="game-start-view text-center py-4 px-2">
      <div className="mx-auto mb-3" style={{ width: '72px', height: '72px' }}>
        <div className="rounded-circle bg-warning-subtle text-warning d-flex align-items-center justify-content-center w-100 h-100 shadow-md">
          <Zap size={36} className="text-gold" />
        </div>
      </div>

      <h2 className="text-white fw-bold mb-2">Quick Tap Challenge</h2>
      <p className="text-secondary lead fs-6 mb-4 max-w-lg mx-auto">
        Test your hand-eye coordination and reflex speed. Tap the target as many times as possible within the 20-second window!
      </p>

      {/* Rules & Reward Breakdown */}
      <div className="row g-3 justify-content-center max-w-lg mx-auto mb-4">
        <div className="col-12 col-sm-4">
          <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
            <Timer size={20} className="text-info mb-1" />
            <span className="d-block text-white fw-bold">20 Seconds</span>
            <span className="text-muted small" style={{ fontSize: '0.72rem' }}>Duration</span>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
            <Target size={20} className="text-gold mb-1" />
            <span className="d-block text-white fw-bold">1 Tap = 1 Pt</span>
            <span className="text-muted small" style={{ fontSize: '0.72rem' }}>Score Metric</span>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="p-3 rounded-3 bg-surface border border-subtle h-100">
            <Award size={20} className="text-success mb-1" />
            <span className="d-block text-white fw-bold">Up to 150 XP</span>
            <span className="text-muted small" style={{ fontSize: '0.72rem' }}>Demo XP Reward</span>
          </div>
        </div>
      </div>

      {/* Scoring Rule Disclosure */}
      <div className="p-3 rounded-3 bg-surface border border-subtle max-w-lg mx-auto text-start mb-4">
        <div className="d-flex align-items-center gap-2 mb-1">
          <ShieldAlert size={16} className="text-warning" />
          <span className="small text-white fw-semibold">Demo XP Award Rule</span>
        </div>
        <p className="text-secondary small mb-0" style={{ fontSize: '0.78rem' }}>
          • 1 to 29 taps: <strong>30 XP</strong><br />
          • 30 to 59 taps: <strong>75 XP</strong><br />
          • 60 to 89 taps: <strong>110 XP</strong><br />
          • 90+ taps: <strong>150 XP (Max cap per run)</strong><br />
          <em>All XP earned is immediately deposited into your simulated VELOOP Level-Up balance.</em>
        </p>
      </div>

      {highScore > 0 && (
        <div className="mb-4">
          <Badge variant="purple" size="md">
            Personal Best: {highScore} taps
          </Badge>
        </div>
      )}

      <div>
        <button
          type="button"
          className="btn btn-warning btn-lg px-5 py-3 fw-bold rounded-pill text-dark d-inline-flex align-items-center gap-2 shadow-lg"
          onClick={onStartGame}
        >
          <Play size={20} fill="#121421" /> Start 20-Second Challenge
        </button>
      </div>
    </div>
  );
};

export default GameStart;
