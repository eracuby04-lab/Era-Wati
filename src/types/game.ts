export type AppView = 'LOBBY' | 'PLAYING' | 'SUMMARY' | 'REWARDS' | 'HISTORY' | 'GUIDE';

export type MissionId = 'bab1' | 'bab2' | 'quick10' | 'full50';

export interface QuestionItem {
  id: number;
  bab: 1 | 2;
  tp: string;
  tpTitle: string;
  passage?: string;
  passageLabel?: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  explanation: string;
}

export interface MissionConfig {
  id: MissionId;
  title: string;
  subtitle: string;
  chapterLabel: string;
  questionCount: number;
  estimatedMinutes: number;
  rewardMultiplier: number;
  accentColor: 'blue' | 'emerald' | 'amber' | 'indigo';
}

export interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
  usedHint: boolean;
  usedFiftyFifty: boolean;
  xpEarned: number;
  coinsEarned: number;
}

export interface MissionAttempt {
  id: string;
  missionId: MissionId;
  missionTitle: string;
  playerName: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  nilai: number;
  predikat: 'A' | 'B' | 'C' | 'D';
  predikatLabel: string;
  xpEarned: number;
  coinsEarned: number;
  maxStreak: number;
  answers: AnswerRecord[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  imagePath?: string;
  iconKey: 'bab1' | 'bab2' | 'trophy' | 'streak' | 'perfect' | 'quick' | 'scholar' | 'collector';
  requirementLabel: string;
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'Gelar' | 'Bingkai' | 'Stiker';
  description: string;
  price: number;
  previewSymbol: string;
  accentHex: string;
}

export interface PlayerProgress {
  playerName: string;
  xp: number;
  coins: number;
  soundEnabled: boolean;
  unlockedBadges: string[];
  ownedShopItems: string[];
  equippedTitleId: string | null;
  equippedFrameId: string | null;
  equippedStickerId: string | null;
  bestScoreByMission: Partial<Record<MissionId, number>>;
  completedQuestionIds: number[];
  history: MissionAttempt[];
}
