import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { NotificationItem } from '../types/navigation';
import { useAuth } from '../hooks/useAuth';

interface NotificationContextType {
  notifications: NotificationItem[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  addNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp'>) => void;
}

const defaultNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Welcome to VELOOP Rewards',
    message: 'Your verified membership account has been initialized.',
    fullMessage:
      'Welcome to VELOOP Rewards! Your loyalty account is now active. You can earn XP across 8 skill games, level up your tier status from Novice to Apex Black Elite, and redeem exclusive perks.',
    timestamp: 'Just now',
    unread: true,
    type: 'system',
    actionPath: '/level-progress',
    actionLabel: 'View Level Roadmap',
    sender: 'VELOOP System Engine',
  },
  {
    id: 'notif-2',
    title: '8 Interactive Mini-Games Ready',
    message: 'Play Quick Tap, Coin Catcher, Word Scramble & more for daily XP.',
    fullMessage:
      'The VELOOP Games Center is loaded with 8 interactive challenges: Quick Tap, Memory Match, Speed Reaction, Brain Quiz, Number Sequence, Crypto Coin Catcher, Cyber Color Pattern, and Fintech Word Scramble. Score high to climb tiers!',
    timestamp: '15m ago',
    unread: true,
    type: 'game',
    actionPath: '/play-earn',
    actionLabel: 'Launch Games Center',
    sender: 'Games Engine',
  },
  {
    id: 'notif-3',
    title: 'Milestone Progress: Tier 2 Target',
    message: 'Advance your tier status to unlock fee rebates and higher multipliers.',
    fullMessage:
      'Every tier milestone in VELOOP comes with increased earning multipliers, exclusive cashback vouchers, and VIP concierge access. Check your roadmap to see your next available unlock.',
    timestamp: '1h ago',
    unread: true,
    type: 'tier',
    actionPath: '/level-progress',
    actionLabel: 'Inspect 8-Tier Roadmap',
    sender: 'Tier Progression System',
  },
  {
    id: 'notif-4',
    title: 'Rewards Catalog Initialized',
    message: 'Redeem your earned VEs for vouchers, fee rebates, and VIP privileges.',
    fullMessage:
      'Browse our catalog of simulated fintech vouchers, crypto fee rebates, game multipliers, and exclusive perks. As your loyalty tier climbs, higher value perks unlock.',
    timestamp: '3h ago',
    unread: false,
    type: 'reward',
    actionPath: '/rewards',
    actionLabel: 'Browse Rewards Catalog',
    sender: 'Rewards Vault',
  },
  {
    id: 'notif-5',
    title: 'Account Security Protocol Active',
    message: 'Cryptographic session protection and Cloud Firestore sync verified.',
    fullMessage:
      'Your VELOOP session is secured with Firebase authentication and verified real-time cloud data storage. All XP records and achievement milestones are safely persisted.',
    timestamp: '1d ago',
    unread: false,
    type: 'system',
    actionPath: '/settings',
    actionLabel: 'Check Security Settings',
    sender: 'Security Sentinel',
  },
];

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const storageKey = currentUser ? `veloop_notifications_${currentUser.uid}` : 'veloop_notifications_guest';

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return defaultNotifications;
  });

  // Save to localStorage when notifications update
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(notifications));
    } catch {
      // Fallback
    }
  }, [notifications, storageKey]);

  // Mark single notification as read
  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }, []);

  // Mark all as read
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  // Delete notification
  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Add a real-time notification
  const addNotification = useCallback(
    (notification: Omit<NotificationItem, 'id' | 'timestamp'>) => {
      const newItem: NotificationItem = {
        ...notification,
        id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: 'Just now',
        unread: true,
      };
      setNotifications((prev) => [newItem, ...prev]);
    },
    []
  );

  // Listen to custom global notification push events
  useEffect(() => {
    const handlePushEvent = (e: Event) => {
      const customEvent = e as CustomEvent<Omit<NotificationItem, 'id' | 'timestamp'>>;
      if (customEvent.detail) {
        addNotification(customEvent.detail);
      }
    };
    window.addEventListener('veloop_push_notification', handlePushEvent);
    return () => window.removeEventListener('veloop_push_notification', handlePushEvent);
  }, [addNotification]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        addNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export default NotificationProvider;
