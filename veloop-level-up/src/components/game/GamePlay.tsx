import React, { useState, useEffect, useRef } from 'react';
import { Timer, Zap, Flame } from 'lucide-react';

interface GamePlayProps {
  onGameOver: (finalScore: number) => void;
}

export const GamePlay: React.FC<GamePlayProps> = ({ onGameOver }) => {
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [isTapped, setIsTapped] = useState(false);
  const [tapParticles, setTapParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  
  const timerRef = useRef<number | null>(null);
  const isFinishedRef = useRef(false);

  // Timer Countdown with cleanup
  useEffect(() => {
    isFinishedRef.current = false;
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          if (!isFinishedRef.current) {
            isFinishedRef.current = true;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // When timeLeft hits 0, trigger game over once
  useEffect(() => {
    if (timeLeft === 0 && isFinishedRef.current) {
      onGameOver(score);
    }
  }, [timeLeft, score, onGameOver]);

  // Keyboard accessibility: spacebar or Enter to tap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        if (timeLeft <= 0) return;
        setScore((prev) => prev + 1);
        setIsTapped(true);
        setTimeout(() => setIsTapped(false), 120);

        const particleId = Date.now() + Math.random();
        setTapParticles((prev) => [...prev.slice(-6), { id: particleId, x: 90, y: 70 }]);
        setTimeout(() => {
          setTapParticles((prev) => prev.filter((p) => p.id !== particleId));
        }, 600);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [timeLeft]);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    if (timeLeft <= 0) return;

    setScore((prev) => prev + 1);
    setIsTapped(true);
    setTimeout(() => setIsTapped(false), 120);

    let x = 80;
    let y = 80;

    if ('clientX' in e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else if ('touches' in e && e.touches[0] && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    }

    const particleId = Date.now() + Math.random();
    setTapParticles((prev) => [...prev.slice(-6), { id: particleId, x, y }]);
    setTimeout(() => {
      setTapParticles((prev) => prev.filter((p) => p.id !== particleId));
    }, 600);
  };

  const timerColor = timeLeft <= 5 ? 'text-danger animate-pulse' : 'text-warning';

  return (
    <div className="game-play-view text-center py-4 px-2 position-relative">
      {/* Top HUD: Timer and Score */}
      <div className="d-flex align-items-center justify-content-around max-w-md mx-auto mb-4 p-3 rounded-4 bg-surface border border-subtle">
        <div className="d-flex align-items-center gap-2">
          <Timer size={24} className={timerColor} />
          <div className="text-start">
            <span className="text-muted small d-block" style={{ fontSize: '0.72rem' }}>TIME REMAINING</span>
            <span className={`h4 mb-0 fw-bold ${timerColor}`}>{timeLeft}s</span>
          </div>
        </div>

        <div className="vr bg-secondary" style={{ height: '36px' }} />

        <div className="d-flex align-items-center gap-2">
          <Flame size={24} className="text-gold" />
          <div className="text-start">
            <span className="text-muted small d-block" style={{ fontSize: '0.72rem' }}>TAP SCORE</span>
            <span className="h4 mb-0 fw-bold text-white">{score}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar of Time */}
      <div className="progress progress-dark max-w-md mx-auto mb-4" style={{ height: '6px' }}>
        <div
          className={`progress-bar ${timeLeft <= 5 ? 'bg-danger' : 'bg-gold-gradient'}`}
          style={{ width: `${(timeLeft / 20) * 100}%`, transition: 'width 1s linear' }}
        />
      </div>

      {/* Large Interactive Target Button */}
      <div className="target-button-wrapper my-4 position-relative d-inline-block">
        <button
          type="button"
          className={`btn tap-target-btn rounded-circle d-flex flex-column align-items-center justify-content-center shadow-2xl position-relative ${
            isTapped ? 'tap-target-active' : ''
          }`}
          onClick={handleTap}
          onTouchStart={handleTap}
          aria-label="Tap target button. Press Space or click repeatedly to score"
        >
          <Zap size={56} className="text-gold mb-2 pointer-events-none" />
          <span className="fw-bold fs-4 text-white pointer-events-none">TAP HERE!</span>
          <span className="text-gold small pointer-events-none" style={{ fontSize: '0.75rem' }}>
            Fast reflexes
          </span>

          {/* Particle floating animations */}
          {tapParticles.map((p) => (
            <span
              key={p.id}
              className="tap-particle-bubble"
              style={{ left: `${p.x}px`, top: `${p.y}px` }}
            >
              +1
            </span>
          ))}
        </button>
      </div>

      <div className="d-flex align-items-center justify-content-center gap-2 mt-3 text-secondary small">
        <span className="badge bg-dark border border-subtle text-muted">Controls:</span>
        <span>Tap target, touch screen, or hit <kbd className="text-gold bg-surface px-2 py-0.5 rounded">Space</kbd></span>
      </div>
    </div>
  );
};

export default GamePlay;
