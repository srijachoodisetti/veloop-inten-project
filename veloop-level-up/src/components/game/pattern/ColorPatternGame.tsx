import React, { useState, useRef, useCallback } from 'react';
import { useXP } from '../../../hooks/useXP';
import { ArrowLeft, RotateCcw, Zap, Trophy, Play, Sparkles } from 'lucide-react';
import Badge from '../../common/Badge';

interface ColorPatternGameProps {
  onBack: () => void;
}

interface Pad {
  id: number;
  label: string;
  color: string;
  glowColor: string;
  freq: number;
}

const PADS: Pad[] = [
  { id: 0, label: 'Gold Pulse', color: '#f5b83d', glowColor: 'rgba(245, 184, 61, 0.8)', freq: 523.25 },
  { id: 1, label: 'Cyan Beam', color: '#38bdf8', glowColor: 'rgba(56, 189, 248, 0.8)', freq: 659.25 },
  { id: 2, label: 'Emerald Node', color: '#10b981', glowColor: 'rgba(16, 185, 129, 0.8)', freq: 783.99 },
  { id: 3, label: 'Violet Core', color: '#a855f7', glowColor: 'rgba(168, 85, 247, 0.8)', freq: 1046.5 },
];

export const ColorPatternGame: React.FC<ColorPatternGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const [gameState, setGameState] = useState<'idle' | 'showing' | 'player' | 'failed' | 'finished'>('idle');
  const [playerIndex, setPlayerIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [result, setResult] = useState<{
    roundsCompleted: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
  } | null>(null);

  const bestScore = getGameBestScore('color-pattern');
  const fullSequenceRef = useRef<number[]>([]);

  // Sound generator
  const playTone = (freq: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch {
      // Audio policy fallback
    }
  };

  const playSequence = useCallback((seq: number[]) => {
    setGameState('showing');
    let idx = 0;

    const interval = setInterval(() => {
      if (idx >= seq.length) {
        clearInterval(interval);
        setTimeout(() => {
          setActivePad(null);
          setGameState('player');
          setPlayerIndex(0);
        }, 400);
        return;
      }

      const padId = seq[idx];
      setActivePad(padId);
      playTone(PADS[padId].freq);

      setTimeout(() => {
        setActivePad(null);
      }, 350);

      idx++;
    }, 650);
  }, []);

  const startGame = () => {
    // Generate precomputed sequence for all potential rounds
    fullSequenceRef.current = Array.from({ length: 12 }, () => Math.floor(Math.random() * 4));
    const initialSeq = fullSequenceRef.current.slice(0, 1);
    setRound(1);
    setPlayerIndex(0);
    setResult(null);

    setTimeout(() => {
      playSequence(initialSeq);
    }, 600);
  };

  const handlePadClick = (padId: number) => {
    if (gameState !== 'player') return;

    // Flash clicked pad
    setActivePad(padId);
    playTone(PADS[padId].freq);
    setTimeout(() => setActivePad(null), 200);

    const currentSeq = fullSequenceRef.current.slice(0, round);
    if (padId === currentSeq[playerIndex]) {
      // Correct pad!
      const nextIndex = playerIndex + 1;
      if (nextIndex === currentSeq.length) {
        // Round passed!
        const nextRound = round + 1;
        setRound(nextRound);

        // Max 8 rounds or advance
        if (nextRound > 7) {
          endGame(nextRound - 1);
          return;
        }

        const nextSeq = fullSequenceRef.current.slice(0, nextRound);
        setTimeout(() => {
          playSequence(nextSeq);
        }, 800);
      } else {
        setPlayerIndex(nextIndex);
      }
    } else {
      // Failed!
      endGame(round - 1);
    }
  };

  const endGame = (finalRounds: number) => {
    setGameState('finished');
    let rawXP = 300;
    let tier = 'Novice Explorer';

    if (finalRounds >= 6) {
      rawXP = 900;
      tier = 'Cyber Memory Master (Top Tier)';
    } else if (finalRounds >= 4) {
      rawXP = 750;
      tier = 'Matrix Adept';
    } else if (finalRounds >= 2) {
      rawXP = 500;
      tier = 'Sharp Recall';
    }

    const { xpAwarded, isNewBest } = recordGameSession(
      'color-pattern',
      'Cyber Color Pattern',
      finalRounds,
      rawXP,
      tier
    );

    setResult({
      roundsCompleted: finalRounds,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
    });
  };

  return (
    <div className="color-pattern-container">
      {/* Navigation Top */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm text-secondary d-flex align-items-center gap-2 rounded-pill px-3"
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Back to Games
        </button>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="purple" size="sm">
            Best: Stage {bestScore}
          </Badge>
          <Badge variant="blue" size="sm">
            Max +140 XP
          </Badge>
        </div>
      </div>

      {/* Main Game Card */}
      <div className="veloop-card p-4 p-md-5 rounded-4 border border-subtle">
        {gameState === 'idle' && (
          <div className="text-center py-4">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}
            >
              <Sparkles size={36} />
            </div>
            <h3 className="text-white fw-bold mb-2">Cyber Color Pattern</h3>
            <p className="text-secondary small mb-4 mx-auto" style={{ maxWidth: '440px' }}>
              Watch the cyber nodes glow and play audio frequencies in sequence. Replicate the pattern in exact order. Each stage adds 1 more step!
            </p>
            <button
              type="button"
              className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 shadow"
              onClick={startGame}
            >
              <Play size={16} fill="currentColor" /> Start Pattern Challenge
            </button>
          </div>
        )}

        {(gameState === 'showing' || gameState === 'player') && (
          <div>
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div>
                <span className="text-secondary small d-block">Current Stage</span>
                <span className="text-white fw-bold fs-4">Stage {round}</span>
              </div>
              <div>
                <span className={`badge px-3 py-2 rounded-pill small ${gameState === 'showing' ? 'bg-warning-subtle text-warning' : 'bg-success-subtle text-success'}`}>
                  {gameState === 'showing' ? '• Watch the Pattern...' : '• Your Turn! Replicate'}
                </span>
              </div>
            </div>

            {/* 4 Cyber Nodes Grid */}
            <div className="row g-3 mx-auto" style={{ maxWidth: '380px' }}>
              {PADS.map((pad) => {
                const isActive = activePad === pad.id;
                return (
                  <div key={pad.id} className="col-6">
                    <button
                      type="button"
                      className="w-100 rounded-4 border p-0 d-flex flex-column align-items-center justify-content-center transition-all"
                      style={{
                        height: '140px',
                        backgroundColor: isActive ? pad.color : '#16192b',
                        borderColor: isActive ? '#ffffff' : pad.color,
                        boxShadow: isActive ? `0 0 35px ${pad.glowColor}` : 'none',
                        transform: isActive ? 'scale(0.96)' : 'scale(1)',
                        cursor: gameState === 'player' ? 'pointer' : 'default',
                      }}
                      onClick={() => handlePadClick(pad.id)}
                      disabled={gameState !== 'player'}
                    >
                      <span
                        className="fw-bold text-uppercase small"
                        style={{
                          color: isActive ? '#0d0f1a' : pad.color,
                          fontSize: '0.82rem',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {pad.label}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {gameState === 'finished' && result && (
          <div className="text-center py-4">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(245, 184, 61, 0.15)', color: '#f5b83d' }}
            >
              <Trophy size={36} />
            </div>
            <h3 className="text-white fw-bold mb-1">Pattern Sequence Ended</h3>
            <p className="text-gold fw-semibold small mb-4">{result.tier}</p>

            <div className="d-flex justify-content-center gap-4 mb-4">
              <div className="p-3 bg-surface rounded-3 border border-subtle min-w-0" style={{ width: 140 }}>
                <span className="text-secondary small d-block mb-1">Stages Cleared</span>
                <span className="text-white fw-bold fs-4">{result.roundsCompleted}</span>
              </div>
              <div className="p-3 bg-surface rounded-3 border border-subtle min-w-0" style={{ width: 140 }}>
                <span className="text-secondary small d-block mb-1">XP Earned</span>
                <span className="text-gold fw-bold fs-4 d-inline-flex align-items-center gap-1">
                  <Zap size={18} /> +{result.xpEarned}
                </span>
              </div>
            </div>

            {result.isNewBest && (
              <div className="badge bg-warning-subtle text-warning mb-4 px-3 py-1 rounded-pill small">
                ★ New Personal Record!
              </div>
            )}

            <div className="d-flex justify-content-center gap-3">
              <button
                type="button"
                className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
                onClick={startGame}
              >
                <RotateCcw size={16} /> Play Again
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary rounded-pill px-4 py-2"
                onClick={onBack}
              >
                Exit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorPatternGame;
