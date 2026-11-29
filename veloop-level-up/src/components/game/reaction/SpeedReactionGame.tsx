import React, { useState, useEffect, useRef } from 'react';
import { useXP } from '../../../hooks/useXP';
import { ArrowLeft, Timer, RotateCcw, AlertTriangle, Zap, Award } from 'lucide-react';
import Badge from '../../common/Badge';

type ReactionState = 'idle' | 'waiting' | 'ready' | 'too-early' | 'round-result' | 'finished';

interface SpeedReactionGameProps {
  onBack: () => void;
}

const getCurrentTime = (): number => {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
};

export const SpeedReactionGame: React.FC<SpeedReactionGameProps> = ({ onBack }) => {
  const { recordGameSession } = useXP();

  const [gameState, setGameState] = useState<ReactionState>('idle');
  const [currentRound, setCurrentRound] = useState(1);
  const [roundTimes, setRoundTimes] = useState<number[]>([]);
  const [latestTime, setLatestTime] = useState<number | null>(null);
  const [resultData, setResultData] = useState<{
    avgTime: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
    hitDailyCap: boolean;
  } | null>(null);

  const startTimeRef = useRef<number>(0);
  const delayTimerRef = useRef<number | null>(null);

  const totalRounds = 3;

  const startRound = () => {
    setGameState('waiting');
    setLatestTime(null);

    // Random delay between 1.6s and 4.2s
    const randomDelay = Math.floor(Math.random() * 2600) + 1600;

    if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    delayTimerRef.current = window.setTimeout(() => {
      startTimeRef.current = getCurrentTime();
      setGameState('ready');
    }, randomDelay);
  };

  useEffect(() => {
    return () => {
      if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    };
  }, []);

  const handleArenaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (gameState === 'waiting') {
      // Too early click!
      if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
      setGameState('too-early');
    } else if (gameState === 'ready') {
      // Valid reaction!
      const elapsed = Math.max(1, Math.round(getCurrentTime() - startTimeRef.current));
      setLatestTime(elapsed);
      const newRoundTimes = [...roundTimes, elapsed];
      setRoundTimes(newRoundTimes);

      if (currentRound >= totalRounds) {
        // All rounds complete
        finishGame(newRoundTimes);
      } else {
        setGameState('round-result');
      }
    }
  };

  const handleNextRound = () => {
    setCurrentRound((prev) => prev + 1);
    startRound();
  };

  const finishGame = (times: number[]) => {
    setGameState('finished');
    const avg = Math.round(times.reduce((sum, t) => sum + t, 0) / times.length);

    let rawXP: number;
    let tier: string;

    if (avg < 230) {
      rawXP = 130;
      tier = 'Lightning Reflex (Top 1%)';
    } else if (avg <= 300) {
      rawXP = 100;
      tier = 'Superior Reaction Speed';
    } else if (avg <= 400) {
      rawXP = 75;
      tier = 'Swift Focus';
    } else {
      rawXP = 50;
      tier = 'Measured Response';
    }

    // In reaction time, lower is better. We invert the score metric for storage so higher number = better.
    const scoreMetric = Math.max(10, 1000 - avg);

    const { xpAwarded, hitDailyCap, isNewBest } = recordGameSession(
      'speed-reaction',
      'Speed Reaction Challenge',
      scoreMetric,
      rawXP,
      `Achieved ${avg}ms average reaction across 3 trials. Rated: ${tier}.`
    );

    setResultData({
      avgTime: avg,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
      hitDailyCap,
    });
  };

  const restartAll = () => {
    setCurrentRound(1);
    setRoundTimes([]);
    setLatestTime(null);
    setResultData(null);
    startRound();
  };

  return (
    <div className="speed-reaction-view veloop-card p-4 p-md-5">
      {/* Header controls */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-2"
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Back to Games Center
        </button>

        <div className="d-flex align-items-center gap-2">
          <Badge variant="green" size="sm">
            Speed Reaction
          </Badge>
          <span className="badge bg-dark border border-subtle text-secondary small">
            Round {Math.min(currentRound, totalRounds)} of {totalRounds}
          </span>
        </div>
      </div>

      {/* Main Interactive Reaction Surface */}
      <div className="text-center max-w-xl mx-auto my-3">
        {gameState === 'idle' && (
          <div className="p-5 rounded-4 bg-surface border border-subtle text-center shadow-lg">
            <div className="mb-3 d-flex justify-content-center">
              <div className="p-3 rounded-circle bg-warning-subtle text-warning shadow-md">
                <Timer size={44} />
              </div>
            </div>
            <h3 className="text-white fw-bold mb-2">Speed Reaction Arena</h3>
            <p className="text-secondary small mb-4">
              When you press Start, the screen will hold in an amber wait state. When it suddenly turns <strong>EMERALD GREEN</strong>, click as fast as possible!
            </p>
            <button
              type="button"
              className="btn btn-warning btn-lg px-5 py-3 rounded-pill text-dark fw-bold shadow-lg"
              onClick={startRound}
            >
              Start 3-Round Trial
            </button>
          </div>
        )}

        {(gameState === 'waiting' || gameState === 'ready') && (
          <button
            type="button"
            className={`reaction-arena-btn w-100 p-5 rounded-4 d-flex flex-column align-items-center justify-content-center transition-all ${
              gameState === 'ready'
                ? 'bg-success border-success text-dark shadow-2xl'
                : 'bg-dark border-warning text-warning shadow-md'
            }`}
            style={{
              minHeight: '260px',
              border: gameState === 'ready' ? '4px solid #10b981' : '3px dashed #f5b83d',
              cursor: 'pointer',
              userSelect: 'none',
              transform: gameState === 'ready' ? 'scale(1.02)' : 'scale(1)',
            }}
            onClick={handleArenaClick}
            aria-label={gameState === 'ready' ? 'CLICK NOW!' : 'Wait for green...'}
          >
            {gameState === 'ready' ? (
              <div className="animate-bounce">
                <Zap size={64} className="text-dark mb-2" />
                <h1 className="display-4 fw-black text-dark mb-1">CLICK NOW!</h1>
                <span className="fw-bold text-dark small">Instant reaction!</span>
              </div>
            ) : (
              <div>
                <Timer size={54} className="text-warning mb-3 opacity-75" />
                <h3 className="text-white fw-bold mb-1">Wait for Green...</h3>
                <span className="text-muted small">Do NOT click yet! Hold your finger ready.</span>
              </div>
            )}
          </button>
        )}

        {gameState === 'too-early' && (
          <div className="p-5 rounded-4 bg-surface border border-danger text-center shadow-lg">
            <AlertTriangle size={54} className="text-danger mb-2" />
            <h3 className="text-white fw-bold mb-1">Too Early!</h3>
            <p className="text-secondary small mb-4">
              You clicked before the signal turned green. Wait for the green flash to measure your genuine reflex speed.
            </p>
            <button
              type="button"
              className="btn btn-warning rounded-pill px-4 text-dark fw-bold"
              onClick={startRound}
            >
              <RotateCcw size={16} className="me-1" /> Retry This Round
            </button>
          </div>
        )}

        {gameState === 'round-result' && (
          <div className="p-5 rounded-4 bg-surface border border-subtle text-center shadow-lg">
            <h4 className="text-secondary small text-uppercase mb-2">Round {currentRound} Recorded</h4>
            <div className="display-3 fw-black text-gold mb-2">{latestTime} ms</div>
            <p className="text-secondary small mb-4">
              Round {currentRound} completed! Get ready for round {currentRound + 1}.
            </p>
            <button
              type="button"
              className="btn btn-warning rounded-pill px-5 py-2 text-dark fw-bold"
              onClick={handleNextRound}
            >
              Continue to Round {currentRound + 1}
            </button>
          </div>
        )}

        {gameState === 'finished' && resultData && (
          <div className="p-5 rounded-4 bg-surface border border-warning text-center shadow-xl max-w-lg mx-auto">
            <div className="mb-2 d-flex justify-content-center">
              <Award size={48} className="text-gold animate-bounce" />
            </div>
            <Badge variant="gold" size="md" className="mb-2">
              {resultData.tier}
            </Badge>
            <h3 className="text-white fw-bold mb-1">Session Complete!</h3>
            <p className="text-secondary small mb-3">
              Average Reaction Time: <strong className="text-white">{resultData.avgTime} ms</strong> across 3 trials.
            </p>

            <div className="d-flex justify-content-center gap-2 mb-3">
              {roundTimes.map((t, idx) => (
                <span key={idx} className="badge bg-dark border border-subtle text-secondary small px-3 py-2">
                  Trial {idx + 1}: <strong className="text-white">{t}ms</strong>
                </span>
              ))}
            </div>

            <div className="p-3 rounded-3 bg-dark border border-subtle mb-4">
              <span className="text-muted small d-block">PROTOTYPE XP REWARD</span>
              <span className="h3 mb-0 text-gold fw-bold">+{resultData.xpEarned} XP</span>
              {resultData.hitDailyCap && (
                <span className="badge bg-warning text-dark small mt-2 d-block">
                  Daily Game XP Cap Reached (500/500 XP)
                </span>
              )}
            </div>

            <div className="d-flex gap-2 justify-content-center">
              <button
                type="button"
                className="btn btn-warning rounded-pill px-4 text-dark fw-bold d-inline-flex align-items-center gap-2"
                onClick={restartAll}
              >
                <RotateCcw size={16} /> Play Again
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary rounded-pill px-4"
                onClick={onBack}
              >
                Games Center
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center text-secondary small mt-3">
        <span>Benchmarks: &lt; 230ms (Elite) • 230–300ms (Above Average) • 300–400ms (Average)</span>
      </div>
    </div>
  );
};

export default SpeedReactionGame;
