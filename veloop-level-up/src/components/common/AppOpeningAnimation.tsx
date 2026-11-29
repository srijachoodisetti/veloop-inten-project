import React, { useState, useEffect } from 'react';

export const AppOpeningAnimation: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // 1. Start fade-out at 1.4s
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1400);

    // 2. Complete and remove from DOM at 1.9s
    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const handleDismiss = () => {
    setFading(true);
    setTimeout(() => setVisible(false), 300);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleDismiss}
      className="position-fixed top-0 start-0 w-100 vh-100 d-flex flex-column align-items-center justify-content-center text-center select-none"
      style={{
        zIndex: 999999,
        backgroundColor: '#131522',
        opacity: fading ? 0 : 1,
        transform: fading ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer',
      }}
      title="Click to enter"
    >
      {/* Ambient Radial Spotlight */}
      <div
        className="position-absolute top-50 start-50 translate-middle rounded-circle"
        style={{
          width: 'min(90vw, 420px)',
          height: 'min(90vw, 420px)',
          background: 'radial-gradient(circle, rgba(245, 184, 61, 0.18) 0%, rgba(32, 37, 61, 0.3) 45%, transparent 70%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />

      {/* Expanding Ripple Ring 1 */}
      <div
        className="position-absolute top-50 start-50 translate-middle rounded-circle"
        style={{
          width: 140,
          height: 140,
          border: '1px solid rgba(245, 184, 61, 0.35)',
          animation: 'veloopAppPulse 1.8s infinite ease-out',
          pointerEvents: 'none',
        }}
      />

      {/* Expanding Ripple Ring 2 */}
      <div
        className="position-absolute top-50 start-50 translate-middle rounded-circle"
        style={{
          width: 190,
          height: 190,
          border: '1px dashed rgba(56, 189, 248, 0.25)',
          animation: 'veloopAppPulse 1.8s infinite ease-out 0.35s',
          pointerEvents: 'none',
        }}
      />

      {/* Center Icon & Branding */}
      <div
        className="position-relative d-flex flex-column align-items-center"
        style={{
          animation: 'veloopAppEnter 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Emblem Tile */}
        <div
          className="d-flex align-items-center justify-content-center rounded-4 mb-3 position-relative overflow-hidden"
          style={{
            width: 76,
            height: 76,
            background: 'linear-gradient(145deg, #242944 0%, #151829 100%)',
            border: '2px solid rgba(245, 184, 61, 0.55)',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.65), 0 0 24px rgba(245, 184, 61, 0.25)',
          }}
        >
          {/* Shimmer Light Reflection Sweep */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              background: 'linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.3) 50%, transparent 80%)',
              animation: 'veloopAppShimmer 1.5s infinite ease-in-out',
            }}
          />
          <span
            className="fw-bold text-gold display-6 mb-0"
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              textShadow: '0 2px 12px rgba(245, 184, 61, 0.5)',
            }}
          >
            V
          </span>
        </div>

        {/* Brand Name */}
        <div className="d-flex align-items-center gap-1 mb-1">
          <span
            className="fw-bold text-white tracking-widest text-uppercase fs-4"
            style={{ letterSpacing: '0.22em' }}
          >
            VELOOP<span className="text-gold">.</span>
          </span>
        </div>

        {/* Subhead with Expanding Gold Line */}
        <span
          className="text-secondary small text-uppercase"
          style={{ letterSpacing: '0.28em', fontSize: '0.68rem', fontWeight: 600 }}
        >
          Rewards Platform
        </span>

        <div
          className="mt-3 rounded-pill"
          style={{
            width: 48,
            height: 2,
            background: 'linear-gradient(90deg, transparent, #f5b83d, transparent)',
            animation: 'veloopLineWidth 1.2s ease-in-out infinite alternate',
          }}
        />
      </div>

      <style>{`
        @keyframes veloopAppEnter {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes veloopAppPulse {
          0% { transform: translate(-50%, -50%) scale(0.7); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
        }
        @keyframes veloopAppShimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        @keyframes veloopLineWidth {
          0% { width: 32px; opacity: 0.4; }
          100% { width: 72px; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AppOpeningAnimation;
