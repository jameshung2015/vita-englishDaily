/**
 * Application Constants
 * 应用程序常量和配置
 */

export const WORD_LEVELS = {
  CORE: 'core' as const,
  COLLOCATION: 'collocation' as const,
  NORMAL: 'normal' as const,
} as const;

export const SHADOWING_SCORE_RANGE = {
  MIN: 0,
  MAX: 100,
  MOCK_MIN: 75, // Mock评分最小值
  MOCK_MAX: 94, // Mock评分最大值
} as const;

export const FEATURE_FLAGS = {
  ENABLE_AUDIO_PLAYBACK: false, // 需要实现Web Audio API
  ENABLE_RECORDING: false, // 需要实现录音功能
  ENABLE_CLOUD_SYNC: false, // 需要后端支持
  ENABLE_USER_PROFILES: false, // 需要认证系统
} as const;

export const STORAGE_KEYS = {
  VOCABULARY_LIST: 'english_daily_vocabulary',
  LEARNING_PROGRESS: 'english_daily_progress',
  SHADOWING_HISTORY: 'english_daily_shadowing',
  SELECTED_VIDEO: 'english_daily_selected_video',
} as const;

export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const MIME_TYPES = {
  JSON: 'application/json',
  AUDIO: 'audio/wav',
} as const;

export const ERROR_MESSAGES = {
  STORAGE_ERROR: 'Unable to save data to local storage',
  AUDIO_ERROR: 'Unable to process audio',
  RECORDING_ERROR: 'Unable to start recording',
  PLAYBACK_ERROR: 'Unable to play audio',
} as const;
