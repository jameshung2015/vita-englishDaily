/**
 * Learning Module - Type Definitions
 * 学习模块的核心类型定义
 */

export type WordLevel = 'core' | 'collocation' | 'normal';

export interface WordData {
  id: string;
  text: string;
  level: WordLevel;
  phonetic?: string;
  pos?: string; // Part of Speech (词性)
  meaning?: string;
}

export interface SentenceData {
  id: string;
  words: WordData[];
  translation: string;
  startTime: number; // in seconds
  endTime: number;
}

export interface VideoData {
  id: string;
  youtubeId: string;
  title: string;
  description?: string;
  duration?: number; // in seconds
  sentences: SentenceData[];
  thumbnail?: string;
}

export interface VocabularyData {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  saved?: boolean;
  lastReviewed?: number; // timestamp
  reviewCount?: number;
}

export interface LearningSession {
  id: string;
  videoId: string;
  startTime: number;
  endTime?: number;
  wordsLearned: string[];
  shadoingAttempts: ShadowingAttempt[];
}

export interface ShadowingAttempt {
  id: string;
  sentenceId: string;
  score: number; // 0-100
  feedback: ShadowingFeedback[];
  recordedAt: number;
}

export interface ShadowingFeedback {
  type: 'mispronounced' | 'incorrect_stress' | 'excellent' | 'good' | 'needs_improvement';
  word?: string;
  message: string;
  severity?: 'low' | 'medium' | 'high';
}

export interface UserProgress {
  totalWordsLearned: number;
  totalVocabularySize: number;
  totalShadowingAttempts: number;
  averageShadowingScore: number;
  lastActivityTime: number;
  streakDays: number;
}
