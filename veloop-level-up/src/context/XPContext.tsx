import React, { useState, useEffect, useCallback, useRef } from 'react';
import type {
  ActivityRecord,
  EarningTask,
  ToastMessage,
  CustomerProfile,
  NotificationPreferences,
  RewardItem,
  RedemptionRecord,
} from '../types/dashboard';
import { initialNotificationPreferences } from '../data/navigationData';
import { initialActivityRecords } from '../data/activityData';
import { XPContext } from './xpContextDefinition';
import { useAuth } from './authContextDefinition';
import {
  updateUserProfileData,
  saveActivityRecordToFirestore,
  getUserActivitiesFromFirestore,
} from '../services/userService';
import { saveGameSessionToFirestore } from '../services/gameService';
import {
  saveRewardRedemptionToFirestore,
  getUserRedemptionsFromFirestore,
} from '../services/rewardService';

interface LevelThreshold {
  level: number;
  requiredXP: number;
  rewardText: string;
  vesBonus: number;
  tierName: string;
}

const LEVEL_THRESHOLDS: LevelThreshold[] = [
  { level: 1, requiredXP: 1000, rewardText: 'Bronze Member Badge', vesBonus: 100, tierName: 'Bronze Explorer' },
  { level: 2, requiredXP: 2500, rewardText: 'Explorer Pack', vesBonus: 200, tierName: 'Bronze Vanguard' },
  { level: 3, requiredXP: 5000, rewardText: 'Silver Tier Upgrade', vesBonus: 350, tierName: 'Silver Tier' },
  { level: 4, requiredXP: 8000, rewardText: 'Gold Vanguard Status', vesBonus: 500, tierName: 'Gold Vanguard' },
  { level: 5, requiredXP: 12000, rewardText: '500 VEs + Platinum Suite', vesBonus: 500, tierName: 'Velocity Platinum' },
  { level: 6, requiredXP: 17000, rewardText: 'Diamond Sovereign Pack', vesBonus: 750, tierName: 'Diamond Sovereign' },
  { level: 7, requiredXP: 23000, rewardText: 'Master Guild Insignia', vesBonus: 1000, tierName: 'Master Guild' },
  { level: 8, requiredXP: 30000, rewardText: 'Apex Legend Insignia', vesBonus: 1500, tierName: 'Apex Legend' },
  { level: 9, requiredXP: 38000, rewardText: 'Elite Champion Medal', vesBonus: 2000, tierName: 'Elite Champion' },
  { level: 10, requiredXP: 47000, rewardText: 'Temple Gold Runner Unlock', vesBonus: 2500, tierName: 'Titanium Sentinel' },
  { level: 11, requiredXP: 57000, rewardText: 'Astral Vanguard Pass', vesBonus: 3000, tierName: 'Astral Vanguard' },
  { level: 12, requiredXP: 68000, rewardText: 'Quantum Warp Runner Unlock', vesBonus: 3500, tierName: 'Quantum Voyager' },
  { level: 13, requiredXP: 80000, rewardText: 'Cyber Overlord Flair', vesBonus: 4000, tierName: 'Cyber Overlord' },
  { level: 14, requiredXP: 93000, rewardText: 'Mythic Legend Badge', vesBonus: 4500, tierName: 'Mythic Legend' },
  { level: 15, requiredXP: 108000, rewardText: 'Cyber Vault Rush Unlock', vesBonus: 5000, tierName: 'Celestial Apex' },
  { level: 16, requiredXP: 125000, rewardText: 'Hall of Fame Immortal Trophy', vesBonus: 6000, tierName: 'Immortal Apex' },
];

const getTierStatusForLevel = (lvl: number): string => {
  const match = LEVEL_THRESHOLDS.find((t) => t.level === lvl);
  return match ? match.tierName : 'Gold Vanguard';
};

interface UserXPState {
  xp: number;
  level: number;
  veBalance: number;
  claimedTasks: string[];
  claimedRewards: string[];
  activityHistory: ActivityRecord[];
  redemptionHistory: RedemptionRecord[];
  customerProfile: CustomerProfile;
  notificationPreferences: NotificationPreferences;
  dailyGameXP: number;
  lastGameDate: string;
}

