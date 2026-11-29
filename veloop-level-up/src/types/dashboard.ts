export type LevelStatus = 'completed' | 'current' | 'locked';

export interface LevelInfo {
  level: number;
  title: string;
  requiredXP: number;
  rewardText: string;
  rewardValue: string;
  status: LevelStatus;
  perks: string[];
  iconName: string;
}

export type ActivityCategory = 'earning' | 'game' | 'milestone' | 'tier' | 'redemption';

export interface ActivityRecord {
  id: string;
  title: string;
  category: ActivityCategory;
  xpEarned: number;
  date: string;
  status: 'Completed' | 'Verified';
  description: string;
  referenceId?: string;
}

export interface EarningTask {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  category: string;
  iconName: string;
  buttonText: string;
  isOneTime: boolean;
  status: 'available' | 'claimed' | 'in_progress';
  estimatedTime?: string;
}

export interface RewardItem {
  id: string;
  title: string;
  category: 'Fintech Perk' | 'Cosmetic Skin' | 'Bonus Multiplier' | 'VIP Access' | 'Milestone Grant';
  description: string;
  detailedTerms: string;
  veCost: number;
  requiredLevel: number;
  unlocked: boolean;
  claimed: boolean;
  badgeText: string;
  iconName: string;
  deliveryType: 'Instant In-App' | 'Digital Code' | 'Profile Flair';
}

export interface RedemptionRecord {
  id: string;
  rewardId: string;
  rewardTitle: string;
  veCost: number;
  timestamp: string;
  simulatedDeliveryCode: string;
  status: 'Fulfilled (Demo)' | 'Simulated Active';
}

export interface CustomerProfile {
  name: string;
  email: string;
  memberId: string;
  role: string;
  avatarUrl: string;
  joinedDate: string;
  tierStatus: string;
  phone?: string;
  preferredCurrency: string;
  isProfileConfigured?: boolean;
}

export interface NotificationPreferences {
  tierMilestones: boolean;
  dailyStreak: boolean;
  gameEvents: boolean;
  securityAlerts: boolean;
  emailDigest: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'achievement';
}
