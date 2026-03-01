/**
 * Utility Functions - Validators
 * 验证和检查相关工具函数
 */

import { WordData, SentenceData, VideoData, VocabularyData } from '@/types';

/**
 * 检查单词是否为核心词汇
 */
export function isCoreWord(word: WordData): boolean {
  return word.level === 'core';
}

/**
 * 检查单词是否为搭配词
 */
export function isCollocationWord(word: WordData): boolean {
  return word.level === 'collocation';
}

/**
 * 检查是否为有效的YouTube ID
 */
export function isValidYoutubeId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
}

/**
 * 检查句子是否有效
 */
export function isValidSentence(sentence: SentenceData): boolean {
  return (
    !!sentence.id &&
    !!sentence.words &&
    sentence.words.length > 0 &&
    !!sentence.translation &&
    sentence.startTime >= 0 &&
    sentence.endTime > sentence.startTime
  );
}

/**
 * 检查视频是否有效
 */
export function isValidVideo(video: VideoData): boolean {
  return (
    !!video.id &&
    !!video.youtubeId &&
    isValidYoutubeId(video.youtubeId) &&
    !!video.title &&
    !!video.sentences &&
    video.sentences.length > 0 &&
    video.sentences.every(isValidSentence)
  );
}

/**
 * 检查词汇是否有效
 */
export function isValidVocabulary(vocab: VocabularyData): boolean {
  return !!vocab.word && !!vocab.phonetic && !!vocab.pos && !!vocab.meaning;
}

/**
 * 检查邮箱格式
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * 检查空值
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}
