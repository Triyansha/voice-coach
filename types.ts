export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  COMPANION_SELECTION = 'COMPANION_SELECTION',
  ACTIVE_WORKOUT = 'ACTIVE_WORKOUT',
  CHALLENGE_SETUP = 'CHALLENGE_SETUP',
  CHALLENGE_ACTIVE = 'CHALLENGE_ACTIVE',
  SETTINGS = 'SETTINGS',
  HISTORY = 'HISTORY',
  SUMMARY = 'SUMMARY',
}

export interface WorkoutStats {
  heartRate: number;
  calories: number;
  duration: number; // seconds
  zone: HeartRateZone;
  steps: number;
}

export enum HeartRateZone {
  RESTING = 'Resting',
  FAT_BURN = 'Fat Burn',
  CARDIO = 'Cardio',
  PEAK = 'Peak',
}

export interface CompanionPersonality {
  id: string;
  name: string;
  description: string;
  voiceName: string; // Maps to Gemini TTS voices (Puck, Kore, etc.)
  systemPrompt: string;
}

export interface ChallengeConfig {
  exercise: string;
  targetReps: number;
  timeLimit: number; // seconds, 0 for none
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ChallengeState {
  currentReps: number;
  timeElapsed: number;
  isActive: boolean;
  isCompleted: boolean;
}

export interface WorkoutHistoryEntry {
  id: string;
  date: string; // ISO Date string YYYY-MM-DD
  type: 'Open Workout' | 'Challenge';
  subType?: string; // e.g. "Pushups"
  stats: WorkoutStats;
  reps?: number; // For challenges
  achievements?: string[];
}

export interface PersonalBest {
  label: string;
  value: string;
  date: string;
  icon: 'trophy' | 'flame' | 'timer';
}