import React, { useState, useEffect, useRef } from 'react';
import { useXP } from '../../../hooks/useXP';
import { Gem, Coins, Trophy, Shield, Zap, Flame, RotateCcw, ArrowLeft, Timer, Target, Award, CircleCheck } from 'lucide-react';
import Badge from '../../common/Badge';

interface MemoryCardItem {
  id: number;
  symbol: string;
  icon: 'gem' | 'coins' | 'trophy' | 'shield' | 'zap' | 'flame';
  isFlipped: boolean;
  isMatched: boolean;
}

const CARD_PAIRS = [
  { symbol: 'Gem', icon: 'gem' as const },
  { symbol: 'Coins', icon: 'coins' as const },
  { symbol: 'Trophy', icon: 'trophy' as const },
  { symbol: 'Shield', icon: 'shield' as const },
  { symbol: 'Zap', icon: 'zap' as const },
  { symbol: 'Flame', icon: 'flame' as const },
];

const createShuffledDeck = (): MemoryCardItem[] => {
  const deck: MemoryCardItem[] = [];
  let idCounter = 0;

  CARD_PAIRS.forEach((item) => {
    deck.push({
      id: idCounter++,
      symbol: item.symbol,
      icon: item.icon,
      isFlipped: false,
      isMatched: false,
    });
    deck.push({
      id: idCounter++,
      symbol: item.symbol,
      icon: item.icon,
      isFlipped: false,
      isMatched: false,
    });
  });

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
};

interface MemoryMatchGameProps {
  onBack: () => void;
}

