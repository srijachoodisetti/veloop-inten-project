export interface FirestoreUserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  provider: 'password' | 'google.com';
  createdAt: string;
  updatedAt: string;
  emailVerified: boolean;
  currentLevel: number;
  totalXP: number;
  veBalance: number;
  profileCompleted: boolean;
  role?: string;
  preferredCurrency?: string;
  memberId?: string;
}

export interface GameSessionRecord {
  id: string;
  gameId: string;
  gameTitle: string;
  score: number;
  xpEarned: number;
  timestamp: string;
  summary: string;
  isNewBest?: boolean;
}

export interface AuthState {
  currentUser: import('firebase/auth').User | null;
  userProfile: FirestoreUserProfile | null;
  loading: boolean;
  isAuthenticated: boolean;
}
