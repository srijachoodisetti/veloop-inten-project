import { createContext } from 'react';
import type {
  ActivityRecord,
  EarningTask,
  ToastMessage,
  CustomerProfile,
  NotificationPreferences,
  RewardItem,
  RedemptionRecord,
} from '../types/dashboard';

export interface XPContextType {
  xp: number;
  level: number;
  xpRequiredForNext: number;
  xpRemaining: number;
  progressPercent: number;
  nextLevel: number;
  nextLevelReward: string;
  veBalance: number;
  claimedTasks: string[];
  claimedRewards: string[];
  activityHistory: ActivityRecord[];
  redemptionHistory: RedemptionRecord[];
  customerProfile: CustomerProfile;
  notificationPreferences: NotificationPreferences;
  levelUpModalOpen: boolean;
  unlockedLevelReward: { level: number; reward: string; ves: number } | null;
  toast: ToastMessage | null;
  selectedRewardForDetail: RewardItem | null;
  rewardForConfirm: RewardItem | null;
  profileModalOpen: boolean;
  dailyGameXP: number;
  maxDailyGameXP: number;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  recordGameSession: (
    gameId: string,
    gameTitle: string,
    score: number,
    rawXp: number,
    summary: string
  ) => { xpAwarded: number; hitDailyCap: boolean; isNewBest: boolean };
  getGameBestScore: (gameId: string) => number;
  addXP: (amount: number, source: string, description: string, category?: ActivityRecord['category']) => void;
  claimTask: (task: EarningTask) => boolean;
  openRewardDetail: (reward: RewardItem) => void;
  closeRewardDetail: () => void;
  openRedemptionConfirm: (reward: RewardItem) => void;
  closeRedemptionConfirm: () => void;
  confirmRedemption: (reward: RewardItem) => boolean;
  updateCustomerProfile: (updated: Partial<CustomerProfile>) => void;
  updateNotificationPreferences: (updated: Partial<NotificationPreferences>) => void;
  closeLevelUpModal: () => void;
  clearToast: () => void;
  resetDemoData: () => void;
  setUserLevel?: (targetLevel: number) => void;
}

export const XPContext = createContext<XPContextType | undefined>(undefined);
