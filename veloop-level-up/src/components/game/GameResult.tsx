import React from 'react';
import { Trophy, RotateCcw, Home, Gem, Zap, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge';

interface GameResultProps {
  score: number;
  xpEarned: number;
  onPlayAgain: () => void;
}

export const GameResult: React.FC<GameResultProps> = ({ score, xpEarned, onPlayAgain }) => {
  // Determine performance message based on taps
  let performanceTitle = 'Reflex Novice';
  let performanceDesc = 'A respectable start! Practice to push your speed over 50 taps.';
  let badgeVariant: 'gold' | 'blue' | 'purple' | 'green' = 'blue';

  if (score >= 90) {
    performanceTitle = 'Velocity Apex Master!';
    performanceDesc = 'Incredible blistering speed! You achieved the maximum tier demo XP payout.';
    badgeVariant = 'gold';
  } else if (score >= 60) {
    performanceTitle = 'Rapid Reflex Pro!';
    performanceDesc = 'Superb performance! Your coordination is well above average.';
    badgeVariant = 'purple';
  } else if (score >= 30) {
    performanceTitle = 'Swift Contender!';
    performanceDesc = 'Great round! You easily cleared the tier-2 score milestone.';
    badgeVariant = 'green';
  }

  return (
    <div className="game-result-view text-center py-4 px-2 max-w-lg mx-auto">
      <div className="mx-auto mb-3" style={{ width: '80px', height: '80px' }}>
        <div className="rounded-circle bg-warning-subtle text-warning d-flex align-items-center justify-content-center w-100 h-100 shadow-lg">
          <Trophy size={42} className="text-gold animate-bounce" />
        </div>
      </div>

      <Badge variant={badgeVariant} size="md" className="mb-2">
        {performanceTitle}
      </Badge>

      <h2 className="text-white fw-bold mb-1">Session Complete!</h2>
      <p className="text-secondary small mb-4">{performanceDesc}</p>

      {/* Score Summary Box */}
      <div className="row g-3 mb-4">
        <div className="col-6">
          <div className="p-3 rounded-3 bg-surface border border-subtle">
            <span className="text-muted small d-block mb-1">TOTAL TAPS</span>
            <span className="h3 mb-0 fw-bold text-white d-flex align-items-center justify-content-center gap-1">
              <Zap size={22} className="text-warning" /> {score}
            </span>
          </div>
        </div>

        <div className="col-6">
          <div className="p-3 rounded-3 bg-surface border border-warning">
            <span className="text-muted small d-block mb-1">DEMO XP EARNED</span>
            <span className="h3 mb-0 fw-bold text-gold d-flex align-items-center justify-content-center gap-1">
              <Gem size={22} /> +{xpEarned}
            </span>
          </div>
        </div>
      </div>

      {/* Credit confirmation info */}
      <div className="p-3 rounded-3 bg-dark border border-subtle text-start mb-4">
        <div className="d-flex align-items-center gap-2">
          <Award size={18} className="text-success" />
          <span className="small text-white fw-semibold">Deposited into VELOOP Balance</span>
        </div>
        <p className="text-secondary small mb-0 mt-1" style={{ fontSize: '0.75rem' }}>
          Your +{xpEarned} XP bonus has been automatically added to your Level-Up progress and recorded in your XP Activity history.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
        <button
          type="button"
          className="btn btn-warning px-4 py-2 fw-bold rounded-pill text-dark d-flex align-items-center justify-content-center gap-2 shadow"
          onClick={onPlayAgain}
        >
          <RotateCcw size={18} /> Play Again
        </button>
        <Link
          to="/Lvl-Dashboard"
          className="btn btn-outline-secondary px-4 py-2 text-white rounded-pill d-flex align-items-center justify-content-center gap-2"
        >
          <Home size={18} /> Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default GameResult;
