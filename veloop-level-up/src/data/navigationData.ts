import type { NavSection, UserProfile, NotificationItem } from '../types/navigation';
import type { CustomerProfile, NotificationPreferences } from '../types/dashboard';

export const initialCustomerProfile: CustomerProfile = {
  name: '',
  email: '',
  memberId: 'VEL-MEMBER',
  role: 'Rewards Member',
  avatarUrl: '',
  joinedDate: 'Current Session',
  tierStatus: 'Gold Vanguard',
  phone: '',
  preferredCurrency: 'USD ($)',
  isProfileConfigured: false,
};

export const initialNotificationPreferences: NotificationPreferences = {
  tierMilestones: true,
  dailyStreak: true,
  gameEvents: true,
  securityAlerts: true,
  emailDigest: false,
};

// Fallback for navigation types
export const currentUser: UserProfile = {
  name: '',
  email: '',
  role: 'Rewards Member',
  avatarUrl: '',
  currentLevel: 4,
  levelName: 'Velocity Gold',
  tier: 'Gold',
  currentPoints: 6420,
  nextLevelPoints: 8000,
};

export const navigationSections: NavSection[] = [
  {
    title: '',
    items: [
      { id: 'dashboard', label: 'Dashboard', iconName: 'LayoutDashboard', path: '/Lvl-Dashboard' },
      { id: 'level-progress', label: 'Level Progress', iconName: 'TrendingUp', path: '/level-progress' },
      { id: 'games', label: 'Games', iconName: 'Gamepad2', path: '/play-earn' },
      { id: 'rewards', label: 'Rewards', iconName: 'Gift', path: '/rewards' },
      { id: 'activity', label: 'Activity', iconName: 'History', path: '/activity' },
      { id: 'settings', label: 'Settings', iconName: 'Settings', path: '/settings' },
    ],
  },
];

export const demoNotifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Milestone Progress: Level 5 Target',
    message: 'You are 1,580 XP away from Velocity Platinum tier and 500 VEs bonus allocation.',
    timestamp: '10m ago',
    unread: true,
    type: 'tier',
  },
  {
    id: 'n2',
    title: 'Quick Tap Challenge Session Ready',
    message: 'Test reflex speed in the 20-second challenge to earn up to 150 simulated XP.',
    timestamp: '1h ago',
    unread: true,
    type: 'achievement',
  },
  {
    id: 'n3',
    title: 'Account Security Protocol Active',
    message: 'Simulated multi-factor authentication protocol verified.',
    timestamp: '1d ago',
    unread: false,
    type: 'system',
  },
];