const calculateLevelFromXP = (currentXp: number): number => {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (currentXp >= LEVEL_THRESHOLDS[i].requiredXP) {
      return Math.min(16, LEVEL_THRESHOLDS[i].level + 1);
    }
  }
  return 1;
};

const getPersistKey = (uid?: string | null): string => {
  return uid ? `veloop_user_state_${uid}` : 'veloop_fintech_rewards_v3';
};

const persistState = (stateToSave: UserXPState, uid?: string | null) => {
  try {
    const key = getPersistKey(uid);
    localStorage.setItem(key, JSON.stringify(stateToSave));
    localStorage.setItem('veloop_fintech_rewards_v3', JSON.stringify(stateToSave));
  } catch (err) {
    console.warn('Failed to save user state to localStorage:', err);
  }
};

const createBaselineState = (
  displayName: string = '',
  email: string = '',
  memberId: string = 'VEL-MEMBER'
): UserXPState => ({
  xp: 6420,
  level: 4,
  veBalance: 750,
  claimedTasks: [],
  claimedRewards: [],
  activityHistory: initialActivityRecords,
  redemptionHistory: [],
  customerProfile: {
    name: displayName,
    email: email,
    memberId: memberId,
    role: 'Rewards Member',
    avatarUrl: '',
    joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    tierStatus: 'Gold Vanguard',
    phone: '',
    preferredCurrency: 'USD ($)',
    isProfileConfigured: Boolean(displayName),
  },
  notificationPreferences: initialNotificationPreferences,
  dailyGameXP: 0,
  lastGameDate: new Date().toISOString().slice(0, 10),
});

const loadInitialState = (): UserXPState => {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('veloop_user_state_') || key === 'veloop_fintech_rewards_v3')) {
        const item = localStorage.getItem(key);
        if (item) {
          const parsed = JSON.parse(item);
          if (parsed && typeof parsed.xp === 'number') {
            const computedLvl = calculateLevelFromXP(parsed.xp);
            const resolvedLvl = Math.max(parsed.level || 4, computedLvl, 4);
            return {
              ...parsed,
              level: resolvedLvl,
              activityHistory:
                Array.isArray(parsed.activityHistory) && parsed.activityHistory.length > 0
                  ? parsed.activityHistory
                  : initialActivityRecords,
              customerProfile: {
                ...parsed.customerProfile,
                tierStatus: getTierStatusForLevel(resolvedLvl),
              },
            };
          }
        }
      }
    }
  } catch {
    // fallback to default baseline
  }
  return createBaselineState();
};

