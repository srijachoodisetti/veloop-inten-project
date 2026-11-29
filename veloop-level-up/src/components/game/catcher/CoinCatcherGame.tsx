import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useXP } from '../../../hooks/useXP';
import { ArrowLeft, RotateCcw, Zap, Trophy, Play, Coins, ArrowRight, ArrowLeft as ArrowLeftIcon } from 'lucide-react';
import Badge from '../../common/Badge';

interface CoinCatcherGameProps {
  onBack: () => void;
}

interface Item {
  id: number;
  x: number;
  y: number;
  speed: number;
  type: 'coin' | 'gem' | 'bomb';
  radius: number;
}

export const CoinCatcherGame: React.FC<CoinCatcherGameProps> = ({ onBack }) => {
  const { recordGameSession, getGameBestScore } = useXP();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [combo, setCombo] = useState(0);
  const [result, setResult] = useState<{
    score: number;
    xpEarned: number;
    tier: string;
    isNewBest: boolean;
  } | null>(null);

  // Basket state
  const basketXRef = useRef(150);
  const isLeftPressedRef = useRef(false);
  const isRightPressedRef = useRef(false);
  const itemsRef = useRef<Item[]>([]);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  const bestScore = getGameBestScore('coin-catcher');

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    scoreRef.current = 0;
    setCombo(0);
    comboRef.current = 0;
    setTimeLeft(25);
    itemsRef.current = [];
    basketXRef.current = 150;
    setResult(null);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        isLeftPressedRef.current = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        isRightPressedRef.current = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        isLeftPressedRef.current = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        isRightPressedRef.current = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const endGame = useCallback(() => {
    setGameState('finished');
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    const finalScore = scoreRef.current;
    let rawXP = 300;
    let tier = 'Participant';

    if (finalScore >= 220) {
      rawXP = 900;
      tier = 'Vault Master (Top Tier)';
    } else if (finalScore >= 160) {
      rawXP = 750;
      tier = 'Gold Collector';
    } else if (finalScore >= 100) {
      rawXP = 500;
      tier = 'Skilled Gatherer';
    }

    const { xpAwarded, isNewBest } = recordGameSession(
      'coin-catcher',
      'Crypto Coin Catcher',
      finalScore,
      rawXP,
      tier
    );

    setResult({
      score: finalScore,
      xpEarned: xpAwarded,
      tier,
      isNewBest,
    });
  }, [recordGameSession]);

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, endGame]);

  // 60fps Game Loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 360);
    const height = (canvas.height = 380);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
      }
    };
    window.addEventListener('resize', handleResize);

    const basketWidth = 68;
    const basketHeight = 16;
    let nextItemId = 1;
    let spawnTimer = 0;

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Move basket
      if (isLeftPressedRef.current) {
        basketXRef.current = Math.max(basketWidth / 2, basketXRef.current - 7);
      }
      if (isRightPressedRef.current) {
        basketXRef.current = Math.min(width - basketWidth / 2, basketXRef.current + 7);
      }

      // Spawn items
      spawnTimer++;
      if (spawnTimer % 24 === 0) {
        const rand = Math.random();
        let type: 'coin' | 'gem' | 'bomb' = 'coin';
        if (rand < 0.2) type = 'gem';
        else if (rand < 0.42) type = 'bomb';

        itemsRef.current.push({
          id: nextItemId++,
          x: Math.random() * (width - 40) + 20,
          y: -10,
          speed: Math.random() * 2 + 3.2,
          type,
          radius: type === 'gem' ? 12 : type === 'bomb' ? 14 : 11,
        });
      }

      // Render Basket (Golden Vault Basket)
      const bX = basketXRef.current - basketWidth / 2;
      const bY = height - 28;

      ctx.save();
      ctx.fillStyle = '#f5b83d';
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(245, 184, 61, 0.4)';
      ctx.beginPath();
      ctx.roundRect(bX, bY, basketWidth, basketHeight, [4, 4, 10, 10]);
      ctx.fill();

      // Top rim of basket
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bX + 4, bY, basketWidth - 8, 3);
      ctx.restore();

      // Update & Render falling items
      const remainingItems: Item[] = [];
      const currentItems = itemsRef.current;

      for (let i = 0; i < currentItems.length; i++) {
        const item = currentItems[i];
        item.y += item.speed;

        // Collision check with basket
        if (
          item.y + item.radius >= bY &&
          item.y - item.radius <= bY + basketHeight &&
          item.x >= bX - 8 &&
          item.x <= bX + basketWidth + 8
        ) {
          // Caught item!
          if (item.type === 'coin') {
            scoreRef.current += 10;
            comboRef.current += 1;
          } else if (item.type === 'gem') {
            scoreRef.current += 25;
            comboRef.current += 2;
          } else if (item.type === 'bomb') {
            scoreRef.current = Math.max(0, scoreRef.current - 15);
            comboRef.current = 0;
          }
          setScore(scoreRef.current);
          setCombo(comboRef.current);
          continue; // Item collected, remove
        }

        // Check ground hit
        if (item.y > height + 20) {
          if (item.type !== 'bomb') {
            comboRef.current = 0;
            setCombo(0);
          }
          continue;
        }

        // Draw item
        ctx.save();
        if (item.type === 'coin') {
          // Gold coin
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#f5b83d';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#f5b83d';
          ctx.fill();

          ctx.fillStyle = '#1c2035';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('$', item.x, item.y);
        } else if (item.type === 'gem') {
          // Diamond gem
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#38bdf8';
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('★', item.x, item.y);
        } else {
          // Red Bomb
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#ef4444';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#ef4444';
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('✕', item.x, item.y);
        }
        ctx.restore();

        remainingItems.push(item);
      }

      itemsRef.current = remainingItems;
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [gameState]);

  return (
    <div className="coin-catcher-container">
      {/* Top Navigation */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm text-secondary d-flex align-items-center gap-2 rounded-pill px-3"
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Back to Games
        </button>
        <div className="d-flex align-items-center gap-2">
          <Badge variant="gold" size="sm">
            Best: {bestScore} pts
          </Badge>
          <Badge variant="blue" size="sm">
            Max +150 XP
          </Badge>
        </div>
      </div>

      {/* Main Game Card */}
      <div className="veloop-card p-3 p-md-4 rounded-4 border border-subtle">
        {gameState === 'idle' && (
          <div className="text-center py-5">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(245, 184, 61, 0.15)', color: '#f5b83d' }}
            >
              <Coins size={36} />
            </div>
            <h3 className="text-white fw-bold mb-2">Crypto Coin Catcher</h3>
            <p className="text-secondary small mb-4 mx-auto" style={{ maxWidth: '440px' }}>
              Catch falling gold tokens (+10 pts) and blue stars (+25 pts) in your vault. Evade red penalty bombs (-15 pts). 25 seconds total!
            </p>
            <button
              type="button"
              className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 shadow"
              onClick={startGame}
            >
              <Play size={16} fill="currentColor" /> Start Game
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div>
            {/* Live Stats Header */}
            <div className="d-flex align-items-center justify-content-between mb-3 px-2">
              <div>
                <span className="text-secondary small d-block">Score</span>
                <span className="text-white fw-bold fs-4">{score} <span className="text-gold small fs-6">pts</span></span>
              </div>
              <div>
                <span className="text-secondary small d-block">Streak</span>
                <span className="text-info fw-bold fs-5">{combo}x</span>
              </div>
              <div>
                <span className="text-secondary small d-block">Time</span>
                <span className={`fw-bold fs-4 ${timeLeft <= 5 ? 'text-danger' : 'text-gold'}`}>
                  {timeLeft}s
                </span>
              </div>
            </div>

            {/* Canvas Playfield */}
            <div
              className="rounded-3 overflow-hidden position-relative border"
              style={{ backgroundColor: '#131522', borderColor: '#262e49' }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                basketXRef.current = Math.max(34, Math.min(rect.width - 34, e.clientX - rect.left));
              }}
              onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (e.touches[0]) {
                  basketXRef.current = Math.max(34, Math.min(rect.width - 34, e.touches[0].clientX - rect.left));
                }
              }}
            >
              <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '380px' }} />
            </div>

            {/* Mobile Touch Controls */}
            <div className="d-flex d-md-none justify-content-between mt-3 gap-3">
              <button
                type="button"
                className="btn btn-dark border border-secondary flex-grow-1 py-3 text-gold fw-bold"
                onMouseDown={() => (isLeftPressedRef.current = true)}
                onMouseUp={() => (isLeftPressedRef.current = false)}
                onTouchStart={() => (isLeftPressedRef.current = true)}
                onTouchEnd={() => (isLeftPressedRef.current = false)}
              >
                <ArrowLeftIcon size={20} className="me-1" /> Left
              </button>
              <button
                type="button"
                className="btn btn-dark border border-secondary flex-grow-1 py-3 text-gold fw-bold"
                onMouseDown={() => (isRightPressedRef.current = true)}
                onMouseUp={() => (isRightPressedRef.current = false)}
                onTouchStart={() => (isRightPressedRef.current = true)}
                onTouchEnd={() => (isRightPressedRef.current = false)}
              >
                Right <ArrowRight size={20} className="ms-1" />
              </button>
            </div>
          </div>
        )}

        {gameState === 'finished' && result && (
          <div className="text-center py-5">
            <div
              className="d-inline-flex align-items-center justify-content-center p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'rgba(245, 184, 61, 0.15)', color: '#f5b83d' }}
            >
              <Trophy size={36} />
            </div>
            <h3 className="text-white fw-bold mb-1">Session Complete!</h3>
            <p className="text-gold fw-semibold small mb-4">{result.tier}</p>

            <div className="d-flex justify-content-center gap-4 mb-4">
              <div className="p-3 bg-surface rounded-3 border border-subtle min-w-0" style={{ width: 140 }}>
                <span className="text-secondary small d-block mb-1">Score</span>
                <span className="text-white fw-bold fs-4">{result.score}</span>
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

export default CoinCatcherGame;