export const MemoryMatchGame: React.FC<MemoryMatchGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const [cards, setCards] = useState<MemoryCardItem[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [resultData, setResultData] = useState<{
    score: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
    hitDailyCap: boolean;
  } | null>(null);

  const timerRef = useRef<number | null>(null);
  const personalBest = getGameBestScore('memory-match');

  const initializeGame = () => {
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
    setTimerSeconds(0);
    setIsGameOver(false);
    setIsPlaying(true);
    setResultData(null);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Card Flip Click
  const handleCardClick = (index: number) => {
    if (!isPlaying || isGameOver) return;
    if (cards[index].isMatched || cards[index].isFlipped) return;
    if (flippedIndices.length === 2) return;

    const newFlipped = [...flippedIndices, index];
    setCards((prev) =>
      prev.map((card, i) => (i === index ? { ...card, isFlipped: true } : card))
    );
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.symbol === secondCard.symbol) {
        // Matched
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, isMatched: true } : c
            )
          );
          setFlippedIndices([]);
          setMatches((prev) => {
            const updated = prev + 1;
            if (updated === 6) {
              handleGameComplete(moves + 1);
            }
            return updated;
          });
        }, 400);
      } else {
        // Mismatch
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedIndices([]);
        }, 900);
      }
    }
  };

  const handleGameComplete = (totalMoves: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsGameOver(true);
    setIsPlaying(false);

    // Calculate score (fewer moves and faster time = higher score)
    const baseScore = Math.max(10, 1000 - totalMoves * 40 - timerSeconds * 5);

    let rawXP: number;
    let performanceTier: string;

    if (totalMoves <= 8) {
      rawXP = 140;
      performanceTier = 'Master Mind';
    } else if (totalMoves <= 12) {
      rawXP = 110;
      performanceTier = 'Sharp Recall';
    } else if (totalMoves <= 16) {
      rawXP = 85;
      performanceTier = 'Good Recall';
    } else {
      rawXP = 60;
      performanceTier = 'Persistent Explorer';
    }

    const { xpAwarded, hitDailyCap, isNewBest } = recordGameSession(
      'memory-match',
      'Memory Match',
      baseScore,
      rawXP,
      `Matched 6 pairs in ${totalMoves} moves (${timerSeconds}s). Rated: ${performanceTier}.`
    );

    setResultData({
      score: baseScore,
      xpEarned: xpAwarded,
      tier: performanceTier,
      isNewBest,
      hitDailyCap,
    });
  };

  const renderCardIcon = (icon: MemoryCardItem['icon']) => {
    switch (icon) {
      case 'gem':
        return <Gem size={32} className="text-gold" />;
      case 'coins':
        return <Coins size={32} className="text-info" />;
      case 'trophy':
        return <Trophy size={32} className="text-warning" />;
      case 'shield':
        return <Shield size={32} className="text-success" />;
      case 'zap':
        return <Zap size={32} className="text-gold" />;
      case 'flame':
        return <Flame size={32} className="text-danger" />;
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="memory-match-view veloop-card p-4 p-md-5">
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
          <Badge variant="purple" size="sm">
            Memory Match
          </Badge>
          {personalBest > 0 && (
            <span className="badge bg-dark border border-subtle text-secondary small">
              Best Score: {personalBest}
            </span>
          )}
        </div>
      </div>

      {/* Top HUD */}
      <div className="d-flex align-items-center justify-content-around max-w-lg mx-auto mb-4 p-3 rounded-4 bg-surface border border-subtle flex-wrap gap-2">
        <div className="d-flex align-items-center gap-2">
          <Timer size={20} className="text-info" />
          <div className="text-start">
            <span className="text-muted small d-block" style={{ fontSize: '0.68rem' }}>TIME ELAPSED</span>
            <span className="h5 mb-0 fw-bold text-white">{formatTime(timerSeconds)}</span>
          </div>
        </div>

        <div className="vr bg-secondary d-none d-sm-block" style={{ height: '32px' }} />

        <div className="d-flex align-items-center gap-2">
          <Target size={20} className="text-gold" />
          <div className="text-start">
            <span className="text-muted small d-block" style={{ fontSize: '0.68rem' }}>MOVES COUNT</span>
            <span className="h5 mb-0 fw-bold text-white">{moves}</span>
          </div>
        </div>

        <div className="vr bg-secondary d-none d-sm-block" style={{ height: '32px' }} />

        <div className="d-flex align-items-center gap-2">
          <CircleCheck size={20} className="text-success" />
          <div className="text-start">
            <span className="text-muted small d-block" style={{ fontSize: '0.68rem' }}>MATCHES</span>
            <span className="h5 mb-0 fw-bold text-white">{matches} / 6</span>
          </div>
        </div>
      </div>

      {/* Game Complete Overlay */}
      {isGameOver && resultData && (
        <div className="game-result-panel p-4 rounded-4 bg-surface border border-warning text-center max-w-lg mx-auto mb-4 animate-fade-in shadow-xl">
          <div className="mb-2 d-flex justify-content-center">
            <Award size={48} className="text-gold animate-bounce" />
          </div>
          <Badge variant="gold" size="md" className="mb-2">
            {resultData.tier}
          </Badge>
          <h3 className="text-white fw-bold mb-1">Puzzle Solved!</h3>
          <p className="text-secondary small mb-3">
            Completed in <strong>{moves} moves</strong> and <strong>{formatTime(timerSeconds)}</strong>.
          </p>

          <div className="p-3 rounded-3 bg-dark border border-subtle mb-3">
            <span className="text-muted small d-block">PROTOTYPE XP REWARD</span>
            <span className="h3 mb-0 text-gold fw-bold">+{resultData.xpEarned} XP</span>
            {resultData.hitDailyCap && (
              <span className="badge bg-warning text-dark small mt-2 d-block">
                Daily Game XP Cap Reached (500/500 XP)
              </span>
            )}
            {resultData.isNewBest && (
              <span className="badge bg-success-subtle text-success small mt-1 d-block">
                ★ New Personal Best!
              </span>
            )}
          </div>

          <div className="d-flex gap-2 justify-content-center">
            <button
              type="button"
              className="btn btn-warning rounded-pill px-4 text-dark fw-bold d-inline-flex align-items-center gap-2"
              onClick={initializeGame}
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

      {/* 4x3 Cards Grid */}
      <div className="memory-cards-grid row row-cols-3 row-cols-md-4 g-2 g-sm-3 max-w-xl mx-auto my-3 justify-content-center">
        {cards.map((card, idx) => {
          const isRevealed = card.isFlipped || card.isMatched;

          return (
            <div key={card.id} className="col">
              <button
                type="button"
                className={`memory-card-btn w-100 p-2 p-sm-3 rounded-4 d-flex flex-column align-items-center justify-content-center transition-all ${
                  isRevealed
                    ? card.isMatched
                      ? 'memory-card-matched bg-surface border-success shadow-sm'
                      : 'memory-card-flipped bg-surface border-warning shadow-md'
                    : 'memory-card-hidden bg-dark border-subtle'
                }`}
                style={{
                  height: '110px',
                  cursor: isRevealed ? 'default' : 'pointer',
                  border: isRevealed
                    ? card.isMatched
                      ? '2px solid var(--accent-green)'
                      : '2px solid var(--accent-gold)'
                    : '1px solid var(--border-color)',
                  transform: isRevealed ? 'scale(1.02)' : 'scale(1)',
                }}
                onClick={() => handleCardClick(idx)}
                aria-label={`Card ${idx + 1}: ${isRevealed ? card.symbol : 'Hidden'}`}
              >
                {isRevealed ? (
                  <div className="animate-scale-in text-center">
                    {renderCardIcon(card.icon)}
                    <span className="small text-white fw-semibold d-block mt-1" style={{ fontSize: '0.72rem' }}>
                      {card.symbol}
                    </span>
                  </div>
                ) : (
                  <div className="d-flex flex-column align-items-center text-muted">
                    <Gem size={24} className="opacity-40" />
                    <span className="small opacity-40 mt-1" style={{ fontSize: '0.68rem' }}>
                      ?
                    </span>
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-secondary small text-center mt-3 mb-0" style={{ fontSize: '0.78rem' }}>
        Flip cards and match all 6 insignia pairs. Complete in 8 or fewer moves to claim the highest tier reward!
      </p>
    </div>
  );
};

export default MemoryMatchGame;
