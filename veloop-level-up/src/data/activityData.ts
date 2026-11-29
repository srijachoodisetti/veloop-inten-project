import type { ActivityRecord } from '../types/dashboard';

export const initialActivityRecords: ActivityRecord[] = [
  {
    id: 'act-001',
    title: 'Level 4 Reached: Velocity Gold',
    category: 'tier',
    xpEarned: 1000,
    date: 'Today, 2:45 PM',
    status: 'Completed',
    description: 'Promoted to Level 4 Gold Vanguard status upon crossing 5,000 XP threshold.',
  },
  {
    id: 'act-002',
    title: 'Quick Tap Challenge (Mini-Game)',
    category: 'game',
    xpEarned: 120,
    date: 'Today, 11:15 AM',
    status: 'Completed',
    description: 'Scored 64 taps in 20-second session. Awarded tiered demo performance bonus.',
  },
  {
    id: 'act-003',
    title: 'Bi-Weekly Savings Milestone',
    category: 'milestone',
    xpEarned: 350,
    date: 'Yesterday, 4:20 PM',
    status: 'Verified',
    description: 'Completed automated deposit benchmark in demo simulated vault.',
  },
  {
    id: 'act-004',
    title: 'Fintech Security Module',
    category: 'earning',
    xpEarned: 250,
    date: 'Nov 20, 2026',
    status: 'Completed',
    description: 'Finished educational tutorial on 2FA authentication and credentials privacy.',
  },
  {
    id: 'act-005',
    title: 'Level 3 Celebration Reward',
    category: 'tier',
    xpEarned: 500,
    date: 'Nov 18, 2026',
    status: 'Completed',
    description: 'Unlocked Explorer milestone package and silver tier badge.',
  },
];
