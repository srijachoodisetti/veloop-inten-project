import React from 'react';
import type { TierKey } from '../../data/premiumTiersData';
import { getTierByLevel } from '../../data/premiumTiersData';

export type BadgeSize = 'sm' | 'md' | 'lg' | 'xl' | 'hero';

interface LevelBadgeProps {
  level?: number;
  tierKey?: TierKey;
  size?: BadgeSize;
  showGlow?: boolean;
  showLabel?: boolean;
  status?: 'completed' | 'current' | 'locked';
  className?: string;
  onClick?: () => void;
}

const SIZE_MAP: Record<BadgeSize, { width: number; height: number; scale: number; fontSize: string }> = {
  sm: { width: 44, height: 50, scale: 0.36, fontSize: '0.62rem' },
  md: { width: 68, height: 78, scale: 0.55, fontSize: '0.72rem' },
  lg: { width: 104, height: 118, scale: 0.84, fontSize: '0.82rem' },
  xl: { width: 140, height: 160, scale: 1.12, fontSize: '0.95rem' },
  hero: { width: 184, height: 210, scale: 1.48, fontSize: '1.1rem' },
};

export const LevelBadge: React.FC<LevelBadgeProps> = ({
  level = 1,
  size = 'md',
  showGlow = true,
  showLabel = false,
  status = 'current',
  className = '',
  onClick,
}) => {
  const tier = getTierByLevel(level);
  const { width, height } = SIZE_MAP[size];
  const uniqueId = `badge-${tier.tierKey}-${level}-${size}`;

  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  // SVG dimensions: master coordinate space 120x136
  return (
    <div
      className={`level-badge-wrapper d-inline-flex flex-column align-items-center justify-content-center position-relative ${className} ${
        isCurrent ? 'level-badge-current' : ''
      } ${isLocked ? 'level-badge-locked' : ''}`}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
      }}
      title={`${tier.name} (Level ${tier.level}) - ${tier.finishName}`}
    >
      <div
        className="level-badge-svg-container position-relative d-flex align-items-center justify-content-center"
        style={{
          width,
          height,
          filter:
            showGlow && !isLocked
              ? `drop-shadow(0 0 ${size === 'hero' ? '24px' : size === 'xl' ? '18px' : '10px'} ${tier.gradient.glow})`
              : isLocked
              ? 'grayscale(35%) opacity(0.85)'
              : 'none',
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease',
        }}
      >
        <svg
          viewBox="0 0 120 136"
          width={width}
          height={height}
          xmlns="http://www.w3.org/2000/svg"
          className="level-badge-svg"
          style={{ overflow: 'visible' }}
        >
          <defs>
            {/* Metallic Gradients tailored for this tier */}
            <linearGradient id={`${uniqueId}-outer-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={tier.gradient.accent} />
              <stop offset="35%" stopColor={tier.gradient.primary} />
              <stop offset="70%" stopColor={tier.gradient.secondary} />
              <stop offset="100%" stopColor={tier.gradient.accent} />
            </linearGradient>

            <linearGradient id={`${uniqueId}-inner-rim`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={tier.gradient.secondary} />
              <stop offset="45%" stopColor={tier.gradient.primary} />
              <stop offset="75%" stopColor={tier.gradient.accent} />
              <stop offset="100%" stopColor={tier.gradient.secondary} />
            </linearGradient>

            <radialGradient id={`${uniqueId}-dial-bg`} cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor={tier.tierKey === 'apex' ? '#182032' : '#1e243a'} />
              <stop offset="55%" stopColor={tier.tierKey === 'apex' ? '#0b0f19' : '#141828'} />
              <stop offset="100%" stopColor={tier.tierKey === 'apex' ? '#04070d' : '#0e111d'} />
            </radialGradient>

            <linearGradient id={`${uniqueId}-plate-fill`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={tier.gradient.secondary} />
              <stop offset="50%" stopColor={tier.gradient.primary} />
              <stop offset="100%" stopColor={tier.gradient.secondary} />
            </linearGradient>

            <linearGradient id={`${uniqueId}-gold-accent`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            {/* Specular Light Sweep */}
            <linearGradient id={`${uniqueId}-specular`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* LAYER 1: Ambient Outer Backing / Drop Silhouette */}
          <path
            d="M 60 4 L 108 24 L 108 82 C 108 108 60 130 60 130 C 60 130 12 108 12 82 L 12 24 Z"
            fill="rgba(8, 10, 18, 0.75)"
            stroke="none"
          />

          {/* LAYER 2: Outer Faceted Beveled Metallic Crest */}
          <path
            d="M 60 6 L 106 25 L 106 80 C 106 104 60 126 60 126 C 60 126 14 104 14 80 L 14 25 Z"
            fill={`url(#${uniqueId}-outer-rim)`}
            stroke={tier.gradient.accent}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* LAYER 3: Secondary Stepped Bezel Ring */}
          <path
            d="M 60 12 L 100 29 L 100 78 C 100 98 60 118 60 118 C 60 118 20 98 20 78 L 20 29 Z"
            fill={`url(#${uniqueId}-inner-rim)`}
            stroke="rgba(0, 0, 0, 0.6)"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* LAYER 4: Deep Satin Inner Dial */}
          <path
            d="M 60 16 L 94 32 L 94 75 C 94 93 60 111 60 111 C 60 111 26 93 26 75 L 26 32 Z"
            fill={`url(#${uniqueId}-dial-bg)`}
            stroke={tier.gradient.secondary}
            strokeWidth="0.8"
          />

          {/* Specular Highlight Sheen on upper dial */}
          <path
            d="M 60 17 L 93 32 L 75 75 C 65 72 45 68 27 50 L 27 32 Z"
            fill={`url(#${uniqueId}-specular)`}
            opacity="0.6"
          />

          {/* LAYER 5: Tier Decorative Details & Micro-Engravings */}
          {/* Top Crest Stars */}
          <g transform="translate(60, 24)" textAnchor="middle">
            {/* Center Micro Star */}
            <polygon
              points="0,-4 1.2,-1 4,-1 1.8,0.8 2.6,3.6 0,2 -2.6,3.6 -1.8,0.8 -4,-1 -1.2,-1"
              fill={tier.gradient.accent}
            />
            {/* Flanking Stars for Levels 3+ */}
            {tier.level >= 3 && (
              <>
                <polygon
                  points="-14,-3 -13,-0.8 -10.5,-0.8 -12.2,0.6 -11.6,2.8 -14,1.6 -16.4,2.8 -15.8,0.6 -17.5,-0.8 -15,-0.8"
                  fill={tier.gradient.accent}
                  opacity="0.9"
                />
                <polygon
                  points="14,-3 15,-0.8 17.5,-0.8 15.8,0.6 16.4,2.8 14,1.6 11.6,2.8 12.2,0.6 10.5,-0.8 13,-0.8"
                  fill={tier.gradient.accent}
                  opacity="0.9"
                />
              </>
            )}
            {/* Additional Outer Stars for Levels 6+ */}
            {tier.level >= 6 && (
              <>
                <polygon
                  points="-25,-1 -24,0.8 -22,0.8 -23.4,2 -22.8,3.8 -25,2.7 -27.2,3.8 -26.6,2 -28,0.8 -26,0.8"
                  fill={tier.gradient.accent}
                  opacity="0.8"
                />
                <polygon
                  points="25,-1 26,0.8 28,0.8 26.6,2 27.2,3.8 25,2.7 22.8,3.8 23.4,2 22,0.8 24,0.8"
                  fill={tier.gradient.accent}
                  opacity="0.8"
                />
              </>
            )}
          </g>

          {/* Laurel Branch Filigree for Royal (7) and Apex (8) */}
          {tier.level >= 7 && (
            <g stroke={tier.gradient.accent} strokeWidth="0.8" fill="none" opacity="0.85">
              <path d="M 32 65 C 30 52 35 40 42 34" />
              <path d="M 88 65 C 90 52 85 40 78 34" />
              {/* Leaves */}
              <ellipse cx="33" cy="55" rx="3" ry="1.5" transform="rotate(-30 33 55)" fill={tier.gradient.accent} />
              <ellipse cx="36" cy="45" rx="3" ry="1.5" transform="rotate(-40 36 45)" fill={tier.gradient.accent} />
              <ellipse cx="87" cy="55" rx="3" ry="1.5" transform="rotate(30 87 55)" fill={tier.gradient.accent} />
              <ellipse cx="84" cy="45" rx="3" ry="1.5" transform="rotate(40 84 45)" fill={tier.gradient.accent} />
            </g>
          )}

          {/* LAYER 6: Central Emblem Vector Icon tailored to Tier Finish */}
          <g transform="translate(60, 56)">
            {/* TIER 1: Bronze Initiate - Beveled Chevron Shield */}
            {tier.tierKey === 'bronze' && (
              <g>
                <path
                  d="M 0 -20 L 16 -12 L 16 6 C 16 16 0 24 0 24 C 0 24 -16 16 -16 6 L -16 -12 Z"
                  fill={`url(#${uniqueId}-outer-rim)`}
                  stroke="#7c2d12"
                  strokeWidth="1.2"
                />
                <path
                  d="M 0 -15 L 11 -9 L 11 4 C 11 12 0 18 0 18 C 0 18 -11 12 -11 4 L -11 -9 Z"
                  fill="#7c2d12"
                />
                {/* Chevron */}
                <path
                  d="M -7 -4 L 0 3 L 7 -4 L 5 -7 L 0 -2 L -5 -7 Z"
                  fill={tier.gradient.accent}
                />
                <polygon points="0,-11 1.5,-7 5,-7 2.2,-5 3.2,-1 0,-3 -3.2,-1 -2.2,-5 -5,-7 -1.5,-7" fill="#fdba74" />
              </g>
            )}

            {/* TIER 2: Silver Explorer - Octagonal Chrome Compass Star */}
            {tier.tierKey === 'silver' && (
              <g>
                <circle cx="0" cy="0" r="18" fill={`url(#${uniqueId}-outer-rim)`} stroke="#475569" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="14" fill="#334155" />
                {/* Compass Star Points */}
                <polygon points="0,-14 3,-3 14,0 3,3 0,14 -3,3 -14,0 -3,-3" fill="#ffffff" />
                <polygon points="0,-14 0,0 14,0 0,0 0,14 0,0 -14,0 0,0" fill="#94a3b8" />
                <circle cx="0" cy="0" r="3.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="0.8" />
              </g>
            )}

            {/* TIER 3: Gold Vanguard - Imperial Gold Crown & Sunburst */}
            {tier.tierKey === 'gold' && (
              <g>
                <circle cx="0" cy="0" r="19" fill={`url(#${uniqueId}-outer-rim)`} stroke="#854d0e" strokeWidth="1" />
                <circle cx="0" cy="0" r="15" fill="#713f12" />
                {/* 3-Point Crown */}
                <path
                  d="M -11 7 L -11 -4 L -5 1 L 0 -8 L 5 1 L 11 -4 L 11 7 Z"
                  fill={`url(#${uniqueId}-gold-accent)`}
                  stroke="#451a03"
                  strokeWidth="0.8"
                />
                <circle cx="-11" cy="-5" r="1.5" fill="#fef08a" />
                <circle cx="0" cy="-9" r="1.8" fill="#fef08a" />
                <circle cx="11" cy="-5" r="1.5" fill="#fef08a" />
                <rect x="-10" y="8" width="20" height="2.5" rx="1" fill="#fef08a" />
              </g>
            )}

            {/* TIER 4: Platinum - Cool Platinum Falcon Wing Shield */}
            {tier.tierKey === 'platinum' && (
              <g>
                {/* Outer Shield */}
                <path
                  d="M 0 -19 L 17 -11 L 17 6 C 17 17 0 23 0 23 C 0 23 -17 17 -17 6 L -17 -11 Z"
                  fill={`url(#${uniqueId}-outer-rim)`}
                  stroke="#0369a1"
                  strokeWidth="1.2"
                />
                <path
                  d="M 0 -15 L 12 -8 L 12 4 C 12 13 0 18 0 18 C 0 18 -12 13 -12 4 L -12 -8 Z"
                  fill="#0c4a6e"
                />
                {/* Stylized Platinum Wings */}
                <path
                  d="M -9 2 C -11 -7 -3 -11 0 -12 C 3 -11 11 -7 9 2 C 7 0 3 -1 0 3 C -3 -1 -7 0 -9 2 Z"
                  fill="#ffffff"
                />
                <circle cx="0" cy="7" r="2.5" fill="#38bdf8" />
              </g>
            )}

            {/* TIER 5: Diamond - Icy Crystalline Brilliant Gem */}
            {tier.tierKey === 'diamond' && (
              <g>
                {/* Outer Glow Halo */}
                <polygon
                  points="0,-20 18,-6 11,16 -11,16 -18,-6"
                  fill={`url(#${uniqueId}-outer-rim)`}
                  stroke="#0284c7"
                  strokeWidth="1.2"
                />
                {/* Diamond Facets */}
                <polygon points="0,-16 14,-5 9,13 -9,13 -14,-5" fill="#082f49" />
                <polygon points="0,-16 7,-5 0,13 -7,-5" fill="#38bdf8" opacity="0.9" />
                <polygon points="0,-16 14,-5 7,-5" fill="#e0f2fe" opacity="0.95" />
                <polygon points="0,-16 -14,-5 -7,-5" fill="#7dd3fc" opacity="0.8" />
                <polygon points="7,-5 14,-5 9,13 0,13" fill="#0284c7" opacity="0.75" />
                <polygon points="-7,-5 -14,-5 -9,13 0,13" fill="#0369a1" opacity="0.85" />
                <circle cx="0" cy="-3" r="1.5" fill="#ffffff" />
              </g>
            )}

            {/* TIER 6: Elite Champion - Amethyst Starburst Crest */}
            {tier.tierKey === 'elite' && (
              <g>
                {/* Hexagonal Amethyst Seal */}
                <polygon
                  points="0,-19 16,-9 16,9 0,19 -16,9 -16,-9"
                  fill={`url(#${uniqueId}-outer-rim)`}
                  stroke="#581c87"
                  strokeWidth="1.2"
                />
                <polygon points="0,-15 13,-7 13,7 0,15 -13,7 -13,-7" fill="#3b0764" />
                {/* 8-Point Amethyst Starburst */}
                <polygon points="0,-12 3,-3 12,0 3,3 0,12 -3,3 -12,0 -3,-3" fill="#f3e8ff" />
                <polygon points="0,-12 0,0 12,0 0,0 0,12 0,0 -12,0 0,0" fill="#a855f7" />
                <polygon points="-7,-7 0,-2 2,-7" fill="#c084fc" />
                <polygon points="7,-7 2,-2 7,0" fill="#c084fc" />
                <polygon points="7,7 0,2 -2,7" fill="#c084fc" />
                <polygon points="-7,7 -2,2 -7,0" fill="#c084fc" />
                <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#581c87" strokeWidth="0.8" />
              </g>
            )}

            {/* TIER 7: Royal Sovereign - Sapphire & Bullion Gold Monarch Crown */}
            {tier.tierKey === 'royal' && (
              <g>
                {/* Royal Shield Plate */}
                <path
                  d="M 0 -20 C 12 -20 20 -14 20 -4 C 20 12 0 22 0 22 C 0 22 -20 12 -20 -4 C -20 -14 -12 -20 0 -20 Z"
                  fill="#172554"
                  stroke={`url(#${uniqueId}-outer-rim)`}
                  strokeWidth="1.5"
                />
                {/* Inner Arch */}
                <path
                  d="M 0 -16 C 9 -16 15 -11 15 -3 C 15 9 0 17 0 17 C 0 17 -15 9 -15 -3 C -15 -11 -9 -16 0 -16 Z"
                  fill="#1e3a8a"
                />
                {/* Gold Sovereign Imperial Crown */}
                <path
                  d="M -11 5 L -11 -4 L -5 0 L 0 -8 L 5 0 L 11 -4 L 11 5 Z"
                  fill={`url(#${uniqueId}-gold-accent)`}
                  stroke="#78350f"
                  strokeWidth="0.8"
                />
                <circle cx="-11" cy="-5" r="1.5" fill="#fef08a" />
                <circle cx="0" cy="-9" r="2" fill="#ffffff" />
                <circle cx="11" cy="-5" r="1.5" fill="#fef08a" />
                {/* Sapphire Gem in Base */}
                <rect x="-9" y="6" width="18" height="3" rx="1.2" fill="#d97706" />
                <circle cx="0" cy="7.5" r="1.2" fill="#60a5fa" />
              </g>
            )}

            {/* TIER 8: Apex Black Elite - Obsidian & Champagne Gold Sovereign Insignia */}
            {tier.tierKey === 'apex' && (
              <g>
                {/* Matte Obsidian Outer Shield */}
                <polygon
                  points="0,-21 19,-10 19,8 0,22 -19,8 -19,-10"
                  fill="#030712"
                  stroke={`url(#${uniqueId}-outer-rim)`}
                  strokeWidth="1.8"
                />
                <polygon
                  points="0,-17 15,-8 15,6 0,18 -15,6 -15,-8"
                  fill="#0b0f19"
                  stroke="#d4af37"
                  strokeWidth="0.8"
                />
                {/* Golden Apex Star & Crest */}
                <path
                  d="M 0 -14 L 3 -5 L 12 -4 L 5 2 L 7 11 L 0 6 L -7 11 L -5 2 L -12 -4 L -3 -5 Z"
                  fill={`url(#${uniqueId}-gold-accent)`}
                  stroke="#451a03"
                  strokeWidth="0.6"
                />
                {/* Diamond Apex Core */}
                <polygon points="0,-6 4,0 0,6 -4,0" fill="#ffffff" />
                <circle cx="0" cy="0" r="1.5" fill="#fde047" />
              </g>
            )}
          </g>

          {/* LAYER 7: Bottom Level Number Cartouche / Plate */}
          <g transform="translate(60, 102)">
            {/* Beveled Metallic Plate Frame */}
            <path
              d="M -26 -9 L 26 -9 L 22 9 L -22 9 Z"
              fill={`url(#${uniqueId}-plate-fill)`}
              stroke={tier.gradient.accent}
              strokeWidth="1"
            />
            {/* Inner Plate Inset */}
            <path
              d="M -23 -7 L 23 -7 L 20 7 L -20 7 Z"
              fill={tier.tierKey === 'apex' ? '#090d16' : '#0f1422'}
            />
            {/* Level Typography */}
            <text
              x="0"
              y="2.5"
              fill={tier.gradient.text}
              fontSize={size === 'hero' ? '8.5' : size === 'xl' ? '8' : '7.5'}
              fontWeight="900"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              letterSpacing="0.6"
              textAnchor="middle"
            >
              {tier.tierKey === 'apex' ? 'APEX' : `LVL ${tier.level}`}
            </text>
          </g>

          {/* LAYER 8: Current Pulsing Aura Overlay for Current Level */}
          {isCurrent && (
            <circle
              cx="60"
              cy="56"
              r="48"
              fill="none"
              stroke={tier.gradient.accent}
              strokeWidth="1.2"
              strokeDasharray="4 6"
              className="badge-orbit-pulse"
              opacity="0.65"
            />
          )}
        </svg>
      </div>

      {/* Optional bottom text label */}
      {showLabel && (
        <div className="badge-caption text-center mt-2">
          <span
            className="fw-bold d-block text-uppercase"
            style={{
              fontSize: SIZE_MAP[size].fontSize,
              color: tier.gradient.text,
              letterSpacing: '0.08em',
              lineHeight: 1.2,
            }}
          >
            {tier.badgeTitle}
          </span>
          <span className="small text-secondary" style={{ fontSize: '0.68rem' }}>
            {tier.finishName}
          </span>
        </div>
      )}
    </div>
  );
};

export default LevelBadge;
