/**
 * Learning Progress Service
 * 管理学习进度和统计
 */

import { UserProgress } from '@/types';
import { storage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/config/constants';
import VocabularyService from './vocabulary.service';
import ShadowingService from './shadowing.service';

export class LearningProgressService {
  /**
   * 获取用户学习进度
   */
  static getUserProgress(): UserProgress {
    try {
      const data = storage.getItem(STORAGE_KEYS.LEARNING_PROGRESS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Failed to load user progress', e);
    }

    return this.initializeProgress();
  }

  /**
   * 初始化用户进度
   */
  static initializeProgress(): UserProgress {
    return {
      totalWordsLearned: 0,
      totalVocabularySize: 0,
      totalShadowingAttempts: 0,
      averageShadowingScore: 0,
      lastActivityTime: Date.now(),
      streakDays: 0,
    };
  }

  /**
   * 更新用户进度
   */
  static updateProgress(progress: Partial<UserProgress>): boolean {
    try {
      const currentProgress = this.getUserProgress();
      const updated = {
        ...currentProgress,
        ...progress,
        lastActivityTime: Date.now(),
      };
      storage.setItem(STORAGE_KEYS.LEARNING_PROGRESS, JSON.stringify(updated));
      return true;
    } catch (e) {
      console.warn('Failed to update progress', e);
      return false;
    }
  }

  /**
   * 获取综合统计信息
   */
  static getComprehensiveStats() {
    const vocabStats = VocabularyService.getVocabularyStats();
    const shadowingStats = ShadowingService.getShadowingStats();
    const userProgress = this.getUserProgress();

    return {
      vocabulary: vocabStats,
      shadowing: shadowingStats,
      progress: userProgress,
      summary: {
        totalLearningDays: Math.ceil(
          (Date.now() - Number(storage.getItem('learn_start_date') || Date.now())) / (24 * 60 * 60 * 1000)
        ),
        lastActive: userProgress.lastActivityTime,
        streak: userProgress.streakDays,
      },
    };
  }

  /**
   * 记录活动（更新最后活动时间和连续天数）
   */
  static recordActivity(): void {
    const progress = this.getUserProgress();
    const lastActivityDate = new Date(progress.lastActivityTime);
    const today = new Date();

    // 检查是否是新的一天
    const isNewDay =
      lastActivityDate.getDate() !== today.getDate() ||
      lastActivityDate.getMonth() !== today.getMonth() ||
      lastActivityDate.getFullYear() !== today.getFullYear();

    const streakDays = isNewDay ? progress.streakDays + 1 : progress.streakDays;

    this.updateProgress({
      lastActivityTime: Date.now(),
      streakDays,
    });
  }

  /**
   * 重置进度
   */
  static resetProgress(): boolean {
    try {
      storage.removeItem(STORAGE_KEYS.LEARNING_PROGRESS);
      return true;
    } catch (e) {
      console.warn('Failed to reset progress', e);
      return false;
    }
  }
}

export default LearningProgressService;
