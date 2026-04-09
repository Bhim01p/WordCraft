export interface WordItem {
  word: string;
  meaning: string;
  level: WordLevel;
  difficulty: number;
  category: WordCategory;
  example: string;
  emoji: string;
}

export type WordLevel = "kids" | "adults" | "qa-special";
export type WordCategory = "animal" | "fruit" | "school" | "home" | "color" | "nature";
export type GameDifficulty = 'easy' | 'medium' | 'hard';
export type Theme = 'light' | 'dark' | 'auto';

export interface GameState {
  currentLevel: number;
  wordQueue: WordItem[];
  currentWordIndex: number;
  guess: string;
  score: number;
  highScore: number;
  solvedInLevel: number;
  hintUsedForWord: boolean;
  showLearningCard: boolean;
  pendingLevelUp: boolean;
  showLevelUpTag: boolean;
  isPartyMode: boolean;
  isLoadingWords: boolean;
  loadError: string | null;
}

export interface GameActions {
  setGuess: (guess: string) => void;
  handleVerify: () => void;
  handleHint: () => void;
  goToNextWord: (latestScore: number) => void;
  resetGame: () => void;
  loadBatch: (level: number, append?: boolean, extraExcludedWords?: string[]) => Promise<void>;
}

export interface GameStats {
  totalGamesPlayed: number;
  totalWordsSolved: number;
  totalScore: number;
  highestLevel: number;
  currentStreak: number;
  longestStreak: number;
  hintsUsed: number;
  averageWordsPerGame: number;
  lastPlayedDate: string | null;
}

export interface GameSettings {
  soundEnabled: boolean;
  hapticEnabled: boolean;
  autoNextWord: boolean;
  showHints: boolean;
  difficulty: GameDifficulty;
  theme: Theme;
}

export interface GenerateWordBatchOptions {
  excludeWords?: Iterable<string>;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface GameError {
  code: string;
  message: string;
  details?: unknown;
}
