export interface NavItem {
  id: string;
  label: string;
  iconName: string;
  path: string;
  badge?: string;
  badgeColor?: 'gold' | 'blue' | 'purple' | 'green' | 'silver';
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarUrl: string;
  currentLevel: number;
  levelName: string;
  tier: 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  currentPoints: number;
  nextLevelPoints: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  fullMessage?: string;
  timestamp: string;
  unread: boolean;
  type: 'achievement' | 'tier' | 'system' | 'reward' | 'game';
  actionPath?: string;
  actionLabel?: string;
  sender?: string;
}
