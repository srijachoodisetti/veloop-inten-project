export type GameId =
  | 'quick-tap'
  | 'memory-match'
  | 'speed-reaction'
  | 'brain-quiz'
  | 'number-sequence'
  | 'coin-catcher'
  | 'color-pattern'
  | 'word-scramble'
  | 'temple-runner'
  | 'quantum-runner'
  | 'cyber-runner';

export type GameDifficulty = 'Easy' | 'Medium' | 'Challenging';

export type GameCategory =
  | 'Reflex'
  | 'Memory'
  | 'Reaction'
  | 'Knowledge'
  | 'Logic'
  | 'Arcade'
  | 'Puzzle'
  | 'Runner';

export interface GameDefinition {
  id: GameId;
  title: string;
  tagline: string;
  description: string;
  category: GameCategory;
  difficulty: GameDifficulty;
  estimatedTime: string;
  maxXP: number;
  iconName: string;
  minLevel?: number;
  instructions: string[];
  scoringRules: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface SequencePuzzle {
  id: number;
  sequenceDisplay: string;
  options: number[];
  correctAnswer: number;
  explanation: string;
  hint: string;
}

export interface MemoryCard {
  id: string;
  pairId: number;
  iconName: string;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameSessionResult {
  gameId: GameId;
  score: number;
  xpEarned: number;
  performanceTier: string;
  summary: string;
  details?: string;
  isNewBest?: boolean;
}
