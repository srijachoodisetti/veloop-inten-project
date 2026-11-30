export type TierKey =
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'diamond'
  | 'elite'
  | 'royal'
  | 'apex';

export interface TierPerkItem {
  icon: string;
  title: string;
  description: string;
}

export interface PremiumTier {
  level: number;
  tierKey: TierKey;
  name: string;
  subtitle: string;
  badgeTitle: string;
  romanNumeral: string;
  finishName: string;
  requiredXP: number;
  rewardValue: string;
  vesBonus: number;
  multiplier: string;
  multiplierNumeric: number;
  gradient: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    border: string;
    text: string;
  };
  summary: string;
  keyPerks: string[];
  detailedPerks: TierPerkItem[];
  exclusiveUnlock: string;
  gameUnlocks: string[];
}

export const PREMIUM_TIERS: PremiumTier[] = [
  {
    level: 1,
    tierKey: 'bronze',
    name: 'Bronze Initiate',
    subtitle: 'Foundation Tier',
    badgeTitle: 'BRONZE',
    romanNumeral: 'I',
    finishName: 'Warm Copper Metallic',
    requiredXP: 1000,
    rewardValue: '100 VEs',
    vesBonus: 100,
    multiplier: '1.0x Base',
    multiplierNumeric: 1.0,
    gradient: {
      primary: '#d97736',
      secondary: '#9a3412',
      accent: '#fdba74',
      glow: 'rgba(217, 119, 54, 0.35)',
      border: 'rgba(234, 110, 43, 0.6)',
      text: '#fdba74',
    },
    summary: 'The entry gateway to the VELOOP rewards ecosystem. Establish your member profile and begin earning verified XP.',
    keyPerks: [
      'Verified VELOOP Member ID',
      '1.0x Baseline XP Earning Multiplier',
      'Access to Core Learning Tasks',
      'Standard Dashboard Analytics',
    ],
    detailedPerks: [
      {
        icon: 'TbShieldCheck',
        title: 'Verified Member ID',
        description: 'Permanent cryptographic member identification for rewards tracking.',
      },
      {
        icon: 'TbCoins',
        title: '100 VEs Welcome Grant',
        description: 'Instant credit of 100 simulated Velocity Enterprise tokens upon milestone verification.',
      },
      {
        icon: 'TbTrendingUp',
        title: 'Core Earning Rate',
        description: 'Standard 1.0x multiplier across all baseline surveys and daily check-ins.',
      },
    ],
    exclusiveUnlock: 'Member Verification Badge',
    gameUnlocks: ['Quick Tap Challenge', 'Speed Reaction'],
  },
  {
    level: 2,
    tierKey: 'silver',
    name: 'Silver Explorer',
    subtitle: 'Accelerated Tier',
    badgeTitle: 'SILVER',
    romanNumeral: 'II',
    finishName: 'Polished Silver Chrome',
    requiredXP: 2500,
    rewardValue: '250 VEs',
    vesBonus: 250,
    multiplier: '1.1x Boost',
    multiplierNumeric: 1.1,
    gradient: {
      primary: '#e2e8f0',
      secondary: '#64748b',
      accent: '#f8fafc',
      glow: 'rgba(203, 213, 225, 0.4)',
      border: 'rgba(226, 232, 240, 0.65)',
      text: '#e2e8f0',
    },
    summary: 'Unlocks interactive daily challenge games and grants access to enhanced XP accelerators.',
    keyPerks: [
      '1.1x XP Earning Acceleration',
      'Unlock Daily Arcade Challenges',
      'Custom Chrome Profile Emblem',
      '+5% Bonus on Financial Literacy Modules',
    ],
    detailedPerks: [
      {
        icon: 'TbAward',
        title: 'Silver Chrome Status',
        description: 'Refined silver interface flair across all community leaderboards.',
      },
      {
        icon: 'TbCoins',
        title: '250 VEs Milestone Grant',
        description: 'Automated token deposit to your simulated rewards vault.',
      },
      {
        icon: 'TbDeviceGamepad2',
        title: 'Daily Arcade Unlocks',
        description: 'Access to Memory Match, Number Sequence, and Color Pattern games.',
      },
    ],
    exclusiveUnlock: 'Memory Match & Number Sequence Games',
    gameUnlocks: ['Memory Match', 'Number Sequence', 'Brain Quiz'],
  },
  {
    level: 3,
    tierKey: 'gold',
    name: 'Gold Vanguard',
    subtitle: 'Premier Prestige',
    badgeTitle: 'GOLD',
    romanNumeral: 'III',
    finishName: 'Rich Imperial Gold',
    requiredXP: 5000,
    rewardValue: '500 VEs',
    vesBonus: 500,
    multiplier: '1.25x Arcade',
    multiplierNumeric: 1.25,
    gradient: {
      primary: '#facc15',
      secondary: '#854d0e',
      accent: '#fef08a',
      glow: 'rgba(250, 204, 21, 0.45)',
      border: 'rgba(250, 204, 21, 0.75)',
      text: '#facc15',
    },
    summary: 'Elevates your earning velocity with a 1.25x tap challenge multiplier and exclusive gold UI flair.',
    keyPerks: [
      '1.25x Tap & Arcade XP Multiplier',
      'Imperial Gold Vanguard Profile Aura',
      'Early Weekend Double-XP Windows',
      'Priority Support Queue',
    ],
    detailedPerks: [
      {
        icon: 'TbCrown',
        title: 'Imperial Vanguard Crest',
        description: 'Distinguished golden badge emblem visible in top navigation and profile.',
      },
      {
        icon: 'TbCoins',
        title: '500 VEs Milestone Grant',
        description: 'Substantial token booster deposit with zero transaction fees.',
      },
      {
        icon: 'TbFlame',
        title: 'Double XP Weekend Access',
        description: 'Automated 2x multiplier windows every Saturday and Sunday.',
      },
    ],
    exclusiveUnlock: 'Gold Vanguard Theme & 1.25x Boost',
    gameUnlocks: ['Coin Catcher', 'Color Pattern', 'Word Scramble'],
  },
  {
    level: 4,
    tierKey: 'platinum',
    name: 'Velocity Platinum',
    subtitle: 'Elite Standard',
    badgeTitle: 'PLATINUM',
    romanNumeral: 'IV',
    finishName: 'Cool Liquid Platinum',
    requiredXP: 8000,
    rewardValue: '750 VEs',
    vesBonus: 750,
    multiplier: '1.4x Global',
    multiplierNumeric: 1.4,
    gradient: {
      primary: '#38bdf8',
      secondary: '#0369a1',
      accent: '#f0f9ff',
      glow: 'rgba(56, 189, 248, 0.45)',
      border: 'rgba(125, 211, 252, 0.7)',
      text: '#38bdf8',
    },
    summary: 'The benchmark of serious fintech achievers. Features cool platinum aesthetics and a 1.4x global multiplier.',
    keyPerks: [
      '1.4x Global XP Multiplier across all modes',
      '750 VEs Milestone Bonus',
      '0% Simulated FX Conversion Pass',
      'Exclusive Platinum Lounge Access',
    ],
    detailedPerks: [
      {
        icon: 'TbShieldFilled',
        title: 'Platinum Suite Privileges',
        description: 'Expedited processing for all simulated reward vouchers and gift redemptions.',
      },
      {
        icon: 'TbCoins',
        title: '750 VEs Milestone Grant',
        description: 'Automated deposit of 750 VEs directly into your account balance.',
      },
      {
        icon: 'TbTrendingUp',
        title: '1.4x Global Earning Acceleration',
        description: 'Applies to learning modules, daily activities, and interactive challenges.',
      },
    ],
    exclusiveUnlock: '0% Simulated FX Fee Pass',
    gameUnlocks: ['All 8 Standard Arcade Challenges Unrestricted'],
  },
  {
    level: 5,
    tierKey: 'diamond',
    name: 'Diamond Sovereign',
    subtitle: 'Luminary Rank',
    badgeTitle: 'DIAMOND',
    romanNumeral: 'V',
    finishName: 'Icy Blue Crystal',
    requiredXP: 12000,
    rewardValue: '1,000 VEs',
    vesBonus: 1000,
    multiplier: '1.6x Apex',
    multiplierNumeric: 1.6,
    gradient: {
      primary: '#0ea5e9',
      secondary: '#0c4a6e',
      accent: '#e0f2fe',
      glow: 'rgba(14, 165, 233, 0.5)',
      border: 'rgba(56, 189, 248, 0.8)',
      text: '#38bdf8',
    },
    summary: 'Prismatic crystal tier reserved for consistent power users. Unlocks unlimited arcade runs and 1,000 VEs.',
    keyPerks: [
      '1.6x Global XP Multiplier',
      '1,000 VEs Sovereign Token Grant',
      'Diamond Holographic Profile Border',
      'Alpha Feature & Beta Sandbox Preview',
    ],
    detailedPerks: [
      {
        icon: 'TbDiamond',
        title: 'Diamond Prismatic Crest',
        description: 'Custom diamond geometry badge with crystalline light refraction.',
      },
      {
        icon: 'TbCoins',
        title: '1,000 VEs Token Grant',
        description: 'Tier-five sovereign milestone reward credited upon rank advancement.',
      },
      {
        icon: 'TbSparkles',
        title: 'Beta Sandbox Preview',
        description: 'Test upcoming 3D runner mechanics before public release.',
      },
    ],
    exclusiveUnlock: 'Alpha 3D Runner Preview Access',
    gameUnlocks: ['Beta Sandbox', 'High-Score Leaderboard Access'],
  },
  {
    level: 6,
    tierKey: 'elite',
    name: 'Elite Champion',
    subtitle: 'Sovereign High-Tier',
    badgeTitle: 'ELITE',
    romanNumeral: 'VI',
    finishName: 'Amethyst Violet & Purple',
    requiredXP: 17000,
    rewardValue: '1,500 VEs',
    vesBonus: 1500,
    multiplier: '1.8x High-Roller',
    multiplierNumeric: 1.8,
    gradient: {
      primary: '#a855f7',
      secondary: '#581c87',
      accent: '#f3e8ff',
      glow: 'rgba(168, 85, 247, 0.5)',
      border: 'rgba(192, 132, 252, 0.75)',
      text: '#c084fc',
    },
    summary: 'Royal amethyst visual signature with 1.8x high-roller velocity and private Discord masterclass invites.',
    keyPerks: [
      '1.8x High-Roller Earning Velocity',
      '1,500 VEs Milestone Grant',
      'Violet Nebula Profile Aura',
      'Elite Champion Forum Spotlight',
    ],
    detailedPerks: [
      {
        icon: 'TbStar',
        title: 'Amethyst Champion Medal',
        description: 'High-tier emblem showcasing your top 5% status across the platform.',
      },
      {
        icon: 'TbCoins',
        title: '1,500 VEs Token Grant',
        description: 'High-volume token bonus to fund premier rewards redemptions.',
      },
      {
        icon: 'TbTarget',
        title: 'Champion Masterclass Access',
        description: 'Exclusive financial wellness content curated by industry leaders.',
      },
    ],
    exclusiveUnlock: 'Elite VIP Rewards Catalog Access',
    gameUnlocks: ['Competitive Tournaments', 'Weekly Boss Challenges'],
  },
  {
    level: 7,
    tierKey: 'royal',
    name: 'Royal Sovereign',
    subtitle: 'Monarch Syndicate',
    badgeTitle: 'ROYAL',
    romanNumeral: 'VII',
    finishName: 'Royal Sapphire & Bullion Gold',
    requiredXP: 23000,
    rewardValue: '2,500 VEs',
    vesBonus: 2500,
    multiplier: '2.0x Double Velocity',
    multiplierNumeric: 2.0,
    gradient: {
      primary: '#2563eb',
      secondary: '#1e3a8a',
      accent: '#fbbf24',
      glow: 'rgba(37, 99, 235, 0.55)',
      border: 'rgba(251, 191, 36, 0.75)',
      text: '#60a5fa',
    },
    summary: 'A regal synthesis of deep royal sapphire and bullion gold. Delivers permanent 2.0x double velocity.',
    keyPerks: [
      'Permanent 2.0x Double XP Rate',
      '2,500 VEs Sovereign Treasury Grant',
      'Host Custom Community Challenges',
      'Executive Concierge Hotline',
    ],
    detailedPerks: [
      {
        icon: 'TbCrownFilled',
        title: 'Monarch Crown Insignia',
        description: 'Deep royal sapphire emblem edged in 24k bullion filigree.',
      },
      {
        icon: 'TbCoins',
        title: '2,500 VEs Treasury Grant',
        description: 'Substantial treasury endowment for advanced tier participants.',
      },
      {
        icon: 'TbTrophy',
        title: 'Community Challenge Host',
        description: 'Ability to create custom public challenges with rewards pools.',
      },
    ],
    exclusiveUnlock: 'Temple Gold Runner 3D Full Access',
    gameUnlocks: ['Temple Gold Runner 3D', 'Quantum Warp Runner 3D'],
  },
  {
    level: 8,
    tierKey: 'apex',
    name: 'Apex Black Elite',
    subtitle: 'Ultimate Zenith',
    badgeTitle: 'APEX BLACK',
    romanNumeral: 'VIII',
    finishName: 'Obsidian Black & Champagne Gold',
    requiredXP: 30000,
    rewardValue: '5,000 VEs',
    vesBonus: 5000,
    multiplier: '2.5x Grandmaster',
    multiplierNumeric: 2.5,
    gradient: {
      primary: '#d4af37',
      secondary: '#090d16',
      accent: '#fef08a',
      glow: 'rgba(212, 175, 55, 0.6)',
      border: 'rgba(212, 175, 55, 0.85)',
      text: '#fef08a',
    },
    summary: 'The crowning pinnacle of the VELOOP hierarchy. Matte obsidian finish with polished champagne gold trim and 2.5x rate.',
    keyPerks: [
      '2.5x Grandmaster Earning Velocity',
      '5,000 VEs Immortal Milestone Deposit',
      'Permanent Hall of Fame Induction',
      'Instant Day-One Unlock for All Future Games',
    ],
    detailedPerks: [
      {
        icon: 'TbRosetteFilled',
        title: 'Apex Obsidian Emblem',
        description: 'The pinnacle emblem with diamond center, laurel filigree, and champagne gold trim.',
      },
      {
        icon: 'TbCoins',
        title: '5,000 VEs Sovereign Grant',
        description: 'Maximum milestone award credited directly to verified members.',
      },
      {
        icon: 'TbStars',
        title: 'Hall of Fame Wall',
        description: 'Permanent placement in the VELOOP Global Hall of Fame registry.',
      },
    ],
    exclusiveUnlock: 'Cyber Vault Rush 3D & Lifetime Apex Flairs',
    gameUnlocks: ['Temple Gold Runner 3D', 'Quantum Warp Runner 3D', 'Cyber Vault Rush 3D'],
  },
];

export const getTierByLevel = (level: number): PremiumTier => {
  const boundedLevel = Math.max(1, Math.min(8, level));
  return PREMIUM_TIERS.find((t) => t.level === boundedLevel) || PREMIUM_TIERS[0];
};

export const getNextTier = (level: number): PremiumTier | null => {
  if (level >= 8) return null;
  return getTierByLevel(level + 1);
};

export const getTierStatus = (
  tierLevel: number,
  currentUserLevel: number
): 'completed' | 'current' | 'locked' => {
  if (tierLevel < currentUserLevel) return 'completed';
  if (tierLevel === currentUserLevel) return 'current';
  return 'locked';
};