export const XPProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, userProfile } = useAuth();

  const [state, setState] = useState<UserXPState>(() => loadInitialState());
  const stateRef = useRef<UserXPState>(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const [levelUpModalOpen, setLevelUpModalOpen] = useState(false);
  const [unlockedLevelReward, setUnlockedLevelReward] = useState<{
    level: number;
    reward: string;
    ves: number;
  } | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [selectedRewardForDetail, setSelectedRewardForDetail] = useState<RewardItem | null>(null);
  const [rewardForConfirm, setRewardForConfirm] = useState<RewardItem | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const openProfileModal = () => setProfileModalOpen(true);
  const closeProfileModal = () => setProfileModalOpen(false);

  const MAX_DAILY_GAME_XP = 500;

  // Track initial sync per user to avoid wiping
  const lastLoadedUid = useRef<string | null>(null);

  // Synchronize state with authenticated Firestore user - never decreasing
  useEffect(() => {
    let isCancelled = false;

    if (!currentUser) {
      if (lastLoadedUid.current !== null) {
        lastLoadedUid.current = null;
        Promise.resolve().then(() => {
          if (!isCancelled) {
            setState(loadInitialState());
          }
        });
      }
      return () => {
        isCancelled = true;
      };
    }

    const uid = currentUser.uid;

    if (lastLoadedUid.current !== uid) {
      lastLoadedUid.current = uid;

      // Load cached local state for this specific user if available
      let localUserState: UserXPState | null = null;
      try {
        const saved = localStorage.getItem(`veloop_user_state_${uid}`);
        if (saved) {
          localUserState = JSON.parse(saved);
        }
      } catch {
        // ignore
      }

      // Load remote subcollection records and initialize state asynchronously
      Promise.all([
        getUserActivitiesFromFirestore(uid),
        getUserRedemptionsFromFirestore(uid),
      ]).then(([activities, redemptions]) => {
        if (isCancelled) return;
        const memberId =
          userProfile?.memberId ||
          localUserState?.customerProfile.memberId ||
          `VEL-${uid.substring(0, 6).toUpperCase()}`;
        const displayName =
          userProfile?.displayName ||
          localUserState?.customerProfile.name ||
          currentUser.displayName ||
          '';
        const email =
          userProfile?.email ||
          localUserState?.customerProfile.email ||
          currentUser.email ||
          '';

        const firestoreXP = typeof userProfile?.totalXP === 'number' ? userProfile.totalXP : 0;
        const firestoreLevel = typeof userProfile?.currentLevel === 'number' ? userProfile.currentLevel : 1;
        const firestoreVEs = typeof userProfile?.veBalance === 'number' ? userProfile.veBalance : 0;

        const localXP = typeof localUserState?.xp === 'number' ? localUserState.xp : 6420;
        const localLevel = typeof localUserState?.level === 'number' ? localUserState.level : 4;
        const localVEs = typeof localUserState?.veBalance === 'number' ? localUserState.veBalance : 750;

        // Take the maximum so the user's level or XP NEVER decreases on reload
        const finalXP = Math.max(localXP, firestoreXP, 6420);
        const finalLevel = Math.max(localLevel, firestoreLevel, calculateLevelFromXP(finalXP), 4);
        const finalVEs = Math.max(localVEs, firestoreVEs, 750);

        let loadedActivities = activities;
        if (loadedActivities.length === 0 && localUserState?.activityHistory?.length) {
          loadedActivities = localUserState.activityHistory;
        }
        if (loadedActivities.length === 0) {
          loadedActivities = initialActivityRecords;
        }

        setState((prev) => {
          const updated: UserXPState = {
            ...prev,
            xp: finalXP,
            level: finalLevel,
            veBalance: finalVEs,
            activityHistory: loadedActivities,
            redemptionHistory: redemptions.length > 0 ? redemptions : prev.redemptionHistory,
            claimedRewards: redemptions.map((r) => r.rewardId),
            customerProfile: {
              ...prev.customerProfile,
              name: displayName,
              email: email,
              memberId: memberId,
              role: userProfile?.role || localUserState?.customerProfile.role || 'Rewards Member',
              preferredCurrency:
                userProfile?.preferredCurrency ||
                localUserState?.customerProfile.preferredCurrency ||
                'USD ($)',
              avatarUrl: currentUser.photoURL || '',
              tierStatus: getTierStatusForLevel(finalLevel),
              isProfileConfigured: Boolean(displayName),
            },
          };
          persistState(updated, uid);
          return updated;
        });

        // Sync higher values back to Firestore
        if (finalXP > firestoreXP || finalLevel > firestoreLevel || finalVEs > firestoreVEs) {
          updateUserProfileData(uid, {
            totalXP: finalXP,
            currentLevel: finalLevel,
            veBalance: finalVEs,
          }).catch((err) => console.warn('Could not sync baseline XP to Firestore:', err));
        }
      });
    } else if (userProfile) {
      // Update when userProfile updates via real-time listener (never allow drop)
      Promise.resolve().then(() => {
        if (!isCancelled) {
          setState((prev) => {
            const firestoreXP = typeof userProfile.totalXP === 'number' ? userProfile.totalXP : prev.xp;
            const firestoreLevel = typeof userProfile.currentLevel === 'number' ? userProfile.currentLevel : prev.level;
            const firestoreVEs = typeof userProfile.veBalance === 'number' ? userProfile.veBalance : prev.veBalance;

            const finalXP = Math.max(prev.xp, firestoreXP);
            const finalLevel = Math.max(prev.level, firestoreLevel, calculateLevelFromXP(finalXP));
            const finalVEs = Math.max(prev.veBalance, firestoreVEs);

            const updated: UserXPState = {
              ...prev,
              xp: finalXP,
              level: finalLevel,
              veBalance: finalVEs,
              customerProfile: {
                ...prev.customerProfile,
                name: userProfile.displayName || prev.customerProfile.name,
                email: userProfile.email || prev.customerProfile.email,
                role: userProfile.role || prev.customerProfile.role,
                preferredCurrency: userProfile.preferredCurrency || prev.customerProfile.preferredCurrency,
                tierStatus: getTierStatusForLevel(finalLevel),
                isProfileConfigured: Boolean(userProfile.displayName),
              },
            };
            persistState(updated, currentUser?.uid);
            return updated;
          });
        }
      });
    }

    return () => {
      isCancelled = true;
    };
  }, [currentUser, userProfile]);

  const getGameBestScore = (gameId: string): number => {
    try {
      const key = currentUser ? `veloop_${currentUser.uid}_game_best_${gameId}` : `veloop_game_best_${gameId}`;
      const saved = localStorage.getItem(key);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  };

  const nextLevel = Math.min(16, state.level + 1);
  const currentTierThreshold =
    LEVEL_THRESHOLDS.find((t) => t.level === state.level) || LEVEL_THRESHOLDS[3];
  const xpRequiredForNext = currentTierThreshold.requiredXP;
  const xpRemaining = Math.max(0, xpRequiredForNext - state.xp);

  const prevRequired =
    state.level === 1
      ? 0
      : LEVEL_THRESHOLDS.find((t) => t.level === state.level - 1)?.requiredXP || 0;
  const range = Math.max(1, xpRequiredForNext - prevRequired);
  const progressInBracket = Math.max(0, state.xp - prevRequired);
  const progressPercent = Math.min(100, Math.round((progressInBracket / range) * 100));

  const nextLevelReward =
    state.level >= 16 ? 'Immortal Apex Mastered' : `${currentTierThreshold.vesBonus} VEs`;

  const clearToast = () => setToast(null);

  const addXP = useCallback(
    (
      amount: number,
      source: string,
      description: string,
      category: ActivityRecord['category'] = 'earning'
    ) => {
      const current = stateRef.current;
      const newXP = current.xp + amount;
      let newLevel = current.level;
      let addedVEs = 0;
      let promotedReward: { level: number; reward: string; ves: number } | null = null;

      for (const t of LEVEL_THRESHOLDS) {
        if (newXP >= t.requiredXP && current.level < t.level + 1 && t.level < 16) {
          if (t.level + 1 > newLevel) {
            newLevel = t.level + 1;
            promotedReward = {
              level: newLevel,
              reward: t.rewardText,
              ves: t.vesBonus,
            };
            addedVEs += t.vesBonus;
          }
        }
      }

      const newActivity: ActivityRecord = {
        id: `act-${Date.now()}`,
        title: source,
        category,
        xpEarned: amount,
        date: 'Just now',
        status: 'Completed',
        description,
        referenceId: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      };

      const updatedVEBalance = current.veBalance + addedVEs;

      const updated: UserXPState = {
        ...current,
        xp: newXP,
        level: newLevel,
        veBalance: updatedVEBalance,
        activityHistory: [newActivity, ...current.activityHistory],
        customerProfile: {
          ...current.customerProfile,
          tierStatus: getTierStatusForLevel(newLevel),
        },
      };

      stateRef.current = updated;
      persistState(updated, currentUser?.uid);
      setState(updated);

      // Synchronize to Firestore for logged in user
      if (currentUser) {
        updateUserProfileData(currentUser.uid, {
          totalXP: newXP,
          currentLevel: newLevel,
          veBalance: updatedVEBalance,
        }).catch((err) => console.warn('Could not sync XP to Firestore:', err));

        saveActivityRecordToFirestore(currentUser.uid, newActivity).catch((err) =>
          console.warn('Could not sync activity to Firestore:', err)
        );
      }

      if (promotedReward) {
        setUnlockedLevelReward(promotedReward);
        setLevelUpModalOpen(true);
        setToast({
          id: `t-${Date.now()}`,
          title: `Tier Promotion: Level ${promotedReward.level}`,
          message: `Unlocked ${promotedReward.reward} and credited +${promotedReward.ves} VEs bonus.`,
          type: 'achievement',
        });

        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('veloop_push_notification', {
              detail: {
                title: `Level Up! Reached Level ${promotedReward.level}`,
                message: `Promoted to Level ${promotedReward.level}! Bonus +${promotedReward.ves} VEs credited.`,
                fullMessage: `Congratulations! Your account has advanced to Level ${promotedReward.level}.\n\nYou unlocked "${promotedReward.reward}" and received +${promotedReward.ves} VEs in milestone bonus.\n\nKeep participating to reach the Apex Master tiers!`,
                type: 'tier',
                actionPath: '/level-progress',
                actionLabel: 'View Level Roadmap',
                sender: 'VELOOP Level Progression System',
              },
            })
          );
        }
      } else {
        setToast({
          id: `t-${Date.now()}`,
          title: `+${amount} XP Deposited`,
          message: source,
          type: 'success',
        });
      }
    },
    [currentUser]
  );

  const recordGameSession = (
    gameId: string,
    gameTitle: string,
    score: number,
    rawXp: number,
    summary: string
  ): { xpAwarded: number; hitDailyCap: boolean; isNewBest: boolean } => {
    const today = new Date().toISOString().slice(0, 10);
    const MAX_DAILY_GAME_XP = 100000;

    const isNewDay = state.lastGameDate !== today;
    const currentDailyXP = isNewDay ? 0 : state.dailyGameXP;

    let xpAwarded = rawXp;
    let hitDailyCap = false;

    if (currentDailyXP + rawXp > MAX_DAILY_GAME_XP) {
      xpAwarded = Math.max(0, MAX_DAILY_GAME_XP - currentDailyXP);
      hitDailyCap = true;
    }

    // Check personal best
    let isNewBest = false;
    const previousBest = getGameBestScore(gameId);
    if (score > previousBest) {
      isNewBest = true;
      try {
        const key = currentUser ? `veloop_${currentUser.uid}_game_best_${gameId}` : `veloop_game_best_${gameId}`;
        localStorage.setItem(key, score.toString());
      } catch (e) {
        console.error(e);
      }
    }

    // Save session in Firestore for authenticated user
    if (currentUser) {
      saveGameSessionToFirestore(currentUser.uid, {
        gameId,
        gameTitle,
        score,
        xpEarned: xpAwarded,
        summary,
        isNewBest,
      }).catch((err) => console.warn('Could not save game session:', err));
    }

    if (xpAwarded > 0) {
      addXP(
        xpAwarded,
        gameTitle,
        `${summary} (+${xpAwarded} XP)`,
        'game'
      );
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('veloop_push_notification', {
          detail: {
            title: `Game Played: ${gameTitle}`,
            message: `Scored ${score} pts & earned +${xpAwarded} XP!`,
            fullMessage: `Great session in ${gameTitle}! You achieved a score of ${score} pts, earning +${xpAwarded} XP towards your loyalty tier. ${isNewBest ? '★ New personal best!' : ''}`,
            type: 'game',
            actionPath: '/play-earn',
            actionLabel: 'Play More Games',
            sender: 'VELOOP Games Arena',
          },
        })
      );
    }

    const currentAfterXP = stateRef.current;
    const finalSessionState: UserXPState = {
      ...currentAfterXP,
      dailyGameXP: (isNewDay ? 0 : currentAfterXP.dailyGameXP) + xpAwarded,
      lastGameDate: today,
    };
    stateRef.current = finalSessionState;
    persistState(finalSessionState, currentUser?.uid);
    setState(finalSessionState);

    return { xpAwarded, hitDailyCap, isNewBest };
  };

  const setUserLevel = useCallback(
    (targetLevel: number) => {
      const clampedLevel = Math.max(1, Math.min(16, targetLevel));
      const targetThreshold = LEVEL_THRESHOLDS.find((t) => t.level === clampedLevel - 1);
      const targetXP = targetThreshold ? targetThreshold.requiredXP : 0;
      const finalXP = clampedLevel === 4 ? 6420 : Math.max(targetXP, 0);

      const current = stateRef.current;
      const updated: UserXPState = {
        ...current,
        level: clampedLevel,
        xp: finalXP,
        customerProfile: {
          ...current.customerProfile,
          tierStatus: getTierStatusForLevel(clampedLevel),
        },
      };

      stateRef.current = updated;
      persistState(updated, currentUser?.uid);
      setState(updated);

      if (currentUser) {
        updateUserProfileData(currentUser.uid, {
          totalXP: finalXP,
          currentLevel: clampedLevel,
        }).catch((err) => console.warn('Could not sync user level:', err));
      }

      setToast({
        id: `t-${Date.now()}`,
        title: `Tier Milestone: Level ${clampedLevel}`,
        message: `Switched to Level ${clampedLevel} - ${getTierStatusForLevel(clampedLevel)} (${finalXP.toLocaleString()} XP).`,
        type: 'achievement',
      });
    },
    [currentUser]
  );

  const claimTask = (task: EarningTask): boolean => {
    if (state.claimedTasks.includes(task.id)) {
      setToast({
        id: `t-${Date.now()}`,
        title: 'Already Completed',
        message: `You have already earned XP for "${task.title}".`,
        type: 'warning',
      });
      return false;
    }

    setState((prev) => ({
      ...prev,
      claimedTasks: [...prev.claimedTasks, task.id],
    }));

    addXP(task.xpReward, task.title, task.description, 'earning');
    return true;
  };

  const openRewardDetail = (reward: RewardItem) => {
    setSelectedRewardForDetail(reward);
  };

  const closeRewardDetail = () => {
    setSelectedRewardForDetail(null);
  };

  const openRedemptionConfirm = (reward: RewardItem) => {
    setSelectedRewardForDetail(null);
    setRewardForConfirm(reward);
  };

  const closeRedemptionConfirm = () => {
    setRewardForConfirm(null);
  };

  const confirmRedemption = (reward: RewardItem): boolean => {
    if (state.claimedRewards.includes(reward.id)) {
      setToast({
        id: `t-${Date.now()}`,
        title: 'Already Redeemed',
        message: `You have already claimed "${reward.title}".`,
        type: 'warning',
      });
      setRewardForConfirm(null);
      return false;
    }

    if (state.veBalance < reward.veCost) {
      setToast({
        id: `t-${Date.now()}`,
        title: 'Insufficient Demo VEs',
        message: `Required: ${reward.veCost} VEs. Current Balance: ${state.veBalance} VEs.`,
        type: 'warning',
      });
      setRewardForConfirm(null);
      return false;
    }

    const simCode = `VEL-RED-${Math.floor(1000 + Math.random() * 9000)}`;

    const newRedemption: RedemptionRecord = {
      id: `red-${Date.now()}`,
      rewardId: reward.id,
      rewardTitle: reward.title,
      veCost: reward.veCost,
      timestamp: 'Just now',
      simulatedDeliveryCode: simCode,
      status: 'Fulfilled (Demo)',
    };

    const newActivity: ActivityRecord = {
      id: `act-${Date.now()}`,
      title: `Redeemed: ${reward.title}`,
      category: 'redemption',
      xpEarned: 50,
      date: 'Just now',
      status: 'Completed',
      description: `Simulated voucher code ${simCode} issued. Deducted ${reward.veCost} VEs.`,
      referenceId: simCode,
    };

    const newVEBalance = state.veBalance - reward.veCost;

    setState((prev) => {
      const updated: UserXPState = {
        ...prev,
        veBalance: newVEBalance,
        claimedRewards: [...prev.claimedRewards, reward.id],
        redemptionHistory: [newRedemption, ...prev.redemptionHistory],
        activityHistory: [newActivity, ...prev.activityHistory],
      };
      persistState(updated, currentUser?.uid);
      return updated;
    });

    if (currentUser) {
      updateUserProfileData(currentUser.uid, {
        veBalance: newVEBalance,
      }).catch((e) => console.warn(e));

      saveRewardRedemptionToFirestore(currentUser.uid, newRedemption).catch((e) =>
        console.warn(e)
      );

      saveActivityRecordToFirestore(currentUser.uid, newActivity).catch((e) =>
        console.warn(e)
      );
    }

    setRewardForConfirm(null);
    setToast({
      id: `t-${Date.now()}`,
      title: 'Redemption Simulated Successfully!',
      message: `Voucher Code: ${simCode} (${reward.title})`,
      type: 'success',
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('veloop_push_notification', {
          detail: {
            title: `Reward Claimed: ${reward.title}`,
            message: `Redeemed for ${reward.veCost} VEs. Voucher: ${simCode}`,
            fullMessage: `Congratulations on claiming ${reward.title}! Your voucher code is ${simCode}. Your remaining VE balance is ${newVEBalance.toLocaleString()} VEs.`,
            type: 'reward',
            actionPath: '/rewards',
            actionLabel: 'View Rewards Catalog',
            sender: 'Rewards Vault Engine',
          },
        })
      );
    }

    return true;
  };

  const updateCustomerProfile = (updatedProfile: Partial<CustomerProfile>) => {
    setState((prev) => {
      const nextState: UserXPState = {
        ...prev,
        customerProfile: {
          ...prev.customerProfile,
          ...updatedProfile,
          isProfileConfigured: true,
        },
      };
      persistState(nextState, currentUser?.uid);
      return nextState;
    });

    if (currentUser) {
      updateUserProfileData(currentUser.uid, {
        displayName: updatedProfile.name || state.customerProfile.name,
        role: updatedProfile.role || state.customerProfile.role,
        preferredCurrency: updatedProfile.preferredCurrency || state.customerProfile.preferredCurrency,
      }).catch((e) => console.warn('Could not sync updated profile to Firestore:', e));
    }

    setToast({
      id: `t-${Date.now()}`,
      title: 'Profile Updated',
      message: 'Your personal rewards profile has been saved successfully.',
      type: 'success',
    });
  };

  const updateNotificationPreferences = (updated: Partial<NotificationPreferences>) => {
    setState((prev) => ({
      ...prev,
      notificationPreferences: {
        ...prev.notificationPreferences,
        ...updated,
      },
    }));
    setToast({
      id: `t-${Date.now()}`,
      title: 'Preferences Updated',
      message: 'Notification settings have been saved.',
      type: 'info',
    });
  };

  const closeLevelUpModal = () => {
    setLevelUpModalOpen(false);
  };

  const resetDemoData = () => {
    if (currentUser) {
      updateUserProfileData(currentUser.uid, {
        totalXP: 0,
        currentLevel: 1,
        veBalance: 0,
      }).catch((e) => console.warn(e));
    }

    setState(createBaselineState(state.customerProfile.name, state.customerProfile.email, state.customerProfile.memberId));
    setLevelUpModalOpen(false);
    setUnlockedLevelReward(null);
    setSelectedRewardForDetail(null);
    setRewardForConfirm(null);
    setToast({
      id: `t-${Date.now()}`,
      title: 'Account Progress Reset',
      message: 'Your user progress has been reset to Level 1.',
      type: 'info',
    });
  };

  return (
    <XPContext.Provider
      value={{
        xp: state.xp,
        level: state.level,
        xpRequiredForNext,
        xpRemaining,
        progressPercent,
        nextLevel,
        nextLevelReward,
        veBalance: state.veBalance,
        claimedTasks: state.claimedTasks,
        claimedRewards: state.claimedRewards,
        activityHistory: state.activityHistory,
        redemptionHistory: state.redemptionHistory,
        customerProfile: state.customerProfile,
        notificationPreferences: state.notificationPreferences,
        levelUpModalOpen,
        unlockedLevelReward,
        toast,
        selectedRewardForDetail,
        rewardForConfirm,
        profileModalOpen,
        dailyGameXP: state.dailyGameXP,
        maxDailyGameXP: MAX_DAILY_GAME_XP,
        openProfileModal,
        closeProfileModal,
        recordGameSession,
        getGameBestScore,
        addXP,
        claimTask,
        openRewardDetail,
        closeRewardDetail,
        openRedemptionConfirm,
        closeRedemptionConfirm,
        confirmRedemption,
        updateCustomerProfile,
        updateNotificationPreferences,
        closeLevelUpModal,
        clearToast,
        resetDemoData,
        setUserLevel,
      }}
    >
      {children}
    </XPContext.Provider>
  );
};

export default XPProvider;
