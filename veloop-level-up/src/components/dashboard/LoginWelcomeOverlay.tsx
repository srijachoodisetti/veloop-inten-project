import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useXP } from '../../hooks/useXP';
import { Zap, ShieldCheck, ArrowRight } from 'lucide-react';

interface LoginWelcomeOverlayProps {
  onComplete: () => void;
}

export const LoginWelcomeOverlay: React.FC<LoginWelcomeOverlayProps> = ({ onComplete }) => {
  const { currentUser } = useAuth();
  const { customerProfile, level, xp } = useXP();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [phaseText, setPhaseText] = useState('Verifying security token...');
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Use refs to avoid React hook dependency loops
  const onCompleteRef = useRef(onComplete);
  const hasFinishedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const displayName = customerProfile.name || currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Member';

  const triggerExit = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    setIsFadingOut(true);

    setTimeout(() => {
      onCompleteRef.current();
    }, 450);
  };

  // Play subtle luxury harmonic chime using Web Audio API
  const playLuxuryChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + idx * 0.08 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 1.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 1.15);
      });
    } catch {
      // Audio autoplay policy fallback
    }
  };

  // 1. Progress Bar & Auto-Exit Sequence
  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // Snappy, premium 1.8s duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 35) {
        setPhaseText('Verifying cryptographic token...');
      } else if (pct < 70) {
        setPhaseText('Synchronizing Cloud Firestore ledger...');
      } else if (pct < 95) {
        setPhaseText('Loading Level perks & XP balances...');
      } else {
        setPhaseText('Access Granted. Entering Dashboard...');
      }

      if (pct >= 100) {
        clearInterval(interval);
        playLuxuryChime();
        setTimeout(() => {
          triggerExit();
        }, 300);
      }
    }, 30);

    // Hard fallback safety timer: MUST exit within 2.8s no matter what
    const safetyTimer = setTimeout(() => {
      triggerExit();
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimer);
    };
  }, []);

  // 2. High-performance GPU Canvas Particle & Ambient Aura Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      maxAlpha: number;
      pulseSpeed: number;
    }

    const particles: Particle[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -Math.random() * 0.7 - 0.2,
      alpha: Math.random() * 0.7,
      maxAlpha: Math.random() * 0.6 + 0.3,
      pulseSpeed: Math.random() * 0.03 + 0.01,
    }));

    let rotationAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.65
      );
      gradient.addColorStop(0, 'rgba(245, 184, 61, 0.12)');
      gradient.addColorStop(0.4, 'rgba(32, 37, 61, 0.4)');
      gradient.addColorStop(1, 'rgba(13, 15, 26, 0.98)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      rotationAngle += 0.005;
      ctx.save();
      ctx.translate(width / 2, height / 2);

      // Outer ring
      ctx.beginPath();
      ctx.arc(0, 0, 110, rotationAngle, rotationAngle + Math.PI * 1.5);
      ctx.strokeStyle = 'rgba(245, 184, 61, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 12]);
      ctx.stroke();

      // Inner counter-rotating ring
      ctx.beginPath();
      ctx.arc(0, 0, 85, -rotationAngle * 1.4, -rotationAngle * 1.4 + Math.PI * 1.2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 10]);
      ctx.stroke();

      ctx.restore();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.pulseSpeed;

        if (p.alpha > p.maxAlpha || p.alpha < 0.1) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 184, 61, ${Math.max(0, p.alpha)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#f5b83d';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      onClick={triggerExit}
      className="position-fixed top-0 start-0 w-100 vh-100 d-flex flex-column align-items-center justify-content-center text-center select-none"
      style={{
        zIndex: 99999,
        backgroundColor: '#0d0f1a',
        opacity: isFadingOut ? 0 : 1,
        transform: isFadingOut ? 'scale(1.05)' : 'scale(1)',
        transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer',
      }}
      title="Click anywhere to proceed directly"
    >
      {/* Background GPU Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ pointerEvents: 'none' }}
      />

      {/* Top Bar with Skip Intro */}
      <div className="position-absolute top-0 end-0 p-3 p-md-4" style={{ zIndex: 10 }}>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1 text-light border-subtle d-inline-flex align-items-center gap-1 shadow-sm"
          style={{
            fontSize: '0.78rem',
            backgroundColor: 'rgba(28, 32, 53, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={(e) => {
            e.stopPropagation();
            triggerExit();
          }}
        >
          Skip Intro <ArrowRight size={14} />
        </button>
      </div>

      {/* Center Cinematic Container */}
      <div
        className="position-relative px-4"
        style={{
          maxWidth: '520px',
          zIndex: 5,
        }}
      >
        {/* Glowing Badge */}
        <div
          className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4 border"
          style={{
            backgroundColor: 'rgba(245, 184, 61, 0.1)',
            borderColor: 'rgba(245, 184, 61, 0.35)',
            boxShadow: '0 0 20px rgba(245, 184, 61, 0.18)',
          }}
        >
          <span
            className="rounded-circle bg-success"
            style={{
              width: 7,
              height: 7,
              boxShadow: '0 0 8px #10b981',
            }}
          />
          <span className="text-gold fw-bold text-uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}>
            Authentication Verified
          </span>
        </div>

        {/* 3D Animated Gold Shield Logo */}
        <div className="position-relative mx-auto mb-4" style={{ width: 84, height: 84 }}>
          {/* Pulsing Backglow */}
          <div
            className="position-absolute top-50 start-50 translate-middle rounded-circle"
            style={{
              width: 110,
              height: 110,
              background: 'radial-gradient(circle, rgba(245, 184, 61, 0.35) 0%, transparent 70%)',
              filter: 'blur(10px)',
              animation: 'pulseGlow 2.4s infinite alternate ease-in-out',
            }}
          />

          {/* Emblem Tile */}
          <div
            className="w-100 h-100 rounded-4 d-flex align-items-center justify-content-center position-relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #242944 0%, #151829 100%)',
              border: '2px solid rgba(245, 184, 61, 0.5)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Shimmer Light Sweep */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: 'linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.25) 50%, transparent 80%)',
                animation: 'shimmerSweep 1.8s infinite ease-in-out',
              }}
            />
            <span
              className="fw-bold text-gold display-5 mb-0"
              style={{
                textShadow: '0 2px 10px rgba(245, 184, 61, 0.4)',
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              V
            </span>
          </div>
        </div>

        {/* Welcome Greeting */}
        <h2 className="text-white fw-bold mb-2 display-6 tracking-tight">
          Welcome back, <span className="text-gold">{displayName}</span>
        </h2>

        {/* Active Member Stats Subhead */}
        <div className="d-flex align-items-center justify-content-center gap-3 text-secondary small mb-4">
          <span className="d-inline-flex align-items-center gap-1 text-light">
            <Zap size={14} className="text-gold" /> Level {level}
          </span>
          <span className="text-secondary">&bull;</span>
          <span className="text-light">{xp.toLocaleString()} XP</span>
          <span className="text-secondary">&bull;</span>
          <span className="d-inline-flex align-items-center gap-1 text-light">
            <ShieldCheck size={14} className="text-success" /> Verified Session
          </span>
        </div>

        {/* Cinematic Progress Bar */}
        <div
          className="p-1 rounded-pill mb-2 border mx-auto"
          style={{
            maxWidth: '380px',
            backgroundColor: 'rgba(19, 21, 34, 0.85)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          <div
            className="rounded-pill"
            style={{
              height: 6,
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #f5b83d 0%, #ffd572 50%, #ffffff 100%)',
              boxShadow: '0 0 12px rgba(245, 184, 61, 0.8)',
              transition: 'width 0.04s linear',
            }}
          />
        </div>

        {/* Dynamic Status Text */}
        <div className="d-flex align-items-center justify-content-between mx-auto" style={{ maxWidth: '380px' }}>
          <span className="text-secondary small" style={{ fontSize: '0.78rem' }}>
            {phaseText}
          </span>
          <span className="text-gold fw-bold small" style={{ fontSize: '0.78rem' }}>
            {progress}%
          </span>
        </div>
      </div>

      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%); }
          50% { transform: translateX(120%); }
          100% { transform: translateX(120%); }
        }
        @keyframes pulseGlow {
          0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.5; }
          100% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.9; }
        }
      `}</style>
    </div>
  );
};

export default LoginWelcomeOverlay;
